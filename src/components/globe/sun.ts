/**
 * Subsolar point — the [longitude, latitude] where the sun is directly
 * overhead. Drives the day/night terminator on the globe.
 *
 * This is the low-precision astronomical approximation (good to roughly a
 * degree), which is far more accuracy than a shading effect needs and avoids
 * pulling in a solar-position dependency.
 */
export function subsolarPoint(date: Date): [number, number] {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const dayOfYear = (date.getTime() - start) / 86_400_000;

  // Declination: the sun's tilt north/south across the year.
  const declination =
    -23.44 * Math.cos(((2 * Math.PI) / 365.24) * (dayOfYear + 10));

  // Equation of time, in minutes, correcting for the Earth's elliptical orbit.
  const b = ((2 * Math.PI) / 365) * (dayOfYear - 81);
  const equationOfTime =
    9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);

  const utcHours =
    date.getUTCHours() +
    date.getUTCMinutes() / 60 +
    date.getUTCSeconds() / 3600;

  const longitude = -15 * (utcHours - 12 + equationOfTime / 60);

  return [((longitude + 540) % 360) - 180, declination];
}
