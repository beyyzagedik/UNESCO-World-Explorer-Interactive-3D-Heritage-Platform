import type { LocalizedSite } from "@/lib/types";

/** Yunanistan, Almanya, Birleşik Krallık ve Rusya miraslarının Türkçe içeriği. */
export const trEuropeNorth: Record<string, LocalizedSite> = {
  // ----------------------------------------------------------- Yunanistan
  "gr-acropolis": {
    name: "Atina Akropolisi",
    city: "Atina",
    location: "Atina, Attika",
    description:
      "Atina'nın üstündeki kireçtaşı kayalıkta Parthenon, Erekhtheion ve Propylaia yükselir; hepsi MÖ beşinci yüzyılda tek bir kuşak içinde inşa edildi. Oranları, Batı anıtsal mimarisinin başvuru ölçüsü hâline geldi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Akropolis'i klasik Yunan sanatının en yüksek ifadesi ve modern dünyayı biçimlendiren fikirlerin — demokrasi, felsefe, tiyatro — simgesi olarak tanımladı.",
      },
      {
        question: "Optik düzeltmeler nedir?",
        answer:
          "Parthenon'da neredeyse hiç gerçek düz çizgi yoktur. Sütunlar hafifçe şişkindir, içe doğru eğilir ve platform ortada yukarı kavis yapar — hepsi yapının göze kusursuz düzgün görünmesi için bilinçli düzeltmelerdir.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Parthenon 1687'ye kadar büyük ölçüde sağlamdı; o yıl bir Venedik güllesi içeride depolanan Osmanlı barutunu tutuşturdu. Aşağıdaki Akropolis Müzesi, günümüze ulaşan heykelleri Londra'dakilerin kopyalarıyla birlikte sergiliyor.",
      },
    ],
  },

  "gr-delphi": {
    name: "Delfi Arkeolojik Alanı",
    city: "Delfi",
    location: "Delfi, Fokis, Orta Yunanistan",
    description:
      "Parnassos Dağı'nın yamaçlarına teraslanmış Delfi, Yunan şehir devletlerinin savaşlardan, koloni kurmaktan ve anayasalardan önce danıştığı kehanet merkezini barındırıyordu. Antikçağ burayı dünyanın göbeği sayardı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO anıtlarla çarpıcı dağ konumunun kaynaşmasını ve alanın antik Yunan dünyası için dinî merkez ve birlik simgesi olma rolünü gerekçe gösterdi.",
      },
      {
        question: "Kehanet nasıl işliyordu?",
        answer:
          "Pythia bildirimlerini Apollon tapınağının içinden veriyordu. Jeolojik araştırmalar alanın altında hafif hidrokarbon gazları salan fay hatları saptadı; bu, trans hâli için olası fiziksel bir açıklama sunuyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Alan diktir; günün erken saatlerinde stadyuma doğru yokuş yukarı yürümek en iyisidir. Müze, günümüze ulaşan az sayıdaki büyük Yunan bronzundan biri olan Delfi Arabacısı'nı barındırıyor.",
      },
    ],
  },

  "gr-meteora": {
    name: "Meteora",
    city: "Kalambaka",
    location: "Kalambaka, Teselya",
    description:
      "Teselya ovasından yüzlerce metre yükselen kumtaşı sütunların tepesinde, on dördüncü yüzyıldan itibaren kurulmuş Ortodoks manastırları. Yüzyıllar boyunca tek ulaşım yolu ip merdiven ya da ağ vinçti.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Meteora Karma miras olarak listelenmiştir; hem olağanüstü kaya oluşumları hem de mimarisi ve Bizans sonrası resmi bunlardan ayrılamayan manastır toplulukları için.",
      },
      {
        question: "Manastırlar nasıl inşa edildi?",
        answer:
          "Malzemeler elle çevrilen vinçlerle ağlar içinde yukarı çekiliyordu. İplerin ne sıklıkta değiştirildiği sorulduğunda keşişlerin verdiği yanıt şuydu: koptuklarında.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Özgün yirmi dört manastırdan altısı hâlâ faal ve her biri haftanın farklı bir günü kapalı. Sade giyim zorunlu; girişlerde sarmalı etek veriliyor.",
      },
    ],
  },

  "gr-rhodes": {
    name: "Rodos Ortaçağ Kenti",
    city: "Rodos",
    location: "Rodos, Güney Ege",
    description:
      "İki yüzyıl boyunca Hospitalier Şövalyeleri'nin elinde kalan müstahkem bir Haçlı kenti; dört kilometrelik surlar, Gotik Şövalyeler Caddesi ve 1522 sonrasına ait Osmanlı camileri ile hamamları.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO burayı müstahkem bir ortaçağ kentinin günümüze ulaşan en iyi örneklerinden biri olarak tanıdı; Gotik askerî mimari ile sonraki Osmanlı eklerinin yan yana okunabildiği bir yer.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Şövalyeler 1480'deki büyük Osmanlı kuşatmasına dayandı, ama 1522'de altı ay sonra Kanuni Sultan Süleyman'a teslim oldu. Sağ kalanların ayrılmasına izin verildi ve sonunda Malta'ya yerleştiler.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Eski kent hâlâ yaklaşık altı bin kişinin yaşadığı bir yerleşim. Rodos Heykeli limanın yakınında bir yerde duruyordu ama hiç iz bırakmadı; kesin yeri bilinmiyor.",
      },
    ],
  },

  "gr-athos": {
    name: "Aynaroz (Athos Dağı)",
    city: "Athos Dağı",
    location: "Halkidiki, Orta Makedonya",
    description:
      "Yirmi manastırdan oluşan, kendi kendini yöneten Ortodoks manastır yarımadası; bin yıldan uzun süredir kesintisiz keşişlerin yaşadığı ve dünyanın en büyük Bizans elyazması ile ikona koleksiyonlarından birini barındıran bir yer.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Kesintisiz manastır geleneği, Bizans sanat mirası ve yüzyıllarca süren geleneksel arazi yönetiminin koruduğu Akdeniz peyzajı için Karma alan olarak listelenmiştir.",
      },
      {
        question: "Avaton kuralı nedir?",
        answer:
          "1046 tarihli bir fermandan bu yana giriş yalnızca erkeklere açıktır; yasak dişi evcil hayvanları da kapsar. Manastır toplulukları bunu, topluca üstlenilmiş bir bekârlık yeminini koruma olarak görür.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Aynaroz, Yunanistan içinde kendi yönetimi olan özerk bir yapıdır ve ibadet hayatında Jülyen takvimini ve Bizans saatini kullanır. Erkek hacılar için günlük sayısı sınırlı bir izin belgesi gerekir.",
      },
    ],
  },

  "gr-olympia": {
    name: "Olimpiya Arkeolojik Alanı",
    city: "Olimpiya",
    location: "Elis, Batı Yunanistan",
    description:
      "MÖ 776'dan başlayarak bin yıldan uzun süre boyunca dört yılda bir Olimpiyat Oyunları'nın düzenlendiği kutsal alan; Antik Dünyanın Yedi Harikası'ndan birini barındıran Zeus tapınağını içerir.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Olimpiya'yı hâlâ küresel kültürü biçimlendiren bir kurumun doğduğu yer ve Dor tapınak mimarisi ile Yunan heykelinin olağanüstü örneklerinin bulunduğu alan olarak gösterdi.",
      },
      {
        question: "Zeus Heykeli neydi?",
        answer:
          "Pheidias'ın fildişi ve altından yaptığı on iki metrelik oturan figür; geç antikçağda kayboldu. Atölyesi yakınlarda kazıldı ve kısmen üzerinde 'Pheidias'a aitim' yazan bir kupayla tanımlandı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Olimpiyat meşalesi her Oyunlar öncesinde burada, parabolik bir aynayla güneş ışığı kullanılarak yakılıyor. Ziyaretçiler özgün stadyum pistinin yaklaşık 192 metrelik uzunluğunda koşabiliyor.",
      },
    ],
  },

  // -------------------------------------------------------------- Almanya
  "de-cologne": {
    name: "Köln Katedrali",
    city: "Köln",
    location: "Köln, Kuzey Ren-Vestfalya",
    description:
      "1248'de başlandı, üç yüzyıl boyunca yarım kalmış kulesinin üstünde bir vinçle terk edildi, sonra 1880'de özgün ortaçağ planlarına göre tamamlandı. İkiz kuleleri onu kısa süreliğine dünyanın en yüksek yapısı yaptı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu insan yaratıcılığının olağanüstü bir eseri ve altı yüzyıllık inşaat boyunca Avrupa Hristiyan inancının gücünün ve sürekliliğinin güçlü bir tanığı olarak tanıdı.",
      },
      {
        question: "Savaştan nasıl kurtuldu?",
        answer:
          "Çevresindeki kent dümdüz olurken katedral on dört hava bombası aldı. Kararmış kuleleri molozun üstünde ayakta kaldı ve Müttefik ekiplerinin onları seyir işareti olarak kullandığı aktarılır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Üç Kral Kutsal Emanet Sandığı Batı dünyasının en büyük relikeridir ve bu ölçekte inşaatı haklı çıkaran ortaçağ hac akınını başlatan şeydi. Güney kuleye çıkış 533 basamaktır.",
      },
    ],
  },

  "de-aachen": {
    name: "Aachen Katedrali",
    city: "Aachen",
    location: "Aachen, Kuzey Ren-Vestfalya",
    description:
      "805 dolaylarında kutsanan Şarlman'ın Palatin Şapeli, Roma'dan bu yana Alpler'in kuzeyindeki en iddialı tonozlu yapıydı. Sekizgen kubbesinin altında otuz Alman kralı taç giydi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "1978'de listelenen ilk on iki alandan biriydi; Karolenj mimarisinin başyapıtı ve bir Avrupa sanat canlanmasının tohumu olarak tanındı.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Şarlman burada gömülüdür ve yeniden kullanılmış Roma levhalarından yapılmış sade mermer tahtı altı yüzyıl boyunca taç giyme törenlerinde kullanıldı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "1414'te eklenen Gotik koro salonu, bin metrekareyi aşan camlı yüzeyiyle döneminin en büyüklerinden birine sahiptir. Hazine dairesi ayrı bilet gerektirir.",
      },
    ],
  },

  "de-rhine": {
    name: "Yukarı Orta Ren Vadisi",
    city: "Koblenz",
    location: "Renanya-Palatinate ve Hessen",
    description:
      "Koblenz ile Bingen arasında altmış beş kilometrelik boğaz; kırk kadar tepe kalesi, teraslı bağlar ve küçük kasabalarla çevrili — Avrupa Romantizmi'nin nehir fikrini tanımlayan manzara.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "İki bin yıllık ticaret, savunma ve bağcılığın biçimlendirdiği gelişmiş bir kültürel peyzaj olarak ve on dokuzuncu yüzyıl yazarları, ressamları ile bestecileri üzerindeki etkisi nedeniyle listelenmiştir.",
      },
      {
        question: "Neden bu kadar çok kale var?",
        answer:
          "Yerel beyler nehir trafiğinden geçiş ücreti almak için kaleler inşa etti; bir dönem güzergâh boyunca altmıştan fazla ayrı ücret uygulanıyordu. Bazı kaleler aslında mazgallı gişelerdi.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Loreley kayası, seyredilebilir Ren'in en dar ve en derin noktasını işaretler; kaptanlar için hâlâ zorlu bir kesittir. Dik yamaçlardaki şist toprakları bölgenin Riesling'ini üretir.",
      },
    ],
  },

  "de-bauhaus": {
    name: "Weimar, Dessau ve Bernau'daki Bauhaus Yapıları",
    city: "Dessau",
    location: "Weimar, Dessau ve Bernau; Thüringen–Saksonya-Anhalt–Brandenburg",
    description:
      "Tasarımı işlev, endüstriyel malzemeler ve sanat ile zanaatın birliği çevresinde yeniden kuran okul; 1919'dan Nazilerin 1933'te kapatmasına dek çalıştı. Yapıları, manifestosunun en açık hâlidir.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Bauhaus'u mimari ve estetik düşüncede bir devrim olarak tanıdı; yirminci yüzyıl yapılaşması üzerindeki dünya çapındaki etkisini abartmak zor.",
      },
      {
        question: "Dessau yapısını özel kılan nedir?",
        answer:
          "Gropius'un 1926 tarihli atölye kanadı, taşıyıcı çerçevenin dışına kesintisiz bir cam perde duvar asar — sonradan modern ofis kulesini tanımlayacak tekniğin en erken tam uygulamalarından biri.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Yakındaki Ustalar Evleri, Kandinsky ve Klee gibi öğretmenler için tasarlanmıştı. Okul kapatıldığında öğretim kadrosu yurt dışına dağıldı ve yaklaşımı Amerika'ya ve ötesine taşıdı.",
      },
    ],
  },

  "de-museumsinsel": {
    name: "Müze Adası (Berlin)",
    city: "Berlin",
    location: "Mitte, Berlin",
    description:
      "Spree üzerindeki bir adada 1824–1930 arasında inşa edilmiş beş müze; sanatı ve arkeolojiyi halka açmak için tek bir kamusal proje olarak tasarlandı — Pergamon Sunağı ve Nefertiti büstü de burada.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO burayı kamu müzesi fikrinin ardındaki toplumsal idealin olağanüstü bir örneği olarak gösterdi; tek bir alanda yüzyıl süren eşgüdümlü mimariyle ifade edilmiş bir ideal.",
      },
      {
        question: "Neues Museum restorasyonu nedir?",
        answer:
          "Savaşta harap olup onlarca yıl hava koşullarına açık kalan yapı, David Chipperfield tarafından hasar bilinçli olarak görünür bırakılarak yeniden inşa edildi — şarapnel izleri ve eksik freskler düzeltilmek yerine korundu.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Pergamon Müzesi kapsamlı bir yenileme için kapalı ve bölümleri aşamalı olarak açılıyor; yola çıkmadan hangi koleksiyonların erişilebilir olduğunu kontrol edin.",
      },
    ],
  },

  "de-wurzburg": {
    name: "Würzburg Rezidansı",
    city: "Würzburg",
    location: "Würzburg, Bavyera",
    description:
      "Merdiven boşluğu, şimdiye dek resmedilmiş en büyük tavan freskiyle örtülü bir Barok prens-piskopos sarayı; Tiepolo bunu 1752–53'te, dönemin mühendislerinin çökmesini beklediği desteksiz bir tonozun üstüne yaptı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu Barok sarayların en bütünlüklü ve olağanüstü olanı olarak nitelendirdi; Avrupa'nın dört bir yanından mimarların, ressamların ve stükocuların işini tek bir siparişte birleştiriyor.",
      },
      {
        question: "1945'te ne oldu?",
        answer:
          "Bir bombardıman sarayın çatısının çoğunu yok etti, ama Balthasar Neumann'ın tonozu dayandı ve Tiepolo freski kurtuldu. Amerikalı subaylar kış gelmeden açıkta kalan yapıyı örterek onu havadan korudu.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Fresk, o dönem bilinen dört kıtayı gösterir ve Avrupa'yı prens-piskoposa en yakın yere koyar. Savaşta tamamen yok olan Ayna Kabinesi, onlarca yıl süren bir çalışmayla fotoğraflardan yeniden kuruldu.",
      },
    ],
  },

  // ---------------------------------------------------- Birleşik Krallık
  "gb-stonehenge": {
    name: "Stonehenge, Avebury ve İlişkili Alanlar",
    city: "Amesbury",
    location: "Wiltshire, İngiltere",
    description:
      "Kabaca MÖ 3000–2000 arasında dikilmiş, gündönümü gündoğumu ve günbatımına hizalanmış bir taş halkası; tümülüsler, tören yolları ve Avebury'deki çok daha büyük halkadan oluşan geniş bir Neolitik peyzajın içinde yer alır.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO anıtları tarih öncesi teknoloji ve tören pratiğinin olağanüstü bir kaydı olarak ve çevrelerindeki ilişkili alanların olağanüstü yoğunluğu için tanıdı.",
      },
      {
        question: "Taşlar nereden geldi?",
        answer:
          "Büyük sarsen taşları yaklaşık 25 km öteden geldi, ama daha küçük mavi taşlar Galler'deki Preseli Tepeleri'nden kabaca 250 km taşındı — bu mesafenin hâlâ üzerinde tam anlaşılmış bir açıklaması yok.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Normal güzergâh ziyaretçileri halkanın dışında tutar; sınırlı sayıda taş halkası erişimi ziyaret saatleri dışında rezerve edilebilir. Avebury ise ücretsiz, çitsiz ve içinde bir köy var.",
      },
    ],
  },

  "gb-tower": {
    name: "Londra Kulesi",
    city: "Londra",
    location: "Londra, İngiltere",
    description:
      "1066'dan sonra Fatih William'ın Londra'yı denetim altında tutmak için başlattığı Kule; kale, saray, darphane, hayvanat bahçesi, hapishane ve idam yeri olarak hizmet etti ve hâlâ Kraliyet Mücevherleri'ni koruyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu Norman askerî mimarisinin ve İngiltere genelindeki etkisinin simgesi ve dokuz yüzyıllık Britanya tarihine bağlı bir anıt olarak gösterdi.",
      },
      {
        question: "Kuzgunların hikâyesi nedir?",
        answer:
          "Efsaneye göre kuzgunlar giderse krallık düşer; bu yüzden en az altı tanesi, yedekleriyle birlikte tutulur. Bir Kuzgun Bakıcısı onlarla ilgilenir ve yakınlarda kalmaları için bir kanat tüyü kısaltılır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Yeoman Muhafızları surların içinde yaşar ve turları onlar verir. Her gece yapılan kilitleme töreni Anahtarlar Töreni yedi yüz yıldan uzun süredir sürüyor ve çok önceden bilet gerektiriyor.",
      },
    ],
  },

  "gb-bath": {
    name: "Bath Kenti",
    city: "Bath",
    location: "Bath, Somerset, İngiltere",
    description:
      "Britanya'nın tek sıcak su kaynakları önce bir Roma tapınağı ve hamam kompleksi, sonra da Avrupa'nın en eksiksiz Gürcü dönemi kent tasarımlarından birini oluşturan bal rengi kireçtaşı hilalleriyle bir kaplıca kenti doğurdu.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO hem Roma kalıntılarını hem de üzerlerinde yükselen Neoklasik kenti tanıdı; peyzajla bütünleşmiş on sekizinci yüzyıl kent planlamasının olağanüstü bir örneği.",
      },
      {
        question: "Kaynak ne kadar sıcak?",
        answer:
          "Yaklaşık 46 °C. Su, binlerce yıl önce düşmüş yağmurdan gelir; birkaç kilometre derine inip yerin ısısıyla ısınır ve günde kabaca bir milyon litre olarak geri döner.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Roma Büyük Hamamı'na girilemez, ama modern Thermae Bath Spa aynı suyu kullanır. Bath ayrıca 2021'de Avrupa'nın Büyük Kaplıca Kentleri kapsamında ikinci kez listeye alındı.",
      },
    ],
  },

  "gb-hadrians-wall": {
    name: "Hadrianus Duvarı",
    city: "Hexham",
    location: "Northumberland ve Cumbria, İngiltere",
    description:
      "122'den itibaren inşa edilen, kıyıdan kıyıya 117 kilometrelik taş bariyer; kaleleri, mil kaleleri ve gözetleme kuleleriyle Roma İmparatorluğu'nun en yoğun tahkim edilmiş sınırı ve sınır fikrinin günümüze ulaşan en açık ifadesi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Roma İmparatorluğu Sınırları adlı ülkeler ötesi alanın parçasıdır; Roma askerî mühendisliğinin ve sınır örgütlenmesinin olağanüstü bir örneği olarak tanınır.",
      },
      {
        question: "Vindolanda tabletleri nedir?",
        answer:
          "Duvar üzerindeki bir kalede suya doymuş toprakta korunmuş ince ahşap levhalar; Britanya'daki en eski el yazısını taşır — nöbet çizelgeleri, çorap ve bira istekleri ve bir subay eşinden diğerine doğum günü daveti.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "135 kilometrelik Ulusal Patika hattı izler; en iyi korunmuş orta kesim Housesteads yakınındaki sarp kayalıklar boyunca uzanır. Duvarın üstünde yürümek aşınmayı hızlandırdığı için önerilmiyor.",
      },
    ],
  },

  "gb-westminster": {
    name: "Westminster Sarayı ve Westminster Manastırı",
    city: "Londra",
    location: "Londra, İngiltere",
    description:
      "Birleşik Krallık Parlamentosu'nun Gotik Canlanma üslubundaki merkezi; yanında 1066'dan bu yana her İngiliz ve Britanya taç giyme törenine ev sahipliği yapmış bir manastır ve on birinci yüzyıldan kalma Westminster Salonu ile devasa çatı sistemi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO topluluğun olağanüstü mimarisini ve parlamenter demokrasinin ve monarşinin gelişimindeki merkezî yerini gerekçe gösterdi.",
      },
      {
        question: "Big Ben nedir?",
        answer:
          "Aslında kulenin değil, 13,7 tonluk çanın adıdır; kule 2012'de Elizabeth Kulesi olarak yeniden adlandırıldı. Çan kurulumdan kısa süre sonra çatladı ve o günden beri merkezden hafifçe kaymış bir noktadan vuruluyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Saray 1834'te yandı ve Barry ile Pugin tarafından yeniden inşa edildi. Ayakta kalan Westminster Salonu 1097'den beri duruyor ve 1393 tarihli meşe çatısı sütunsuz 20 metre açıklık geçiyor.",
      },
    ],
  },

  "gb-giants-causeway": {
    name: "Devlerin Geçidi ve Causeway Kıyısı",
    city: "Bushmills",
    location: "Antrim, Kuzey İrlanda",
    description:
      "Kuzey Atlantik'e doğru basamaklanan, çoğu altıgen kesitli yaklaşık 40.000 bazalt sütun; altmış milyon yıl kadar önce soğuyup büzülen bir lav akıntısının sonucu.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO burayı, on sekizinci ve on dokuzuncu yüzyıllarda bu tür kayaların sudan mı yoksa volkanik ısıdan mı oluştuğu tartışmasının merkezinde yer alan olağanüstü jeolojisi için listeye aldı.",
      },
      {
        question: "Sütunlar neden altıgen?",
        answer:
          "Kalın lav soğurken büzülüp çatlar ve altıgenler gerilimi en verimli biçimde giderir — kuruyan çamurdaki deseni üreten aynı fizik, çok farklı bir ölçekte.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Efsane, İskoçya'ya bir yol yapmayı dev Finn McCool'a atfeder; Staffa'daki Fingal Mağarası'nda bulunan eşleşen oluşum aynı akıntıdan gelir. Taşlar kaygandır ve dalgalar alt basamakları yıkayabilir.",
      },
    ],
  },

  // ---------------------------------------------------------------- Rusya
  "ru-kremlin": {
    name: "Kremlin ve Kızıl Meydan",
    city: "Moskova",
    location: "Moskova",
    description:
      "On üçüncü yüzyıldan bu yana Rus iktidarının merkezi olan, katedraller, saraylar ve kulelerden oluşan surlu bir iç kale; yanında Aziz Vasil'in renkli, burgulu kubbelerini sergilediği meydan.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Kremlin ile Kızıl Meydan'ı mimari nitelikleri ve Rus tarihinin başlıca siyasi ve tarihsel olaylarıyla ayrılmaz bağları için tanıdı.",
      },
      {
        question: "Aziz Vasil'i alışılmadık kılan nedir?",
        answer:
          "Tek bir temel üzerinde, her biri kendi kubbesine sahip dokuz şapeldir; bu da Bizans ya da Batı geleneğinde eşi olmayan, şenlik ateşini andıran bir siluet üretir. Renkler sonradan eklenmiştir; yapı başlangıçta beyaz ve altın rengiydi.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Kremlin, hiç çalınmadan çatlayan Çar Çanı'nı ve hiç ateşlenmeyen Çar Topu'nu barındırır. Cephanelik Odası'na giriş saatli oturumlarla ve ayrı biletle yapılır.",
      },
    ],
  },

  "ru-saint-petersburg": {
    name: "Sankt Peterburg Tarihî Merkezi",
    city: "Sankt Peterburg",
    location: "Sankt Peterburg",
    description:
      "1703'te Büyük Petro tarafından bataklık üzerine kurulan, kanallar ve rıhtımlar boyunca bilinçli bir Avrupa başkenti olarak planlanan kent; Kışlık Saray, Petropavlovsk Kalesi ve yüzlerce Barok ile Neoklasik anıt.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO tek bir planlı çabayla yaratılmış olağanüstü kentsel bütünlüğü ve Avrupa mimari fikirlerini Rusya'ya aktarmadaki rolünü gerekçe gösterdi.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Kent, kurutulmuş bataklık üzerinde büyük insani bedellerle inşa edildi ve iki yüzyıl boyunca imparatorluk başkenti oldu. İkinci Dünya Savaşı'nda Leningrad olarak 872 günlük kuşatmaya dayandı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Ermitaj, Kışlık Saray'ı kaplar ve yaklaşık üç milyon parça barındırır. Haziranda Beyaz Geceler gökyüzünü neredeyse hiç karartmaz ve Neva üzerindeki köprüler her gece programlı olarak açılır.",
      },
    ],
  },

  "ru-baikal": {
    name: "Baykal Gölü",
    city: "İrkutsk",
    location: "İrkutsk Oblastı ve Buryatya, Sibirya",
    description:
      "Yeryüzünün en eski ve en derin gölü; yaklaşık 25 milyon yaşında, 1.642 metre derinliğinde ve gezegenin donmamış tatlı suyunun kabaca beşte birini, ayrıca büyük ölçüde kendine özgü bir ekosistemi barındırıyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Baykal'ı tatlı su ekosistemlerinin en olağanüstü örneği olarak tanımladı; biyoçeşitliliği ve endemizm oranı bir okyanus adasıyla karşılaştırılabilir düzeyde.",
      },
      {
        question: "Orada ne yaşıyor?",
        answer:
          "1.700'den fazla tür; kabaca üçte ikisi başka hiçbir yerde bulunmuyor. Aralarında dünyanın yalnızca tatlı suda yaşayan tek foku nerpa da var; atalarının bu iç göle hangi yolla ulaştığı hâlâ tartışılıyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Göl ocak–nisan arasında bir metreyi aşan kalınlıkta donar ve buz, dibi görecek kadar berrak olur. Araçlar işaretli buz yollarını kullanır, Olkhon Adası'na hoverkraft seferleri yapılır.",
      },
    ],
  },

  "ru-kizhi": {
    name: "Kizhi Pogost",
    city: "Medvejyegorsk",
    location: "Kizhi Adası, Onega Gölü, Karelya",
    description:
      "Onega Gölü'ndeki bir adada iki ahşap kilise ve bir çan kulesi; büyüğü titrek kavak şingıllı yirmi iki kubbeyle taçlanmış ve 1714'te taşıyıcı sisteminde tek bir çivi kullanılmadan inşa edilmiş.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO burayı ahşap mimarinin olağanüstü bir başarısı ve Karelya marangozluğunun başyapıtı olarak tanıdı; malzemesi ve tekniğiyle tümüyle kendi peyzajına ait bir yapı.",
      },
      {
        question: "Çivisiz nasıl inşa edildi?",
        answer:
          "Birbirine geçen çentikli kütük birleşimleri iskeleti basınç altında tutar ve ahşabın mevsimlik hareketine çatlamadan izin verir — Rus kuzeyinin ormanlarında yüzyıllar boyunca geliştirilmiş bir yaklaşım.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Başkalaşım Kilisesi, çürümüş kütükleri değiştirmek için yapıyı bölümler hâlinde kaldıran onlarca yıllık bir restorasyonun ardından 2020'de yeniden açıldı. Adaya yazın Petrozavodsk'tan hidrofoille ulaşılıyor.",
      },
    ],
  },
};
