import type { LocalizedSite } from "@/lib/types";

/** Mısır, Fas ve Avustralya miraslarının Türkçe içeriği. */
export const trAfricaOceania: Record<string, LocalizedSite> = {
  // ---------------------------------------------------------------- Mısır
  "eg-giza": {
    name: "Memfis ve Nekropolü — Piramit Alanları",
    city: "Giza",
    location: "Giza, Sakkara, Dahşur ve Ebusir; Giza",
    description:
      "Eski Krallık başkentinin piramit alanları; Sakkara'daki Zoser'in basamaklı piramidinden Keops'un Büyük Piramidi'ne uzanır — Antik Dünyanın Yedi Harikası'ndan ayakta kalan tek yapı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO nekropolü Eski Krallık uygarlığının ve binlerce yıl boyunca ölçeğiyle aşılamayan mezar mimarisinin olağanüstü bir kaydı olarak tanıdı.",
      },
      {
        question: "Büyük Piramit ne kadar hassas?",
        answer:
          "Tabanı 230 metre boyunca yaklaşık iki santimetre içinde düzdür ve kenarları gerçek kuzeye derecenin küçük bir kesri kadar yaklaşıklıkla hizalıdır. Yaklaşık 3.800 yıl boyunca yeryüzünün en yüksek yapısı olarak kaldı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Sakkara'daki MÖ 2670 dolaylarına ait Basamaklı Piramit, dünyanın en eski büyük taş yapısıdır. Büyük Piramit'in içine giriş ayrı biletlidir ve alçak, dik bir tırmanış gerektirir.",
      },
    ],
  },

  "eg-thebes": {
    name: "Antik Teb ve Nekropolü",
    city: "Luksor",
    location: "Luksor",
    description:
      "Yeni Krallık başkenti; doğu yakasında Karnak ve Luksor tapınak toplulukları, nehrin karşısında ise firavunların kayaya oyulmuş mezarlara gömüldüğü Krallar Vadisi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Teb'i Mısır uygarlığının doruğundaki hâlinin çarpıcı kanıtı olarak gösterdi; olağanüstü sanatsal ve tarihsel değerde tapınaklar ile mezarlar barındırıyor.",
      },
      {
        question: "Karnak ne kadar büyük?",
        answer:
          "Sütunlu Salonu 134 sütun taşır, en yükseği yaklaşık 21 metre. İnşaat kabaca iki bin yıl sürdü; bu da onu tek bir yapıdan çok otuz hanedanın birikimi yapıyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Howard Carter'ın 1922'de neredeyse bozulmamış hâlde bulduğu Tutankhamun'un mezarı, kraliyet ölçütlerine göre küçük ve mütevazıdır; ünü ölçeğinden değil, korunmuşluğundan gelir. Mezarlar nemi sınırlamak için dönüşümlü açılır.",
      },
    ],
  },

  "eg-abu-simbel": {
    name: "Ebu Simbel'den Filae'ye Nubya Anıtları",
    city: "Asvan",
    location: "Asvan",
    description:
      "II. Ramses için kayaya oyulmuş, girişinde dört adet yirmi metrelik oturan devi bulunan tapınaklar ve ada tapınağı Filae — hepsi Asvan Yüksek Barajı'nın göletinden kurtarmak için taş taş taşındı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Bu tapınakları 1960'larda kurtaran kampanya, doğrudan Dünya Mirası Sözleşmesi'nin kendisine ilham verdi; anıtlar Mısır sanatının olağanüstü bir örneği olarak listelendi.",
      },
      {
        question: "Nasıl taşındılar?",
        answer:
          "1964–1968 arasında tapınaklar, bazıları otuz ton ağırlığında binden fazla bloğa kesildi ve 65 metre yukarıya, 200 metre geriye, yapay bir dağın içine yeniden monte edildi.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Yılda iki kez güneş ışığı 60 metre içeri girip iç kutsal alandaki heykelleri aydınlatır. Taşıma bu tarihleri yaklaşık bir gün kaydırdı — mühendisliğin bir güneş hizalamasını yeniden zamanlaması ender görülür.",
      },
    ],
  },

  "eg-historic-cairo": {
    name: "Tarihî Kahire",
    city: "Kahire",
    location: "Kahire",
    description:
      "Dünyanın en eski İslam kentlerinden biri; Fatımî döneminden başlayarak camiler, medreseler, hamamlar ve çeşmelerle yoğun ve hâlâ Han el-Halili'nin ortaçağ çarşı sokağıyla örülü.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO tarihî Kahire'yi onuncu yüzyıla uzanan ve yaşayan bir kent merkezi olmayı sürdüren, dünyadaki en büyük İslam mimarisi yoğunlaşmalarından biri olarak tanıdı.",
      },
      {
        question: "El-Ezher nedir?",
        answer:
          "970'te kurulan bu cami ve ona bağlı üniversite, dünyanın kesintisiz işleyen en eski yükseköğretim kurumlarından biridir ve Sünnî ilim geleneğinde merkezî bir otorite olmayı sürdürür.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Kent birkaç kilometrekare içinde birkaç yüz tescilli anıt barındırır. Bab Zuveyla'nın minarelerine çıkmak, ortaçağ dokusunun ne kadar sıkı örüldüğünü en açık gösteren manzarayı sunuyor.",
      },
    ],
  },

  "eg-saint-catherine": {
    name: "Aziz Katherina Bölgesi",
    city: "Sina",
    location: "Güney Sina",
    description:
      "Altıncı yüzyılda Sina Dağı'nın eteğinde kurulan bir Ortodoks manastırı; Vatikan'dan sonra erken dönem elyazması ve ikona bakımından ikinci en büyük koleksiyonu barındırıyor ve bir kez bile yıkılmadı ya da terk edilmedi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO manastırın olağanüstü mimarisini ve koleksiyonlarını, ayrıca Hristiyanlık, İslam ve Yahudilik tarafından birlikte kutsal sayılan bir dağın kutsallığını gerekçe gösterdi.",
      },
      {
        question: "Neden bu kadar uzun ayakta kaldı?",
        answer:
          "Doğrudan Hz. Muhammed'den koruma bahşettiği söylenen bir belge barındırıyor ve Fatımî döneminde surların içine bir mescit yapıldı. Birbirini izleyen yönetimler on dört yüzyıl boyunca ona dokunmadı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Kütüphane, bilinen en eski neredeyse eksiksiz İncillerden biri olan Codex Sinaiticus'u korumuştu. Gündoğumu için Sina Dağı'na tırmanmak deve yolundan ya da 3.750 Tövbe Basamağı'ndan kabaca üç saat sürüyor.",
      },
    ],
  },

  "eg-wadi-al-hitan": {
    name: "Vadi el-Hitan (Balina Vadisi)",
    city: "Feyyum",
    location: "Feyyum",
    description:
      "Hâlâ arka bacakları olan erken balinaların — arkeosetlerin — yüzlerce fosil iskeletini barındıran bir çöl vadisi; fosil kaydındaki en iyi belgelenmiş evrimsel geçişlerden birini kaydediyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu olağanüstü bilimsel değerdeki fosil kanıtları için listeye aldı; kabaca kırk milyon yıl önce balinaları okyanusa açılan memelilere dönüşürken gösteriyor.",
      },
      {
        question: "Fosiller neyi gösteriyor?",
        answer:
          "Basilosaurus ve Dorudon iskeletleri ayakları ve parmaklarıyla eksiksiz ama küçük arka bacaklar taşıyor — körelmiş, artık ağırlık taşımayan ve kara memelilerinden geldiklerinin doğrudan fiziksel kanıtı olan uzuvlar.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Vadi Kahire'nin yaklaşık 150 km güneybatısında ve dört çeker araçla ulaşılıyor. Fosiller bulundukları yerde bırakılmış; klasik bir müze yerine işaretli yürüyüş güzergâhları var.",
      },
    ],
  },

  // ------------------------------------------------------------------ Fas
  "ma-fez": {
    name: "Fes Medinası",
    city: "Fes",
    location: "Fes-Meknes",
    description:
      "Dokuzuncu yüzyılda kurulan Fes el-Bali, dünyanın en büyük araçsız kent alanıdır — araç geçemeyecek kadar dar yaklaşık dokuz bin sokak, hâlâ eşek ve el arabasıyla hizmet görüyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO medinayı, kentsel dokusunu, zanaatlarını ve toplumsal örgütlenmesini büyük ölçüde bozulmadan korumuş ortaçağ İslam kentinin olağanüstü bir örneği olarak tanıdı.",
      },
      {
        question: "Karaviyyin nedir?",
        answer:
          "859'da Fatima el-Fihri tarafından kurulan cami ve öğretim kurumu; UNESCO ve Guinness tarafından dünyanın kesintisiz işleyen en eski derece veren üniversitesi olarak kabul ediliyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Chouara tabakhanesi hâlâ taş tekneler ve on birinci yüzyıldan bu yana özünde değişmemiş yöntemler kullanıyor. Teraslarda ziyaretçilere nane dalları veriliyor — koku ağır.",
      },
    ],
  },

  "ma-marrakesh": {
    name: "Marakeş Medinası",
    city: "Marakeş",
    location: "Marakeş-Safi",
    description:
      "1070'te kurulmuş, kızıl surlarla çevrili bir imparatorluk kenti; merkezinde her akşam hikâye anlatıcıları, müzisyenler ve yemek tezgâhlarıyla açık hava tiyatrosuna dönüşen Jemaa el-Fna var.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO medinanın anıtlarını ve siyasi ile kültürel başkent olma rolünü, hâlâ işleyen geleneksel kentsel ve ticari yapısıyla birlikte gerekçe gösterdi.",
      },
      {
        question: "Jemaa el-Fna'yı özel kılan nedir?",
        answer:
          "2001'de İnsanlığın Sözlü ve Somut Olmayan Mirasının Başyapıtı ilan edildi — bu tanınma herhangi bir yapıya değil, meydanın yaşayan gösteri geleneklerine verildi.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Kutubiye minaresi, sonradan Sevilla'daki Giralda ile Rabat'taki Hassan Kulesi'nin izlediği modeli belirledi. Suklar zanaata göre düzenlenmiştir; bu ortaçağ düzeni hâlâ geçerli.",
      },
    ],
  },

  "ma-ait-ben-haddou": {
    name: "Ait Bin Haddu Kasrı",
    city: "Ouarzazate",
    location: "Ouarzazate, Drâa-Tafilalet",
    description:
      "Sahra ile Marakeş arasındaki eski kervan yolu üzerinde bir yamaca tırmanan, sıkıştırılmış toprak kulelerden oluşan müstahkem bir köy; köşe kuleleriyle tek bir surla savunuluyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu güney Fas toprak mimarisinin ve sert bir çevreye uyarlanmış savunmalı bir yerleşim tipi olarak kasrın çarpıcı bir örneği olarak tanıdı.",
      },
      {
        question: "Nasıl inşa edildi?",
        answer:
          "Pisé — ahşap kalıplar arasında sıkıştırılmış toprak — samanla ve bağlayıcı olarak kireçle. Çöl sıcağına karşı üstün yalıtım sağlar ama şiddetli yağmurda çözülür, bu yüzden duvarlar sürekli yenilenir.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Arabistanlı Lawrence'tan Gladyatör'e onlarca filmde göründü. İçinde yalnızca birkaç aile yaşıyor; çoğu, nehrin karşısındaki modern köye taşındı.",
      },
    ],
  },

  "ma-volubilis": {
    name: "Volubilis Arkeolojik Alanı",
    city: "Meknes",
    location: "Fes-Meknes",
    description:
      "Fas'ın en iyi korunmuş Roma kenti; Mauretania Tingitana'nın başkentiydi ve bir bazilika, zafer takı ile zemin mozaikleri hâlâ açık gökyüzü altında yerinde duran evler barındırıyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Volubilis'i imparatorluğun kenarındaki büyük bir Roma sömürge kentinin olağanüstü derecede iyi korunmuş örneği ve sonradan İslam hükümdarlarınca iskân edilmiş bir yer olarak gösterdi.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "İlk Fas Müslüman hanedanının kurucusu I. İdris 788'de buraya sığındı. Kent, Roma çekildikten sonra yüzyıllarca yaşandı ve ancak 1755 depreminin ardından boşaldı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Orpheus ve Herkül'ün İşleri dahil mozaikler müzede değil, hâlâ bulundukları yerde. Neredeyse hiç gölge yok ve platodaki yaz öğle sıcağı sert.",
      },
    ],
  },

  // ----------------------------------------------------------- Avustralya
  "au-great-barrier-reef": {
    name: "Büyük Set Resifi",
    city: "Cairns",
    location: "Queensland, Mercan Denizi",
    description:
      "Yeryüzünün en büyük mercan resifi sistemi; yaklaşık 2.300 kilometre boyunca üç bine yakın ayrı resif ve yüzlerce ada — canlı organizmaların şimdiye dek kurduğu en büyük yapı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu güzelliği, jeolojik süreçleri, ekolojik karmaşıklığı ve biyoçeşitliliği için dört doğal ölçütün tamamı altında listeye aldı — son derece ender bir ayrıcalık.",
      },
      {
        question: "Mercan ağarması nedir?",
        answer:
          "Isı stresi, mercanın kendisini besleyen ve renklendiren algleri dışarı atmasına yol açar ve geriye beyaz iskeletler kalır. Resif, yükselen deniz sıcaklıklarının sürüklediği toplu ağarma olaylarını 2016'dan bu yana defalarca yaşadı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Yaklaşık 1.500 balık türünü, dünyanın yedi deniz kaplumbağası türünün altısını ve dugongları barındırıyor. Resif dostu güneş kremi ve ruhsatlı operatörler ziyaretçi etkisini belirgin biçimde azaltıyor.",
      },
    ],
  },

  "au-uluru": {
    name: "Uluru-Kata Tjuta Millî Parkı",
    city: "Yulara",
    location: "Kuzey Toprakları",
    description:
      "Çölden 348 metre yükselen, kütlesinin çoğu hâlâ yeraltında olan bir kumtaşı adakayası; Anangu için kutsal ve geleneksel sahiplerin hukuku ile yaratılış bilgisi olan Tjukurpa'nın merkezinde.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Karma bir alandır; önce jeolojisi için, sonra 1994'te kültürel peyzajı için listelendi — Yerli arazi yönetiminin dünya mirası olarak tanınmasının en erken örneklerinden biri.",
      },
      {
        question: "Neden renk değiştiriyor?",
        answer:
          "Kumtaşındaki demir yüzeyde oksitlenmiştir ve şafakla alacakaranlıktaki alçak açılı ışık kısa dalga boylarını saçarak kayayı yanan bir kırmızıda bırakır. Yağmur onu gümüşi griye çevirir ve geçici şelaleler oluşur.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Tırmanış, Anangu'nun talebi üzerine Ekim 2019'da kalıcı olarak kapatıldı. Bazı alanların fotoğraflanmaması gerekiyor ve tabelalar bunları açıkça belirtiyor.",
      },
    ],
  },

  "au-sydney-opera-house": {
    name: "Sidney Opera Binası",
    city: "Sidney",
    location: "Sidney, Yeni Güney Galler",
    description:
      "Jørn Utzon'un Bennelong Point'teki kabuk çatılı gösteri sanatları merkezi; on dört yıllık inşaatın ve kendi mühendislerini neredeyse yenilgiye uğratan bir yapısal sorunun ardından 1973'te açıldı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu yirminci yüzyıl mimarisinin bir başyapıtı ve büyük bir sanatsal anıt olarak tanıdı; alışılmadık biçimde erken ve mimarı hayattayken listelendi.",
      },
      {
        question: "Kabuklar nasıl çözüldü?",
        answer:
          "Özgün serbest biçimli eğriler ne inşa edilebiliyor ne fiyatlandırılabiliyordu. Utzon'un buluşu her kabuğu tek bir kürenin yüzeyinden türetmekti; böylece hepsi tekrar eden prefabrik parçalardan üretilebildi.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "İsveç'te üretilmiş bir milyondan fazla karo, parlak ve mat olmak üzere iki yüzeyle kaplanmıştır; bu yüzden beyaz okunur ama hiç göz almaz. Utzon 1966'da istifa etti ve tamamlanmış yapıyı hiç görmedi.",
      },
    ],
  },

  "au-kakadu": {
    name: "Kakadu Millî Parkı",
    city: "Jabiru",
    location: "Kuzey Toprakları",
    description:
      "Yaklaşık yirmi bin kilometrekarelik yamaç, taşkın ovası ve muson ormanı; dünyanın kesintisiz sürmüş en eski kültürü tarafından on binlerce yıl boyunca resmedilmiş kaya sanatı galerilerini barındırıyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Kakadu hem doğal hem kültürel değerleri için listelenmiştir — sulak alan ekosistemleri ve herhangi bir insan toplumunun ürettiği en uzun tarihsel kayıtlardan birini oluşturan kaya sanatı.",
      },
      {
        question: "Kaya sanatı ne kadar eski?",
        answer:
          "Ubirr ve Nourlangie'deki bazı resimler yaklaşık yirmi bin yıllık ve dizi temas dönemine kadar sürüyor — aralarında Avrupa yelkenlileri ve tüfek tasvirleri de var.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Bininj ve Mungguy halkları yağmurlu ve kurak yerine altı mevsim tanır ve muson döneminde birçok yol geçilmez olur. Hem tuzlu su hem tatlı su timsahı bulunur; asılı uyarılar ciddiye alınmalıdır.",
      },
    ],
  },
};
