"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Globe, { type GlobeMethods } from "react-globe.gl";
import {
  AmbientLight,
  DirectionalLight,
  MathUtils,
  Mesh,
  MeshLambertMaterial,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  type Vector3,
} from "three";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import type { GlobeMarker } from "@/lib/types";
import { subsolarPoint } from "./sun";

/**
 * Blends the day and night textures across the terminator. Adapted from the
 * three-globe day/night example: `intensity` is the dot product between the
 * surface normal and the sun direction, corrected for how far the camera has
 * rotated the globe.
 */
const dayNightShader = {
  vertexShader: /* glsl */ `
    varying vec3 vNormal;
    varying vec2 vUv;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    #define PI 3.141592653589793
    uniform sampler2D dayTexture;
    uniform sampler2D nightTexture;
    uniform vec2 sunPosition;
    uniform vec2 globeRotation;
    varying vec3 vNormal;
    varying vec2 vUv;

    float toRad(in float a) { return a * PI / 180.0; }

    vec3 polarToCartesian(in vec2 c) {
      float theta = toRad(90.0 - c.x);
      float phi = toRad(90.0 - c.y);
      return vec3(sin(phi) * cos(theta), cos(phi), sin(phi) * sin(theta));
    }

    void main() {
      float invLon = toRad(globeRotation.x);
      float invLat = -toRad(globeRotation.y);
      mat3 rotX = mat3(1, 0, 0, 0, cos(invLat), -sin(invLat), 0, sin(invLat), cos(invLat));
      mat3 rotY = mat3(cos(invLon), 0, sin(invLon), 0, 1, 0, -sin(invLon), 0, cos(invLon));

      vec3 sunDirection = rotX * rotY * polarToCartesian(sunPosition);
      float intensity = dot(normalize(vNormal), normalize(sunDirection));

      vec4 dayColor = texture2D(dayTexture, vUv);
      vec4 nightColor = texture2D(nightTexture, vUv);

      // A wide smoothstep gives a soft dusk band rather than a hard edge.
      float blend = smoothstep(-0.18, 0.22, intensity);
      vec3 color = mix(nightColor.rgb * 1.05, dayColor.rgb, blend);

      // Cool the terminator slightly so dusk reads as atmospheric.
      float rim = 1.0 - abs(intensity);
      color += vec3(0.03, 0.06, 0.12) * pow(rim, 3.0);

      gl_FragColor = vec4(color, 1.0);
    }
  `,
};

export interface GlobeCanvasProps {
  markers: GlobeMarker[];
  width: number;
  height: number;
  globeRef: React.MutableRefObject<GlobeMethods | undefined>;
  onMarkerHover: (marker: GlobeMarker | null, screen?: { x: number; y: number }) => void;
  onMarkerSelect: (marker: GlobeMarker) => void;
  onReady?: () => void;
  /** Auto-rotation pauses during fly-to and while a marker is focused. */
  autoRotate: boolean;
  quality: "high" | "low";
}

export default function GlobeCanvas({
  markers,
  width,
  height,
  globeRef,
  onMarkerHover,
  onMarkerSelect,
  onReady,
  autoRotate,
  quality,
}: GlobeCanvasProps) {
  // Built once, client-side, and handed to three-globe as the globe surface.
  const [material] = useState(() => {
    const loader = new TextureLoader();
    const dayTexture = loader.load("/textures/earth-day.webp");
    const nightTexture = loader.load("/textures/earth-night.webp");
    dayTexture.colorSpace = SRGBColorSpace;
    nightTexture.colorSpace = SRGBColorSpace;
    // three.js clamps this to the hardware maximum when the texture uploads.
    dayTexture.anisotropy = 8;

    return new ShaderMaterial({
      uniforms: {
        dayTexture: { value: dayTexture },
        nightTexture: { value: nightTexture },
        sunPosition: { value: new Vector2() },
        globeRotation: { value: new Vector2() },
      },
      vertexShader: dayNightShader.vertexShader,
      fragmentShader: dayNightShader.fragmentShader,
    });
  });

  const cloudsRef = useRef<Mesh | null>(null);
  const sunLightRef = useRef<DirectionalLight | null>(null);
  const frameRef = useRef<number>(0);

  // Latest callbacks, so the marker DOM listeners never capture stale props.
  // The markers are imperative DOM nodes built once, outside React's tree.
  const hoverRef = useRef(onMarkerHover);
  const selectRef = useRef(onMarkerSelect);

  useEffect(() => {
    hoverRef.current = onMarkerHover;
    selectRef.current = onMarkerSelect;
  }, [onMarkerHover, onMarkerSelect]);

  const buildMarker = useCallback((data: object) => {
    const marker = data as GlobeMarker;

    const el = document.createElement("button");
    el.type = "button";
    el.className = "globe-marker";
    el.dataset.slug = marker.slug;
    el.setAttribute(
      "aria-label",
      `${marker.name} — ${marker.siteCount} UNESCO World Heritage Sites`,
    );

    const halo = document.createElement("span");
    halo.className = "globe-marker__halo";

    const stem = document.createElement("span");
    stem.className = "globe-marker__stem";

    const flag = document.createElement("img");
    flag.className = "globe-marker__flag";
    flag.src = `https://flagcdn.com/w80/${marker.code}.png`;
    flag.srcset = `https://flagcdn.com/w80/${marker.code}.png 1x, https://flagcdn.com/w160/${marker.code}.png 2x`;
    flag.alt = "";
    flag.width = 30;
    flag.height = 21;
    flag.loading = "eager";
    flag.decoding = "async";

    el.append(halo, stem, flag);

    const show = (event: MouseEvent | FocusEvent) => {
      const point =
        "clientX" in event
          ? { x: event.clientX, y: event.clientY }
          : (() => {
              const rect = el.getBoundingClientRect();
              return { x: rect.left + rect.width / 2, y: rect.top };
            })();
      hoverRef.current(marker, point);
    };

    el.addEventListener("mouseenter", show);
    el.addEventListener("mousemove", show);
    el.addEventListener("focus", show);
    el.addEventListener("mouseleave", () => hoverRef.current(null));
    el.addEventListener("blur", () => hoverRef.current(null));
    el.addEventListener("click", (event) => {
      event.preventDefault();
      selectRef.current(marker);
    });

    return el;
  }, []);

  /** Markers on the far side of the globe must not be clickable or focusable. */
  const setMarkerVisibility = useCallback((el: HTMLElement, isVisible: boolean) => {
    el.style.opacity = isVisible ? "1" : "0";
    el.style.pointerEvents = isVisible ? "auto" : "none";
    el.style.transition = "opacity 400ms ease";
    el.setAttribute("aria-hidden", isVisible ? "false" : "true");
    (el as HTMLButtonElement).tabIndex = isVisible ? 0 : -1;
  }, []);

  const handleReady = useCallback(() => {
    const globe = globeRef.current;
    if (!globe) return;

    const scene = globe.scene();
    const renderer = globe.renderer();
    const camera = globe.camera();
    const controls = globe.controls();
    const radius = globe.getGlobeRadius();

    renderer.setPixelRatio(Math.min(quality === "high" ? 2 : 1.5, window.devicePixelRatio));

    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.rotateSpeed = 0.6;
    controls.zoomSpeed = 0.7;
    controls.minDistance = radius * 1.35;
    controls.maxDistance = radius * 4.2;

    const loader = new TextureLoader();

    // Lighting: the globe itself is unlit (shader), but the cloud shell is
    // lit so that clouds naturally darken on the night side.
    const ambient = new AmbientLight(0x91a7c8, 0.55);
    const sun = new DirectionalLight(0xfff4e0, 2.1);
    sunLightRef.current = sun;
    globe.lights([ambient, sun]);

    const cloudTexture = loader.load("/textures/clouds.webp", () => {
      const clouds = new Mesh(
        new SphereGeometry(radius * 1.012, 72, 48),
        new MeshLambertMaterial({
          map: cloudTexture,
          transparent: true,
          opacity: 0.42,
          depthWrite: false,
        }),
      );
      clouds.renderOrder = 1;
      cloudsRef.current = clouds;
      scene.add(clouds);
    });

    if (quality === "high") {
      const bloom = new UnrealBloomPass(
        new Vector2(width, height),
        0.55, // strength — enough to lift city lights, not wash out daylight
        0.6, // radius
        0.82, // threshold
      );
      globe.postProcessingComposer().addPass(bloom);
    }

    const syncRotation = () => {
      const { lng, lat } = globe.toGeoCoords(camera.position as unknown as Vector3);
      material.uniforms.globeRotation.value.set(lng, lat);
    };
    controls.addEventListener("change", syncRotation);
    syncRotation();

    // Place the camera at a pleasant lat/lng/altitude *before* signalling
    // readiness so the fallback overlay is only removed once the globe is
    // already framed correctly.  Without this the default camera starts
    // very close to the pole, rendering the globe as a thin ring for a
    // split-second before the parent's useEffect can reposition it.
    globe.pointOfView({ lat: 25, lng: 20, altitude: 2.4 }, 0);

    onReady?.();

    return () => {
      controls.removeEventListener("change", syncRotation);
    };
  }, [globeRef, height, material, onReady, quality, width]);

  // Drive the sun position, cloud drift and light direction.
  useEffect(() => {
    let disposed = false;

    const tick = () => {
      if (disposed) return;

      const [lng, lat] = subsolarPoint(new Date());
      material.uniforms.sunPosition.value.set(lng, lat);

      const sun = sunLightRef.current;
      if (sun) {
        const phi = MathUtils.degToRad(90 - lat);
        const theta = MathUtils.degToRad(90 - lng);
        sun.position
          .set(
            Math.sin(phi) * Math.cos(theta),
            Math.cos(phi),
            Math.sin(phi) * Math.sin(theta),
          )
          .multiplyScalar(600);
      }

      if (cloudsRef.current) {
        cloudsRef.current.rotation.y += 0.00018;
      }

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      disposed = true;
      cancelAnimationFrame(frameRef.current);
    };
  }, [material]);

  // Auto-rotation is owned here rather than by the parent so it survives
  // re-renders without resetting the camera.
  useEffect(() => {
    const controls = globeRef.current?.controls();
    if (!controls) return;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 0.35;
  }, [autoRotate, globeRef]);

  return (
    <Globe
      ref={globeRef}
      width={width}
      height={height}
      backgroundColor="rgba(0,0,0,0)"
      // The day/night ShaderMaterial replaces the standard textured surface,
      // so three-globe must not also try to apply its own maps.
      globeMaterial={material}
      globeImageUrl={null}
      bumpImageUrl={null}
      showAtmosphere
      atmosphereColor="#5fb8ff"
      atmosphereAltitude={0.19}
      htmlElementsData={markers as unknown as object[]}
      htmlLat="lat"
      htmlLng="lng"
      htmlAltitude={0.028}
      htmlElement={buildMarker}
      htmlElementVisibilityModifier={setMarkerVisibility}
      htmlTransitionDuration={300}
      onGlobeReady={handleReady}
      animateIn={false}
    />
  );
}
