import type { LocalizedSite } from "@/lib/types";

/** ABD, Meksika, Peru ve Brezilya miraslarının Türkçe içeriği. */
export const trAmericas: Record<string, LocalizedSite> = {
  // ------------------------------------------------------------------ ABD
  "us-grand-canyon": {
    name: "Grand Canyon Millî Parkı",
    city: "Grand Canyon Village",
    location: "Coconino ve Mohave, Arizona",
    description:
      "Colorado Nehri'nin yatay kaya katmanlarını oyarak açtığı 446 kilometre uzunluğunda ve 1.800 metreye varan derinlikte bir boğaz; Dünya'nın neredeyse iki milyar yıllık tarihini kesitte gözler önüne seriyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu olağanüstü doğal güzelliği ve eşi olmayan jeolojik kaydı için listeye aldı; bu kayıt kanyonu tabakabilim biliminin kurucu alanlarından biri yaptı.",
      },
      {
        question: "Katmanlar neyi gösteriyor?",
        answer:
          "Kenardaki kaya yaklaşık 270 milyon yıllık; nehir seviyesindeki Vishnu Şisti ise 1,8 milyar yıla yakın. Aşağı inmek, jeolojik zamanda geriye yürümeye en yakın şeydir.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Güney Kenar yıl boyunca açıktır; Kuzey Kenar kışın kapanır. Kenardan nehre yürüyüşler sıklıkla hafife alınır — çıkış, inişin kabaca iki katı sürer.",
      },
    ],
  },

  "us-yellowstone": {
    name: "Yellowstone Millî Parkı",
    city: "Yellowstone",
    location: "Wyoming, Montana ve Idaho",
    description:
      "1872'de kurulan dünyanın ilk millî parkı; on binden fazla gayzer, kaplıca ve çamur havuzunu besleyen etkin bir süper yanardağın üstünde oturuyor — gezegendeki jeotermal oluşumların kabaca yarısı burada.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO olağanüstü jeotermal olaylarını, bozulmamış ılıman ekosistemini ve millî park kavramının tümünü yaratmadaki tarihsel rolünü gerekçe gösterdi.",
      },
      {
        question: "Grand Prismatic Kaynağı neden renkli?",
        answer:
          "Havuzu çevreleyen ısı seven mikrobiyal örtüler, her türü farklı bir sıcaklıkta yaşar. Turuncu, sarı ve yeşil bantlar, suyun sıcaklığına göre sıralanmış canlı topluluklardır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "1995'te yeniden yerleştirilen kurtlar wapiti davranışını, dolayısıyla bitki örtüsünü ve nehirleri değiştirdi — besin zinciri etkisinin en çok anılan örneklerinden biri. Termal zemin incedir ve yürüme yolundan çıkmak ölümlere yol açmıştır.",
      },
    ],
  },

  "us-statue-of-liberty": {
    name: "Özgürlük Heykeli",
    city: "New York",
    location: "Liberty Adası, New York Limanı, New York",
    description:
      "Fransa'nın 1886'da armağan ettiği 93 metrelik bakır figür; Bartholdi tasarladı, iç demir iskeletini Gustave Eiffel kurdu ve milyonlarca göçmeni karşılayan liman girişinde duruyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu insan ruhunun bir başyapıtı ve özgürlüğün, barışın ve insan haklarının güçlü, evrensel olarak anlaşılan bir simgesi olarak tanıdı.",
      },
      {
        question: "Rüzgâra nasıl dayanıyor?",
        answer:
          "Eiffel'in iskeleti, bakır kabuğun esnek bağlantı çubukları üzerinde bağımsız hareket etmesine izin verir; heykel direnmek yerine esner. Bakır yalnızca 2,4 mm kalınlığında — kabaca iki madenî para.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Taç erişimi aylar öncesinden rezervasyon ve 162 basamaklık dar bir sarmal merdiven gerektirir. Ayaklarının dibindeki kırık zincirler yerden neredeyse görünmez.",
      },
    ],
  },

  "us-yosemite": {
    name: "Yosemite Millî Parkı",
    city: "Yosemite Vadisi",
    location: "Sierra Nevada, Kaliforniya",
    description:
      "Buzullarca oyulmuş, granit kütlelerle çevrili bir vadi — El Capitan ve Half Dome; yüzlerce metreden düşen şelaleler ve yukarıdaki yamaçlarda dev sekoya koruları.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Yosemite'yi olağanüstü granit yer şekilleri ve buzul özellikleri, ayrıca 3.000 metrelik yükselti aralığına yayılan Sierra Nevada ekosistemlerinin çeşitliliği için listeye aldı.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Lincoln'ün imzaladığı 1864 tarihli Yosemite Bağışı, kamu yararına arazi ayrılmasının dünyadaki ilk örneğiydi — millî parkları mümkün kılan hukuki emsal.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "El Capitan'ın 900 metrelik yüzü dünya büyük duvar tırmanışının merkezidir. Şelaleler kar erimesiyle mayıs–haziranda doruğa çıkar ve yaz sonunda tamamen kuruyabilir.",
      },
    ],
  },

  "us-mesa-verde": {
    name: "Mesa Verde Millî Parkı",
    city: "Cortez",
    location: "Montezuma, Colorado",
    description:
      "Ata Puebloluların kabaca 1190–1300 arasında kumtaşı oyuklarına inşa ettiği yaklaşık altı yüz uçurum konutu; birkaç kuşak içinde terk edildiler.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO konutları Ata Pueblolu toplumunun olağanüstü bir arkeolojik kaydı olarak tanıdı; kuru iklim ve oyukların koruması sayesinde günümüze ulaştılar.",
      },
      {
        question: "Neden terk edildiler?",
        answer:
          "Ağaç halkaları on üçüncü yüzyıl sonunda şiddetli bir kuraklık kaydediyor; buna kaynak tükenmesi ve toplumsal çatışma eklenmiş olmalı. Torunları bugün Pueblo, Hopi ve Zuni halkları arasında yaşıyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Cliff Palace ve Balcony House'a yalnızca merdiven ve bir tünelden emekleyerek geçmeyi içeren korucu rehberliğindeki turlarla girilebilir. Wetherill Mesa daha sakindir ve mevsimlik açıktır.",
      },
    ],
  },

  "us-everglades": {
    name: "Everglades Millî Parkı",
    city: "Homestead",
    location: "Güney Florida",
    description:
      "Testere otları arasından mangrov haliçlerine doğru neredeyse fark edilmeden akan devasa bir tatlı su tabakası — Amerikan timsahı ile Amerikan krokodilinin aynı yaşam alanını paylaştığı tek yer.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Everglades'i olağanüstü biyoçeşitliliği ve Florida panteri ile Batı Hint denizayısı gibi nadir ve nesli tehlikedeki türlere yaşam alanı olması nedeniyle listeye aldı.",
      },
      {
        question: "Neden 'çimen nehri' deniyor?",
        answer:
          "Burası bir bataklık değil, yaklaşık 100 km genişliğinde ve çoğu zaman yalnızca santimetreler derinliğinde bir nehirdir; güneye dakikada yarım metre kadar ilerler — hareketsiz görünecek kadar yavaş.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Park, su yönlendirmesi ve besin kirliliği nedeniyle yıllarca Tehlike Altındaki Dünya Mirası Listesi'nde kaldı ve şimdiye dek girişilmiş en büyük ekosistem onarım çalışmalarından birinin odağı olmayı sürdürüyor.",
      },
    ],
  },

  // -------------------------------------------------------------- Meksika
  "mx-chichen-itza": {
    name: "Chichén Itzá Kolomb Öncesi Kenti",
    city: "Tinúm",
    location: "Yucatán",
    description:
      "Taştan bir takvim olarak inşa edilmiş basamaklı piramit El Castillo'nun egemen olduğu Maya-Toltek başkenti; yanında Mezoamerika'nın en büyük top sahası ve adaklar için kullanılan kutsal bir cenote.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu, mimarisi ve heykeli iki geleneği ikisinden de farklı bir şeye dönüştüren Maya-Toltek uygarlığının olağanüstü bir kaydı olarak gösterdi.",
      },
      {
        question: "Ekinokslarda ne oluyor?",
        answer:
          "Öğleden sonranın geç ışığı kuzey korkuluğuna basamaklı bir gölge düşürür ve dibindeki oyma başa doğru inen bir yılan oluşturur. Piramidin toplam basamak sayısı da 365'tir.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "El Castillo'ya tırmanmak 2006'dan beri yasak. Merdivenin önünde el çırpmak, quetzal kuşunun ötüşüne çarpıcı biçimde benzeyen cıvıltılı bir yankı döndürüyor.",
      },
    ],
  },

  "mx-teotihuacan": {
    name: "Teotihuacán Kolomb Öncesi Kenti",
    city: "San Juan Teotihuacán",
    location: "Meksika Eyaleti",
    description:
      "500 dolaylarında doruğundayken belki 125.000 kişilik, titizlikle planlanmış bir kent; Güneş ve Ay Piramitleri arasındaki Ölüler Yolu boyunca düzenlenmişti ve Aztekler onu ayakta görmeden çok önce terk edildi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu Mezoamerika'nın en güçlü kültür merkezlerinden biri ve kent planının ölçeği ile titizliği bakımından olağanüstü bir alan olarak tanıdı.",
      },
      {
        question: "Kim inşa etti?",
        answer:
          "Bilinmiyor. İnşa edenler okunabilir bir yazı bırakmadı ve kentin kendi adı kayıp — Teotihuacán, Azteklerin yüzyıllar sonra verdiği ve kabaca 'tanrıların yaratıldığı yer' anlamına gelen addır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "2003'te Tüylü Yılan Tapınağı'nın altında bulunan bir tünelde binlerce adak ve sıvı cıva izleri çıktı. Piramitlere tırmanmak koruma amacıyla kısıtlandı.",
      },
    ],
  },

  "mx-mexico-city": {
    name: "Mexico City Tarihî Merkezi ve Xochimilco",
    city: "Mexico City",
    location: "Mexico City",
    description:
      "Doğrudan Tenochtitlan'ın kalıntıları üzerine kurulmuş sömürge başkenti; Aztek kutsal alanının üstüne yükseltilmiş bir katedral ve güneyde Xochimilco'nun günümüze ulaşan kanalları ile yüzen bahçeleri.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO İspanyol sömürge kentinin Aztek başkentinin üzerine bindirilmesini ve onu besleyen göl tarımının son izi olarak Xochimilco'yu gerekçe gösterdi.",
      },
      {
        question: "Kent neden batıyor?",
        answer:
          "Kurutulmuş göl tabanı üzerinde duruyor ve yer altı suyu çekimi altındaki kili sıkıştırıyor. Merkezin bazı bölümleri bir yüzyılda dokuz metreden fazla alçaldı; sömürge yapıları gözle görülür biçimde eğrildi.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Templo Mayor 1978'de katedralin yanında kazı yapan elektrik işçileri tarafından bulundu. Xochimilco'nun chinampaları hâlâ İspanyol öncesi yöntemlerle işlenen yapay adalardır.",
      },
    ],
  },

  "mx-palenque": {
    name: "Palenque Kolomb Öncesi Kenti ve Millî Parkı",
    city: "Palenque",
    location: "Chiapas",
    description:
      "Chiapas yağmur ormanının kıyısında bir Maya kenti; kireçtaşı kabartmasının inceliğiyle ve Yazıtlar Tapınağı'nın altında bozulmamış hâlde bulunan Büyük Pakal'ın mezarıyla ünlü.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Palenque'yi, heykel ve yazıt programı daha geniş Maya dünyasını derinden etkilemiş bir Maya sanatı ve mimarisi başyapıtı olarak tanıdı.",
      },
      {
        question: "Pakal'ın mezarı nedir?",
        answer:
          "1952'de gizli bir iç merdivenin dibinde bulunan, beş tonluk oymalı bir lahit kapağı barındıran mühürlü bir oda. Kralı dünya ağacında gösteren imgesi Maya arkeolojisinin en çok çalışılan nesnelerinden biri.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Kentin yalnızca küçük bir bölümü temizlendi; binden fazla yapı hâlâ orman altında. Uluyan maymunlar genellikle meydandan görülmeden çok önce duyuluyor.",
      },
    ],
  },

  "mx-oaxaca": {
    name: "Oaxaca Tarihî Merkezi ve Monte Albán",
    city: "Oaxaca de Juárez",
    location: "Oaxaca",
    description:
      "MÖ 500 dolaylarından itibaren yapay olarak düzlenmiş bir dağ tepesine kurulan Zapotek başkenti; aşağıda ise sıkı bir ızgara üzerine oturan, yeşil taş kiliseleriyle sömürge kenti.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Ortak listeleme, 1.500 yıllık Zapotek ve Miştek uygarlığını, on altıncı yüzyıl İspanyol sömürge kent planlamasının iyi korunmuş bir örneğiyle birlikte tanıyor.",
      },
      {
        question: "Monte Albán nasıl inşa edildi?",
        answer:
          "Zapotekler ana meydanı açmak için bütün bir sırtı elle düzlediler; yük hayvanı ve metal alet olmadan yürütülen bu tesviye kuşaklar sürdü.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Uzun süre dansçı sanılan Danzantes kabartmaları bugün genellikle esirler olarak yorumlanıyor. 7 No'lu Mezar'dan çıkan altın ve turkuazdan Miştek hazinesi Oaxaca müzesinde sergileniyor.",
      },
    ],
  },

  "mx-sian-kaan": {
    name: "Sian Ka'an",
    city: "Tulum",
    location: "Quintana Roo",
    description:
      "Karayip kıyısında tropikal orman, mangrov, bataklık ve set resifinden oluşan bir biyosfer rezervi; tatlı su kireçtaşı kanallardan geçerek denize ulaşıyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu tek bir alan içindeki olağanüstü yaşam alanı çeşitliliği ve Mezoamerikan Set Resifi'nin bir bölümü dahil koruduğu zengin bitki ve hayvan varlığı için listeye aldı.",
      },
      {
        question: "Adı ne anlama geliyor?",
        answer:
          "Yucatek Maya dilinde 'göğün başlangıcı' ya da 'gökten armağan'. Sulak alanları kesen antik kanallar hâlâ seyredilebilir durumda ve büyük olasılıkla ticaret yollarıydı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Rezerv üç yüzü aşkın kuş türü ile hem deniz ineği hem jaguar barındırıyor. Erişim büyük ölçüde yerel rehberler eşliğinde tekneyle sağlanıyor ve altyapı bilinçli olarak asgari düzeyde.",
      },
    ],
  },

  // ----------------------------------------------------------------- Peru
  "pe-machu-picchu": {
    name: "Machu Picchu Tarihî Kutsal Alanı",
    city: "Aguas Calientes",
    location: "Urubamba, Cusco",
    description:
      "Urubamba'nın üstündeki bir sırtta 2.430 metrede bir İnka mülkü; 1450 dolaylarında teraslar, tapınaklar ve geçmeli taş işçiliğiyle inşa edildi, imparatorluk yıkılınca terk edildi ve İspanyollar tarafından hiç bulunmadı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Karma bir alandır; hem mimarisi ile arazi kullanımının mutlak başyapıtı hem de çevresindeki bulut ormanı kutsal alanının biyoçeşitliliği için tanınmıştır.",
      },
      {
        question: "Nasıl inşa edildi?",
        answer:
          "Kesme taş bloklar harçsız, aralarına bıçak sokulamayacak hassasiyette birbirine oturacak biçimde yontuldu. Boşluklar, depremlerde taşların çatlamak yerine kayıp yeniden yerleşmesini sağlıyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Giriş, günlük kotalı zamanlı devrelerle yapılır; Huayna Picchu aylar öncesinden alınan ayrı bir izin gerektirir. Yapının yaklaşık yüzde 60'ı görünmeyen drenaj ve temel işidir.",
      },
    ],
  },

  "pe-cusco": {
    name: "Cusco Kenti",
    city: "Cusco",
    location: "Cusco",
    description:
      "İnka başkenti; kendi temelleri üzerinde İspanyol sömürge kenti olarak yeniden kuruldu — kiliseler ve konaklar, o günden bu yana her depremi atlatmış İnka duvarlarının doğrudan üstüne oturuyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Cusco'yu İnka ve İspanyol sömürge kentleşmesinin kaynaşmasının olağanüstü bir örneği olarak tanıdı; iki katman aynı sokaklarda görünür durumda.",
      },
      {
        question: "On iki köşeli taş nedir?",
        answer:
          "Bir saray duvarında, komşularına harçsız kenetlenmek için on iki köşeyle yontulmuş tek bir blok. Üstündeki sömürge yapıları defalarca çöktü; İnka duvarı yerinden oynamadı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "3.400 metrede yükseklik hastalığı yaygındır ve çoğu ziyaretçinin alışması bir iki gün alır. Kentin üstündeki Sacsayhuamán'da yüz tonu aşan bloklar var.",
      },
    ],
  },

  "pe-nasca": {
    name: "Nazca ve Palpa Çizgileri ve Yer Çizimleri",
    city: "Nazca",
    location: "Nazca, Ica",
    description:
      "Kabaca MÖ 500 ile MS 500 arasında çöl zeminine kazınmış yüzlerce figür ve binlerce düz çizgi; bazıları yüzlerce metre genişlikte ve yalnızca havadan okunabiliyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onları tarih öncesi arazi sanatının olağanüstü ve eşi görülmemiş bir başarısı olarak gösterdi; ölçek, sayı ve üretimin sürekliliği bakımından istisnai.",
      },
      {
        question: "Nasıl günümüze ulaştılar?",
        answer:
          "Plato dünyanın en kurak yerlerinden biri; neredeyse hiç rüzgâr ve yağmur yok. Koyu renkli oksitlenmiş taşları kaldırmak altındaki soluk zemini açığa çıkardı — iki bin yıldır keskinliğini koruyan bir iz.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Amaçları hâlâ tartışmalı; öne çıkan görüşler su ritüeli ve astronomik takvim çevresinde. Drone ve makine öğrenmesiyle yeni figürler bulunmayı sürdürüyor. Görmenin olağan yolu hafif uçak turları.",
      },
    ],
  },

  "pe-chan-chan": {
    name: "Chan Chan Arkeolojik Alanı",
    city: "Trujillo",
    location: "La Libertad",
    description:
      "Dünyanın en büyük kerpiç kenti; 900 dolaylarından itibaren Chimú'nun başkenti oldu ve balık, deniz kuşu ve dalga frizleriyle bezeli duvarlı avlulardan oluşan yirmi kilometrekarelik bir alanı kaplıyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu toprakla kent planlamasının mutlak bir başyapıtı ve 1470 dolaylarında İnkalar tarafından yutulan Chimú krallığının günümüze ulaşan en eksiksiz kaydı olarak tanıdı.",
      },
      {
        question: "Neden tehlike altında?",
        answer:
          "Pişmemiş toprak yağmurda çözülür ve El Niño olayları tam da bunu getirir. Chan Chan listelendiği anda Tehlike Altındaki Dünya Mirası Listesi'ne alındı ve o günden beri orada.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Her hükümdar öncekini devralmak yerine yeni bir surlu iç kale inşa etti; kentte on tane bulunmasının nedeni bu. En kırılgan frizleri artık koruyucu çatılar barındırıyor.",
      },
    ],
  },

  "pe-huascaran": {
    name: "Huascarán Millî Parkı",
    city: "Huaraz",
    location: "Ancash",
    description:
      "Yeryüzünün en yüksek tropikal sıradağı Cordillera Blanca; 6.000 metreyi aşan onlarca zirve, turkuaz buzul gölleri ve bir kez çiçek açıp ölen dev Puya raimondii.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu görkemli dağ manzarası ve derli toplu bir buzul sıradağı içinde gözlüklü ayıları, And kondorlarını ve vikunyaları barındıran yaşam alanları için listeye aldı.",
      },
      {
        question: "Puya raimondii nedir?",
        answer:
          "Yüz yıla kadar büyüyen, on metreyi aşan ve binlerce çiçek taşıyan bir çiçek sapı veren, sonra ölen bir bromelya. Toplulukları yalnızca And'ların bu bölümünde yetişir.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Buradaki buzullar hızla çekiliyor ve aşağıdaki vadilerin su kaynağını değiştiriyor. Santa Cruz treki ve Laguna 69 en popüler rotalar; ikisi de ciddi rakımda.",
      },
    ],
  },

  // ------------------------------------------------------------- Brezilya
  "br-ouro-preto": {
    name: "Ouro Preto Tarihî Kenti",
    city: "Ouro Preto",
    location: "Minas Gerais",
    description:
      "On sekizinci yüzyıl altınıyla kurulmuş dik bir sömürge kasabası; Barok kiliselerinin heykeli ve mimarisi büyük ölçüde, elleri giderek işlevini yitiren Aleijadinho tarafından biçimlendirildi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Ouro Preto'yu Brezilya Barok'unun olağanüstü bir örneği ve sömürge ekonomisinin yönünü değiştiren altına hücumun tanığı olarak tanıdı.",
      },
      {
        question: "Aleijadinho kimdi?",
        answer:
          "Antônio Francisco Lisboa; lakabı 'küçük sakat' anlamına gelir. İlerleyici bir hastalık parmaklarını kullanamaz hâle getirdi ve aletleri bileklerine bağlayarak çalıştığı anlatılır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Kasaba, önderi 1792'de idam edilen erken bir bağımsızlık girişimi olan Inconfidência Mineira'nın merkeziydi. Sokaklar arnavut kaldırımı ve son derece dik.",
      },
    ],
  },

  "br-brasilia": {
    name: "Brasília",
    city: "Brasília",
    location: "Federal Bölge",
    description:
      "Boş savanadan kırk bir ayda kurulmuş bir başkent; Lúcio Costa'nın uçak ya da yay planı üzerine yerleştirdi ve anıtsal eksen boyunca Oscar Niemeyer'in eğrisel beton yapıları dizildi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Tamamlanmasından yalnızca 27 yıl sonra, 1987'de listelendi; modern kentleşmenin bir dönüm noktası ve modernist planlama ilkelerinin dünyadaki en eksiksiz uygulaması olarak tanındı.",
      },
      {
        question: "Planı olağanüstü kılan nedir?",
        answer:
          "Superquadra denen konut adaları, sınıf farklarının mekânda ifade edilmemesi için tekdüze konut blokları, okullar ve dükkânlarla tasarlandı — kentin büyümesinin sürdüremediği bir niyet.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Katedrale karanlık bir tünelden girilir ve cam ile betondan bir taca açılır; karanlıktan aydınlığa bilinçli bir geçiş. Kent otomobil için kurulmuştur ve yürümek zordur.",
      },
    ],
  },

  "br-iguacu": {
    name: "Iguaçu Millî Parkı",
    city: "Foz do Iguaçu",
    location: "Paraná",
    description:
      "Brezilya–Arjantin sınırındaki Iguaçu Nehri'nin neredeyse üç kilometrelik kesitine yayılmış yaklaşık 275 şelale; çevresinde günümüze ulaşan en büyük Atlantik yağmur ormanı parçalarından biri.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO parkı şelalelerin görkemli güzelliği ve jaguarları, dev karıncayiyenleri ile harpi kartallarını barındıran subtropikal yağmur ormanı için listeye aldı.",
      },
      {
        question: "Şeytan Boğazı nedir?",
        answer:
          "Nehrin akışının kabaca yarısını alan, 80 metre yüksekliğinde U biçimli bir uçurum. Sıçrayan su, düşüş görüş alanına girmeden çok önce hissedilecek kadar yükseliyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Brezilya tarafı panoramik görüşü, Arjantin tarafı şelalelerin arasındaki yürüme yollarını sunar; ikisini birden görmek uluslararası sınır geçmek demektir. Büyük esmer sağanlar su perdesinin ardında yuvalanır.",
      },
    ],
  },

  "br-salvador": {
    name: "Salvador de Bahia Tarihî Merkezi",
    city: "Salvador",
    location: "Bahia",
    description:
      "Brezilya'nın ilk sömürge başkenti; pastel Rönesans ve Barok evlerden oluşan Pelourinho mahallesi yukarı kentte durur ve burası Afro-Brezilya dininin, müziğinin ve mutfağının merkezi olmayı sürdürür.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Salvador'u kıyı bir alana uyarlanmış Rönesans sömürge kent planlamasının olağanüstü bir örneği ve Avrupa, Afrika ile Amerika yerli kültürlerinin başlıca buluşma noktası olarak gösterdi.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Atlantik köle ticaretinin başlıca limanlarından biriydi. Ortaya çıkan kültür — candomblé, capoeira, Bahia ritimleri — doğrudan bu tarihten doğdu.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "1873'te açılan Lacerda Asansörü yukarı ve aşağı kenti yaklaşık otuz saniyede birbirine bağlar. São Francisco kilisesinin içi olağanüstü miktarda altın varakla kaplı.",
      },
    ],
  },
};
