import type { LocalizedSite } from "@/lib/types";

/** İtalya, Fransa ve İspanya miraslarının Türkçe içeriği. */
export const trEuropeWest: Record<string, LocalizedSite> = {
  // ---------------------------------------------------------------- İtalya
  "it-rome": {
    name: "Roma Tarihî Merkezi",
    city: "Roma",
    location: "Roma, Lazio",
    description:
      "Kolezyum, Forum, Pantheon ve papalık kentinin Barok meydanları aynı birkaç kilometrekareye sığar; birbirinin yerini almak yerine üst üste yığılmışlardır. Roma, sınırları içinde ikinci bir egemen devlet barındıran tek Dünya Mirası'dır.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Roma'yı, Batı dünyasının siyasi ve hukuki yapılarını biçimlendiren bir imparatorluğun, sonra da Katolik Kilisesi'nin merkezi olarak tanıdı — antikçağdan Barok'a kesintisiz bir mimari kayıtla birlikte.",
      },
      {
        question: "Pantheon'u olağanüstü kılan nedir?",
        answer:
          "126 dolaylarında tamamlanan donatısız beton kubbesi, bugün hâlâ türünün inşa edilmiş en büyüğüdür. Karışım yukarı doğru kademeli olarak hafifletilmiş, tepedeki göz ise gökyüzüne açık bırakılmıştır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Kolezyum, Forum ve Palatino Tepesi tek bir birleşik bilet paylaşır; yazın zaman damgalı girişler günler öncesinden tükenir. Tarihî merkezin çoğu yürünebilir, ama arnavut kaldırımları yorucudur.",
      },
    ],
  },

  "it-venice": {
    name: "Venedik ve Lagünü",
    city: "Venedik",
    location: "Venedik, Veneto",
    description:
      "Gelgitli bir lagünün çamuruna çakılmış milyonlarca ahşap kazığın üstüne kurulan kent, altı yüzyıl boyunca Akdeniz ticaretini denetleyen bir deniz cumhuriyetine dönüştü. Buradaki her yapı suyla girilmiş bir tartışmadır — ve şu an tartışmayı su kazanıyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Listeleme kenti ve lagününün tamamını tek bir alan olarak kapsar: üzerine kurulduğu kırılgan ekosistemden ayrılamayacak olağanüstü bir mimari başarı.",
      },
      {
        question: "Kent aslında neyin üstünde duruyor?",
        answer:
          "Yapılar, sağlam kil tabakasına çakılmış ahşap kazıklara oturur. Oksijensiz çamura gömülü kalan ahşap hiç çürümedi; yavaşça taşlaştı ve büyük bölümü bin yıldan uzun süredir yük taşıyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Acqua alta denen su basmaları en çok ekim–ocak arasında görülür; o dönemde San Marco Meydanı'na yükseltilmiş yürüme yolları kurulur. Yoğun günlerde günübirlik ziyaretçi ücreti uygulanır ve yüksek gelgit beklendiğinde MOSE bariyerleri kaldırılır.",
      },
    ],
  },

  "it-florence": {
    name: "Floransa Tarihî Merkezi",
    city: "Floransa",
    location: "Floransa, Toskana",
    description:
      "Derli toplu bir ortaçağ sokak dokusunun içinde dünyanın en yoğun Rönesans sanatı birikimi yer alır: Brunelleschi'nin kubbesi, Giotto'nun çan kulesi, Uffizi ve 1345'ten beri ayakta duran dükkânlarla kaplı bir köprü.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Floransa'yı Rönesans'ın doğduğu yer olarak tanımladı; altı yüzyıllık olağanüstü sanatsal üretim küçük ve bozulmamış bir tarihî çekirdekte toplanmış durumda.",
      },
      {
        question: "Katedralin kubbesi nasıl yapıldı?",
        answer:
          "Brunelleschi 45 metrelik açıklığı kalıp kullanmadan örttü; çift kabuk ve balıksırtı tuğla düzeniyle her halkayı yükseldikçe kendi kendini taşır hâle getirdi. Antikçağdan beri kimse böyle bir açıklığı çözmemişti ve o da yöntemini büyük ölçüde açıklamayı reddetti.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Uffizi ve Accademia biletleri çok önceden ayrılmalı. Kubbeye çıkmak, iki kabuk arasındaki dar geçitte 463 basamak demek ve yarı yolda geri dönmek mümkün değil.",
      },
    ],
  },

  "it-pompeii": {
    name: "Pompei ve Herculaneum Arkeolojik Alanları",
    city: "Napoli",
    location: "Napoli, Campania",
    description:
      "Vezüv 79 yılında iki Roma kentini gömdü: Pompei'yi pomza altında, Herculaneum'u ise ahşabı ve yiyeceği kömürleştiren aşırı sıcak bir akıntı altında. Ortaya çıkan şey bir harabe değil, yarıda kesilmiş bir gündür — fırınlarda ekmek, duvarlarda yazılar, yerinde duran mobilyalar.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO alanları antik gündelik yaşamın eksiksiz ve eşsiz bir görüntüsü olarak gösterdi; tek bir ana donmuş ve başka hiçbir arkeolojik alanın yakalayamadığı bir düzeyde korunmuş durumda.",
      },
      {
        question: "Beden kalıpları nasıl yapıldı?",
        answer:
          "Bedenler sertleşmiş külün içinde çürüyerek boşluklar bıraktı. Giuseppe Fiorelli 1863'te bu boşluklara alçı dökmeye ve çevresini kazmaya başladı; ölenlerin duruşlarını böyle geri kazandı. Yöntem bugün reçineyle sürüyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Pompei çok geniş ve neredeyse hiç gölgesiz; Herculaneum ise çok daha küçük, daha iyi korunmuş ve yarım günde çoğu zaman daha doyurucu. Evler dönüşümlü açıldığı için ünlü fresklerin bazıları kapalı olabilir.",
      },
    ],
  },

  "it-pisa": {
    name: "Pisa Duomo Meydanı",
    city: "Pisa",
    location: "Pisa, Toskana",
    description:
      "Sokakların sıkıştırmadığı açık bir çimenliğe yerleştirilmiş dört beyaz mermer yapı: katedral, vaftizhane, çan kulesi ve mezarlık. Çan kulesi daha üçüncü katı bitmeden eğilmeye başladı ve o günden beri bir mühendislik sorunu.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO topluluğu Romanesk mimarinin bir başyapıtı ve açık alanda bütünlüklü bir kompozisyon olarak tasarlanmış anıtsal bir yapı grubunun olağanüstü örneği saydı.",
      },
      {
        question: "Kule neden eğik?",
        answer:
          "Zemin yumuşak alüvyonlu silt ve kilden oluşuyor, temeller ise yalnızca üç metre derinlikte. İnşaat sırasında üst katları eğriltip dengelemeye çalıştılar; bu yüzden kule aslında hafifçe muz biçimindedir.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "2001'de tamamlanan sağlamlaştırma çalışması yüksek taraftan toprak alarak eğimi yaklaşık 45 santimetre azalttı. Kuleye çıkışlar saatli, sayıca sınırlı ve küçük çocuklara kapalı.",
      },
    ],
  },

  "it-amalfi": {
    name: "Amalfi Kıyısı",
    city: "Salerno",
    location: "Amalfi Kıyısı, Salerno, Campania",
    description:
      "Tiren Denizi'nin üstünde kasabaların uçurumlara tutunduğu, kayaya oyulmuş bir yolla birbirine bağlanan elli kilometrelik neredeyse dikey kıyı şeridi. Teraslı limon bahçeleri ve bağlar, bin yıldır örülüp yeniden örülen kuru taş duvarlar üzerinde yamaçlara tırmanır.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Kültürel peyzaj olarak listelenmiştir — değer yalnızca manzarada değil, Akdeniz topluluklarının teraslama ve yerleşimle bu sert araziye nasıl uyum sağladığındadır.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Amalfi, İtalya'nın deniz cumhuriyetlerinin ilkiydi; Venedik ya da Cenova yükselmeden önce Bizans ve Fatımî dünyasıyla ticaret yapıyordu. Denizcilik yasası Tabula Amalphitana yüzyıllarca Akdeniz taşımacılığını düzenledi.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Kıyı yolu dar ve keskin virajlı, yazın trafik ağır; Amalfi, Positano ve Sorrento arasındaki vapurlar genellikle daha hızlıdır. Birçok köye yalnızca uzun taş merdivenlerle ulaşılır.",
      },
    ],
  },

  "it-matera": {
    name: "Matera Sassi'leri ve Kaya Kiliseleri Parkı",
    city: "Matera",
    location: "Matera, Basilicata",
    description:
      "Bir kireçtaşı vadisine oyulmuş ve yaklaşık dokuz bin yıldır kesintisiz yaşanan mağara konutları — Akdeniz'in hâlâ iskân edilen en eski yerleşimi olabilir. 1950'lerde ulusal bir utanç ilan edilip zorla boşaltılan Sassi'ler, sonra büyük emekle yeniden hayata döndürüldü.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO burayı arazisine ve ekosistemine kusursuzca uyarlanmış bir troglodit yerleşimin günümüze ulaşan en olağanüstü örneği olarak gösterdi; su toplama sistemi dikkate değer bir incelik taşıyor.",
      },
      {
        question: "Yirminci yüzyılda ne oldu?",
        answer:
          "Savaş sonrası raporlar, ailelerin hayvanlarıyla tek bir mağarayı paylaştığını, sıtma ve yüksek bebek ölümlerini anlatıyordu. 1952'de İtalyan hükümeti yaklaşık 15.000 kişiyi zorla yeni konutlara taşıdı ve Sassi'ler onlarca yıl boş kaldı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Mağaraların çoğu bugün otel, restoran ve müze; biri ise 1950'lerin koşullarını gösteren döşenmemiş bir konut olarak korunuyor. Basamaklı sokaklar dik ve yağmurda kaygan.",
      },
    ],
  },

  "it-dolomites": {
    name: "Dolomitler",
    city: "Belluno",
    location: "Belluno, Bolzano, Trento, Pordenone ve Udine",
    description:
      "Kuzey İtalya Alpleri'nde dokuz dağ grubuna yayılan, alpin çayırlardan aniden yükselen soluk kireçtaşı kuleler, sivri uçlar ve dik duvarlar. Gün batımında kaya önce pembeye, sonra koyu kırmızıya döner; yöre halkı buna enrosadira der.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Dolomitler hem olağanüstü doğal güzellikleri hem de jeolojik önemleri için listeye girdi; dünyanın en eksiksiz Mezozoik karbonat platformu kayıtlarından birini korur — bugün dağ olarak duran fosil resifler.",
      },
      {
        question: "Kayalar neden o renkte?",
        answer:
          "Kaya, jeolog Déodat de Dolomieu'den adını alan kalsiyum-magnezyum karbonat dolomittir. Kristal yapısı alçak açılı ışığı öyle yansıtır ki şafak ve alacakaranlıkta o karakteristik gül rengi parıltı ortaya çıkar.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Buradaki via ferrata rotaları Birinci Dünya Savaşı askerî tesislerinden doğdu — cephe hattı tam da bu zirvelerden geçiyordu ve yüksekte tüneller ile top mevzileri hâlâ duruyor.",
      },
    ],
  },

  // ---------------------------------------------------------------- Fransa
  "fr-mont-saint-michel": {
    name: "Mont-Saint-Michel ve Körfezi",
    city: "Le Mont-Saint-Michel",
    location: "Manche, Normandiya",
    description:
      "Avrupa'nın en yüksek gelgit farklarından birine sahip bir körfezde, granit bir adacığın üstüne yığılmış Benediktin manastırı. Köy onun altında spiral çizerek yükselir ve deniz kumların üzerinden geldiğinde bütün siluet yüzüyormuş gibi görünür.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO dik bir kaya adasına Gotik bir manastır inşa etmenin olağanüstü teknik başarısını ve doğal alanla ona yanıt veren mimarinin bütünlüğünü gerekçe gösterdi.",
      },
      {
        question: "Gelgit ne kadar sert?",
        answer:
          "Körfezdeki gelgit farkı 14 metreye yaklaşır ve su, düzlükler boyunca bir insanın rahatça yürüyebileceğinden hızlı ilerler. Körfezdeki bataklık kumlar nedeniyle geçişlerin rehberli yapılması şiddetle önerilir.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "1879'da yapılan set körfezin alüvyonla dolmasına yol açtı; 2014'te yerini suyun yeniden dolaşmasına izin veren kazıklı bir köprü aldı ve ada en yüksek gelgitlerde yeniden ada oldu.",
      },
    ],
  },

  "fr-versailles": {
    name: "Versailles Sarayı ve Parkı",
    city: "Versailles",
    location: "Versailles, Île-de-France",
    description:
      "XIV. Louis bir av köşkünü mutlak monarşinin merkezine dönüştürdü ve bütün Fransız sarayını gözünün önünde tutabileceği bu yere taşıdı. Aynalı Galeri, devlet daireleri ve 800 hektarlık düzenli bahçeler bir konut olduğu kadar bir siyaset aracıydı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Versailles'ı bir yüzyıldan uzun süre Avrupa kraliyet konutlarının modeli ve mimariyi, iç mekân bezemesini ve peyzaj tasarımını birleştiren eksiksiz bir sanatsal yaratım olarak tanıdı.",
      },
      {
        question: "Aynalı Galeri nedir?",
        answer:
          "Bahçeye bakan pencerelerin karşısına 357 ayna yerleştirilmiş 73 metrelik bir galeri — ayna üretiminin Venedik tekelinde olduğu bir dönemde savurgan bir gösteri. Versailles Antlaşması 1919'da bu salonda imzalandı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Bahçedeki fıskiyeler yalnızca programlı müzikli gösterilerde çalışır; çünkü özgün yerçekimiyle beslenen sistem hiçbir zaman hepsini aynı anda besleyemedi. XIV. Louis döneminde bile kral yaklaştıkça sırayla açılıyorlardı.",
      },
    ],
  },

  "fr-chartres": {
    name: "Chartres Katedrali",
    city: "Chartres",
    location: "Chartres, Centre-Val de Loire",
    description:
      "Büyük Fransız Gotik katedrallerinin en eksiksiz korunanı; 1194'teki yangından sonra yeniden inşa edildi ve alışılmadık bir hızla tamamlandı. Yaklaşık 150 özgün vitray penceresini ve ana neftin zeminine işlenmiş labirentini koruyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu Fransız Gotik sanatının doruğu olarak nitelendirdi ve heykel ile camının, kendi kuşağındaki katedraller arasında eşi görülmemiş ölçüde günümüze ulaştığını vurguladı.",
      },
      {
        question: "'Chartres mavisi' nedir?",
        answer:
          "Ortaçağ tarifi hiç kaydedilmemiş ve yeniden üretilmeye direnen koyu bir kobalt cam. Yoğunluğu, yüzeye uygulanan herhangi bir işlemden değil, camın kendi bileşiminden geliyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Zemindeki labirent genellikle sandalyelerle kaplıdır ve belirli günlerde, çoğunlukla sezon içindeki cumaları açılır. Uzun süredir devam eden iç temizlik programı koruma uzmanları arasında keskin biçimde tartışılıyor.",
      },
    ],
  },

  "fr-vezere": {
    name: "Vézère Vadisi Tarih Öncesi Alanları ve Bezeli Mağaraları",
    city: "Montignac",
    location: "Dordogne, Nouvelle-Aquitaine",
    description:
      "Tek bir nehir vadisi boyunca on beş bezeli mağara ve 147 tarih öncesi alan; aralarında Lascaux da var. Yaklaşık 17.000 yıl önce, yirminci yüzyılı şaşırtan bir anatomik ustalıkla resmedilmiş 600 kadar hayvan figürü barındırır.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO vadiyi Paleolitik sanat ve iskân alanlarının yoğunluğu nedeniyle listeye aldı; bunlar birlikte on binlerce yıllık insan sanatsal ve kültürel gelişimini belgeliyor.",
      },
      {
        question: "Lascaux'yu kim buldu?",
        answer:
          "1940'ta dört genç ve bir köpek. Mağara 1948'de ziyarete açıldı, ama ziyaretçi nefesi karbondioksiti ve nemi yosun üretecek kadar yükseltti ve pigmentlere zarar verdi; 1963'te kalıcı olarak kapatıldı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Özgün mağaraya girilemiyor. 2016'da açılan Lascaux IV, resimleri milimetre hassasiyetinde yeniden üreten tam ölçekli bir kopya; yakındaki Font-de-Gaume ise hâlâ açık olan çok az sayıdaki gerçek bezeli mağaradan biri.",
      },
    ],
  },

  "fr-paris-seine": {
    name: "Paris, Seine Kıyıları",
    city: "Paris",
    location: "Paris, Île-de-France",
    description:
      "Listelenen alan nehir boyunca Louvre'dan Eyfel Kulesi'ne uzanır; Notre-Dame'ı, Sainte-Chapelle'i, Concorde Meydanı'nı ve modern kente biçimini veren Haussmann rıhtımlarını kapsar.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO nehir kıyılarını Paris'in evriminin kaydı olarak tanıdı; birbirini izleyen mimari ve kentsel tasarım dönemleri tek bir kesintisiz su şeridi boyunca okunabiliyor.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "III. Napolyon döneminde Haussmann'ın 1853–1870 arasındaki yeniden inşası ortaçağ mahallelerinin içinden geniş bulvarlar açtı ve bugün Paris'in simgesi sayılan tekdüze taş cepheleri ile mansart çatıları yarattı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Notre-Dame, 2019 yangınının ardından Aralık 2024'te yeniden açıldı; kule Viollet-le-Duc'ün tasarımına göre yeniden inşa edildi. Sainte-Chapelle'in üst şapeli en iyi parlak öğleden sonra ışığında görülür.",
      },
    ],
  },

  "fr-pont-du-gard": {
    name: "Pont du Gard",
    city: "Vers-Pont-du-Gard",
    location: "Gard, Occitanie",
    description:
      "Birinci yüzyılda Gardon nehri vadisinin üzerinden su taşımak için yapılmış 49 metre yüksekliğinde üç katlı Roma su kemeri. Neredeyse tamamen harçsız, yalnızca sürtünmenin tuttuğu kadar hassas kesilmiş bloklardan örülmüştür.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu Roma hidrolik mühendisliğinin teknik ve sanatsal bir başyapıtı ve günümüze ulaşan en yüksek Roma su kemeri köprüsü olarak tanımladı.",
      },
      {
        question: "Mühendisliği ne kadar hassastı?",
        answer:
          "Nîmes'e giden 50 kilometrelik su yolunun toplam düşüşü yalnızca 12,6 metre — yaklaşık binde 0,3'lük bir eğim. Asıl etkileyici olan, tepeler boyunca bunu modern aletsiz ölçebilmiş olmalarıdır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Yazın köprünün altındaki nehirde yüzmek serbesttir ve alanda Roma su temini üzerine bir müze bulunur. Bazı taşlar hâlâ ustaların yerleştirme işaretlerini taşıyor.",
      },
    ],
  },

  "fr-strasbourg": {
    name: "Strazburg, Grande-Île ve Neustadt",
    city: "Strazburg",
    location: "Strazburg, Grand Est",
    description:
      "İki yüzyıldan uzun süre dünyanın en yüksek yapısı olan pembe kumtaşı bir katedralin çevresinde, ahşap karkas evler ve üstü kapalı köprülerden oluşan bir ada kent merkezi; 2017'de ötesindeki Alman imparatorluk mahallesini de kapsayacak şekilde genişletildi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Genişletilmiş listeleme, ortaçağ Fransız ada çekirdeği ile 1880'lerin planlı Alman Neustadt'ının birlikte, defalarca el değiştirmiş bir kentin değişen kimliğini nasıl belgelediğini tanır.",
      },
      {
        question: "Astronomik saat nedir?",
        answer:
          "Katedralin Rönesans saati güneş ve ay yörüngelerini, artık yılları ve Paskalya tarihini izler; her gün 12.30'da otomatik figürler geçit yapar. Hesaplama mekanizması yüzyıllar ötesi için doğrudur.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Bir zamanlar dabakçıların ve değirmencilerin yaşadığı Petite France mahallesi en iyi korunmuş yarı ahşap evlere sahiptir. Katedral platformuna çıkış 332 basamaktır ve açık havalarda Kara Orman'a kadar görüş sunar.",
      },
    ],
  },

  // -------------------------------------------------------------- İspanya
  "es-alhambra": {
    name: "Elhamra, Generalife ve Albayzín",
    city: "Granada",
    location: "Granada, Endülüs",
    description:
      "Granada'nın üstünde, iç mekânları taşı oymalı alçıya, mukarnas tonozlara ve suya dönüştüren bir Nasrî saray-kalesi. On dördüncü yüzyılda tamamlandı ve Batı Avrupa'daki Müslüman yönetiminin son merkezi oldu.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO topluluğu Nasrî sanatının günümüze ulaşan en önemli örneği olarak tanıdı; Generalife bahçeleri ve vadinin karşısındaki Mağribî mahallesi Albayzín ile birlikte.",
      },
      {
        question: "Bezemesini olağanüstü kılan nedir?",
        answer:
          "Duvarlar sonsuz çeşitlemeyle yazılar, geometrik geçmeler ve bitkisel desenler taşır; aralarında binlerce kez yinelenen 'Allah'tan başka galip yoktur' ibaresi de vardır. Matematikçiler çinilerinde mümkün on yedi duvar kâğıdı simetri grubunun çoğunu saptamıştır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Nasrî Sarayları'na giriş katı yarım saatlik zaman dilimleriyledir ve haftalar öncesinden tükenir. Biletler kimlik belgesiyle eşleştirildiği için devredilemez.",
      },
    ],
  },

  "es-cordoba": {
    name: "Córdoba Tarihî Merkezi",
    city: "Córdoba",
    location: "Córdoba, Endülüs",
    description:
      "Mezquita'nın sütunlu salonu, Córdoba Avrupa'nın en büyük kenti olduğu dönemde yükselen, çift katlı kırmızı-beyaz kemerler taşıyan yüzlerce sütun barındırır. Sonradan tam ortasına bir Rönesans katedrali yerleştirilmiştir.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO cami-katedral ile çevresindeki mahalleyi, Batı'daki Emevî halifeliğinin ve anıtlarını yıkmak yerine dönüştüren birbirini izleyen kültürlerin olağanüstü bir kaydı olarak gösterdi.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Onuncu yüzyıl Córdoba'sında halk kütüphaneleri, sokak aydınlatması ve Yunan felsefesini ortaçağ Avrupa'sına aktaran bir bilim kültürü vardı. Hem Müslüman filozof İbn Rüşd hem Yahudi filozof Maimonides burada doğdu.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "V. Karl katedralin yerleştirilmesine izin vermiş, gördüğünde ise eşsiz bir şeyi yıkıp sıradan bir şey yaptığına hayıflandığı aktarılır. Hafta içi sabahın erken saatlerinde giriş genellikle ücretsizdir.",
      },
    ],
  },

  "es-gaudi": {
    name: "Antoni Gaudí'nin Eserleri",
    city: "Barselona",
    location: "Barselona, Katalonya",
    description:
      "Barselona ve çevresinde yedi Gaudí yapısı; Güell Parkı ve Casa Batlló'dan, 1882'de başlanan ve hâlâ inşa hâlindeki Sagrada Família'ya kadar. Bazilikanın strüktürü klasik çizimlerle değil, asılı zincir modelleriyle tasarlandı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Gaudí'nin mimarlık ve teknolojiye olağanüstü yaratıcı katkısını tanıdı; yirminci yüzyılın strüktürel ve biçimsel fikirlerini, onlar adlandırılmadan çok önce öngörmüştü.",
      },
      {
        question: "Yapıları nasıl tasarladı?",
        answer:
          "Ağırlıklı ipleri baş aşağı asarak bir yapının basınç altında izleyeceği saf zincir eğrilerini buldu, sonra modeli fotoğraflayıp ters çevirdi. Sonuç, neredeyse hiç payandaya gerek duymadan yük taşıyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Sagrada Família'nın merkezi İsa Kulesi'nin, Gaudí'nin ölümünün yüzüncü yılı olan 2026'da tamamlanması hedefleniyor. İç mekândaki ışık gün boyunca doğudaki serin mavilerden batıdaki sıcak kırmızılara kayar.",
      },
    ],
  },

  "es-santiago": {
    name: "Santiago de Compostela (Eski Şehir)",
    city: "Santiago de Compostela",
    location: "Santiago de Compostela, Galiçya",
    description:
      "Avrupa'nın en çok yürünen ortaçağ hac yolunun varış noktası; Barok bir cepheyle sarılmış Romanesk bir katedral, kıtanın dört bir yanından gelen güzergâhların sonunda durur.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO eski şehrin Romanesk, Gotik ve Barok anıtlarını ve ortaçağ Avrupa'sında kültürel alışverişi biçimlendiren simgesel bir merkez olma rolünü gerekçe gösterdi.",
      },
      {
        question: "Botafumeiro nedir?",
        answer:
          "Sekiz kişinin transept boyunca salladığı 53 kilogramlık bir buhurdan; saatte yaklaşık 68 kilometreye ulaşır. Başlangıçta işlevseldi: tütsü, haftalarca yürümüş hacıların kokusunu bastırıyordu.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Son 100 kilometreyi yürümek Compostela belgesini almaya yeter. Botafumeiro yalnızca büyük yortularda ya da özel bağışla salınır; ona göre plan yapmadan önce takvimi kontrol edin.",
      },
    ],
  },

  "es-toledo": {
    name: "Toledo Tarihî Kenti",
    city: "Toledo",
    location: "Toledo, Kastilya–La Mancha",
    description:
      "Tajo'nun neredeyse tamamen çevrelediği bir kayanın üstünde müstahkem bir kent; sinagoglar, camiler ve katedraller birbirine birkaç sokak uzaklıkta durur — üç inancın paylaştığı bir ortaçağ başkentinin fiziksel kaydı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Toledo'yu, iki bin yılı aşkın süre boyunca tek bir kentsel dokuda bir arada var olan Yahudi, Hristiyan ve İslam mirasının olağanüstü bir hazinesi olarak tanıdı.",
      },
      {
        question: "Mütercimler Okulu neydi?",
        answer:
          "On ikinci yüzyıldan itibaren buradaki bilginler Arapça ve İbranice eserleri — yalnızca Arapça nüshaları kalmış Yunanca metinler dahil — Latinceye çevirdi. Aristoteles'in büyük bölümü Batı Avrupa'ya Toledo üzerinden ulaştı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "El Greco kariyerini burada geçirdi ve Orgaz Kontu'nun Gömülüşü hâlâ kendisi için yapıldığı kilisede duruyor. Kent, Madrid'e hızlı trenle yaklaşık 30 dakika uzaklıkta.",
      },
    ],
  },

  "es-segovia": {
    name: "Segovia Eski Şehri ve Su Kemeri",
    city: "Segovia",
    location: "Segovia, Kastilya ve León",
    description:
      "167 kemerli bir Roma su kemeri, yaşayan bir kentin tam ortasından geçer; birinci yüzyıl dolaylarında harçsız granit bloklardan örülmüş ve hâlâ ana meydanın 28 metre üstünde duruyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO su kemerini Roma mühendisliğinin olağanüstü bir eseri olarak gösterdi; kiliseler, bir katedral ve Alcázar kalesiyle birlikte tarihî bir kentle bütünleşmiş durumda.",
      },
      {
        question: "Yapıyı bir arada tutan nedir?",
        answer:
          "Yalnızca granit blokların ağırlığı ve hassasiyeti — harç ya da kenet yok. Yirminci yüzyıl ortalarına kadar Frío nehrinden su taşıdı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Alcázar'ın kuleleri sık sık Disney kalesi tasarımına ilham verdiği iddiasıyla anılır. Titreşim ve egzozun taşı aşındırdığı saptandığından su kemerinin çevresinde araç trafiği kısıtlanmıştır.",
      },
    ],
  },

  "es-altamira": {
    name: "Altamira Mağarası ve Paleolitik Mağara Sanatı",
    city: "Santillana del Mar",
    location: "Kantabria",
    description:
      "Yaklaşık 14.000 yıl önce alçak bir tavana resmedilmiş çok renkli bizonlar; kayanın doğal kabarıklıkları hayvanlara hacim vermek için kullanılmış. 1880'de ilk yayımlandığında sahte sayıldı — fazla ustaca görünüyordu.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Altamira ve kuzey İspanya'daki on yedi ilişkili mağara, teknik ve anlatım niteliğiyle Avrupa'daki Paleolitik sanatın en üst ifadesi olarak listelenmiştir.",
      },
      {
        question: "Neden sahte sanıldı?",
        answer:
          "Resimleri amatör bir arkeolog ve küçük kızı bulmuştu; uzmanlar Buz Devri insanlarının böyle bir iş çıkarabileceğini kabul etmeyi reddetti. İddia ancak yirmi yıl sonra Fransa'da benzer buluntular ortaya çıkınca doğrulandı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Özgün mağara koruma amacıyla fiilen kapalıdır. Yanındaki Neocueva birebir kopyadır; küçük bir kura ara sıra çok az sayıda ziyaretçiyi sıkı koşullarla gerçek odaya kabul eder.",
      },
    ],
  },
};
