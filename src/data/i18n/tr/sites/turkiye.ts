import type { LocalizedSite } from "@/lib/types";

/**
 * Türkiye'nin 21 mirasının Türkçe içeriği. Miras adları, UNESCO Türkiye
 * Millî Komisyonu'nun kullandığı resmî adlandırmayı izler.
 */
export const trTurkiye: Record<string, LocalizedSite> = {
  "tr-istanbul": {
    name: "İstanbul'un Tarihi Alanları",
    city: "İstanbul",
    location: "Fatih, İstanbul, Marmara Bölgesi",
    description:
      "Bu yarımada on altı yüzyıl boyunca iki dünya imparatorluğunun başkenti oldu ve katmanların hiçbiri silinmedi. Ayasofya'nın kubbesi, Süleymaniye'nin Osmanlı silueti, Theodosius surları ve Hipodrom birbirine birkaç kilometre uzaklıkta durur — üstelik iki kıtaya birden kurulmuş tek şehirde.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "İstanbul dört ayrı ölçüte göre listeye girdi; bu ender rastlanan bir durumdur. UNESCO kenti insan yaratıcılığının başyapıtı, Avrupa ile Asya'nın buluşma noktası ve Bizans ile Osmanlı mimarisinin doruğa ulaştığı yer olarak tanımladı — hem de bir harabe değil, yaşayan bir şehir olarak.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Byzantion olarak kurulan kent, 330'da Constantinus tarafından Roma İmparatorluğu'nun başkenti olarak yeniden kuruldu ve 1453'te II. Mehmed tarafından alındı. Doğu Akdeniz'i neredeyse başka hiçbir şehrin başaramadığı kadar uzun süre kesintisiz yönetti. 1453'teki düşüşü, Orta Çağ'ın bitişi için kullanılan alışılmış tarihlerden biridir.",
      },
      {
        question: "Mimarisini olağanüstü kılan nedir?",
        answer:
          "537'de tamamlanan Ayasofya'nın 31 metrelik kubbesi yaklaşık bin yıl boyunca dünyanın en büyüğü olarak kaldı ve pandantif kullanarak dairesel bir kubbeyi kare bir tabana oturtma sorununu çözdü. Bin yıl sonra Mimar Sinan bütün kariyerini o kubbeye cevap vermeye adadı; Süleymaniye ve Şehzade camileri onun yanıtlarıdır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Ayasofya, Sultanahmet Camii, Topkapı Sarayı, Yerebatan Sarnıcı ve Kapalıçarşı gibi ana yapıların hepsi Sultanahmet semtinde yürüme mesafesindedir. Camiler beş vakit namaz sırasında ziyarete kapanır; omuzları örten sade giyim gerekir.",
      },
    ],
  },

  "tr-goreme": {
    name: "Göreme Millî Parkı ve Kapadokya",
    city: "Nevşehir",
    location: "Nevşehir, İç Anadolu Bölgesi",
    description:
      "Eski volkanik patlamaların külü sertleşerek yumuşak tüfe dönüştü; rüzgâr ve su da onu peribacaları denen koni ve sivri uçlardan oluşan vadilere oydu. Bizanslı keşişler kayayı kiliselere dönüştürüp duvarlarını boyadı, halklar ise sekiz kata inen yeraltı şehirlerine sığındı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Kapadokya, hem doğal hem kültürel değeriyle tanınan görece az sayıdaki Karma alandan biridir. UNESCO, ikonoklazma sonrası Bizans fresklerini taşıyan kayaya oyulmuş tapınakları ve yeryüzünde bu yoğunlukta başka hiçbir yerde bulunmayan yer şeklini birlikte gerekçe gösterdi.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Bölge 4. yüzyıldan itibaren erken Hristiyan toplulukları için sığınak oldu. Derinkuyu ve Kaymaklı gibi yeraltı şehirleri; havalandırma bacaları, kuyuları, ahırları ve içeriden kapanan yuvarlak taş kapılarıyla binlerce kişiyi barındırabiliyordu.",
      },
      {
        question: "Kaya kiliseleri nasıl yapıldı?",
        answer:
          "Keşişler doğrudan tüfün içine oydular; kubbeler, sütunlar ve beşik tonozlar açtılar. Bunlar yığma mimariyi taklit eder ama yapısal olarak hiç gerekli değildir — saf mimari alıntıdır. Karanlık Kilise'nin renkleri alışılmadık biçimde canlı kaldı, çünkü tam da freskler çok az ışık alıyordu.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Sıcak hava balonları şafak civarında kalkar ve havaya bağlıdır; yedek bir sabah ayırmakta fayda var. Göreme Açık Hava Müzesi en yoğun boyalı kilise kümesini barındırır; pigmentleri korumak için içeride fotoğraf genellikle kısıtlıdır.",
      },
    ],
  },

  "tr-divrigi": {
    name: "Divriği Ulu Camii ve Darüşşifası",
    city: "Sivas",
    location: "Divriği, Sivas, İç Anadolu Bölgesi",
    description:
      "1228–29'da ıssız bir Anadolu vadisinde inşa edilen bu cami ve darüşşifa yapısı, öncesi de ardılı da belli olmayan derinlikte ve tuhaflıkta bir taş işçiliği taşır. Taçkapıları üç boyutlu bitkisel bezeme, geometri ve üsluplaşmış figürlerle çiçek açar; ölçülü Selçuklu geleneğinden keskin biçimde ayrılır.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO yapıyı İslam mimarisinin eşsiz bir başyapıtı olarak tanıdı ve kabartma tekniğindeki ustalıkla buluşçuluğu özellikle vurguladı — İslam dünyasının başka hiçbir yerinde eşi olmayan bir bezeme yoğunluğu.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Yapıyı Mengücekli hükümdar Ahmet Şah ile eşi Turan Melek yaptırdı; darüşşifa da onun vakfıydı. Bir camiyi ücretsiz bir hastaneyle eşleştirmek, şifa ile ibadetin aynı çatı altında olduğuna dair ortaçağ Anadolu düşüncesini yansıtır.",
      },
      {
        question: "Mimarisini olağanüstü kılan nedir?",
        answer:
          "Dört taçkapının her biri, sanki rakip atölyeler yarışmış gibi farklı üslupta işlenmiştir. İç içe geçen bitkisel biçimler duvardan öyle çok taşar ki derin gölgeler düşürür; belirli saatlerde kuzey taçkapının namaz kılan bir insan silüeti oluşturduğu söylenir.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Divriği, Sivas'tan yaklaşık 170 km uzaklıkta dağ yollarının ardındadır; tam günlük bir gezidir ve çoğu zaman manzaralı doğu demiryolu hattıyla birleştirilir. Uzun süren restorasyon çalışmaları zaman zaman yapının bölümlerini koruyucu iskele altına almıştır.",
      },
    ],
  },

  "tr-hattusha": {
    name: "Hattuşa: Hitit Başkenti",
    city: "Çorum",
    location: "Boğazkale, Çorum, İç Anadolu Bölgesi",
    description:
      "MÖ ikinci binyılda Hitit İmparatorluğu'nun başkenti olan Hattuşa, kapıları oymalı aslanlar ve sfenkslerle korunan altı kilometrelik surlarla çevriliydi. Çivi yazılı kraliyet arşivi, kaybolmuş bir süper gücü bütünüyle geri kazandırdı — Mısır'la denk savaşıp sonra üç bin yıl boyunca hafızadan silinmiş bir devlet.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO kentin Tunç Çağı kent planlamasını olağanüstü biçimde koruduğunu, anıtsal kapılarını ve kaya tapınağını, ayrıca Hitit devletinin Anadolu ile kuzey Suriye üzerinde kurduğu belirleyici etkiyi gerekçe gösterdi.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Buradaki arşiv, MÖ 1259 dolaylarında II. Ramses ile imzalanan Kadeş Antlaşması'nı ortaya çıkardı — metni her iki taraftan da eksiksiz günümüze ulaşan bilinen en eski uluslararası barış antlaşması. Bir kopyası New York'taki Birleşmiş Milletler merkezinde asılıdır.",
      },
      {
        question: "Bugün ne görülebilir?",
        answer:
          "Aslanlı Kapı, Sfenksli Kapı ve gerçek kemer yerine bindirme tekniğiyle örülmüş 70 metrelik Yerkapı tüneli. Yakındaki Yazılıkaya'da doğal bir kaya odası, kabartma hâlinde yaklaşık altmış tanrıdan oluşan bir alay barındırır — bir bakıma taşa işlenmiş devlet panteonu.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Alan geniş bir yamaca yayılır ve tur birkaç kilometreyi bulur; çoğu ziyaretçi ana kapılar arasında araçla gezer. Ankara'dan yaklaşık üç saat uzaklıktadır ve açık plato ilkbahar ortalarına dek soğuk ve rüzgârlıdır.",
      },
    ],
  },

  "tr-nemrut": {
    name: "Nemrut Dağı",
    city: "Adıyaman",
    location: "Kâhta, Adıyaman, Güneydoğu Anadolu Bölgesi",
    description:
      "2.134 metrede, MÖ birinci yüzyılda bir kral kendisine kırma taştan konik bir tümülüsle taçlanan bir mezar yaptırdı; çevresinde dev oturmuş tanrı heykellerinin dizildiği teraslar var. Depremler başları devirdi; şimdi yerde duruyor ve dışarı bakıyorlar — Fırat üzerinde gündoğumunu izleyen iki metrelik kireçtaşı yüzler.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO burayı Helenistik dönemin en iddialı yapılarından biri, Yunan, Pers ve Anadolu geleneklerini tek bir bağdaştırmacı dinî programda birleştiren olağanüstü bir sanatsal başarı olarak tanımladı.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Kommagene kralı I. Antiokhos, Roma ile Part arasındaki küçük bir tampon krallığı yönetiyordu ve bu kutsal alanı hem Yunan hem Pers hanedan soyundan geldiğini ilan etmek için kullandı. Heykeller tanrıları bilinçle birleştirir — Zeus ile Oromasdes, Apollon ile Mithras — siyasal hayatta kalmanın ilahiyatı gibi.",
      },
      {
        question: "Mezar hiç bulundu mu?",
        answer:
          "Hayır. Mezar odasının 50 metrelik tümülüsün altında olduğu düşünülüyor, ama gevşek çakıl açılan her kuyuya doluyor ve radar taramaları dahil bugüne kadarki her girişim, tümülüsü tehlikeye atmadan oda bulmayı başaramadı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Çoğu ziyaretçi, alçak ışığın devrilmiş başları belirginleştirdiği gündoğumu ya da günbatımı için tırmanır. Zirve kabaca kasımdan nisana kadar karla kaplı ve genellikle ulaşılmazdır; yaz aylarında bile şafak sıcaklığı donma noktasına yaklaşabilir.",
      },
    ],
  },

  "tr-pamukkale": {
    name: "Hierapolis-Pamukkale",
    city: "Denizli",
    location: "Pamukkale, Denizli, Ege Bölgesi",
    description:
      "Kalsiyum yüklü sıcak su kaynakları binlerce yıldır bu yamaçtan aşağı akarak ılık turkuaz havuzlar tutan beyaz travertenler biriktirdi. Yukarıdaki platoda ise kaynakların çevresinde büyüyen Greko-Romen kaplıca kenti Hierapolis yer alır: bir tiyatro, sütunlu bir cadde ve Anadolu'nun en büyük antik nekropollerinden biri.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Alan Karma miras olarak listelenmiştir: olağanüstü doğal güzellikte bir jeolojik oluşum ile tam da onun yüzünden kurulmuş bir Roma kaplıca kentinin istisnai kalıntıları bir arada.",
      },
      {
        question: "Travertenler nasıl oluşuyor?",
        answer:
          "Su, yaklaşık 35 °C'de ve kalsiyum bikarbonatla doymuş olarak yüzeye çıkar. Karbondioksit havaya kaçtıkça kalsiyum karbonat çökelir ve traverten olarak sertleşir — önce yumuşak bir jel, sonra taş. Pamukkale adı buradan gelir.",
      },
      {
        question: "Plutonium nedir?",
        answer:
          "Apollon tapınağının yanındaki bir mağara, ağzına götürülen hayvanları öldürecek yoğunlukta karbondioksit salar; Strabon gibi antik yazarlar burayı yeraltı dünyasının kapısı olarak anlatır. Rahipler bundan sağ çıkıyor görünürdü — büyük olasılıkla havadan ağır gaz katmanının üstünde durarak.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Travertenlerin üstünde yürümeye yalnızca belirlenmiş güzergâhta ve yalınayak izin verilir; amaç çökeltileri korumaktır. Bir depremden sonra devrilmiş Roma sütunlarıyla dolu Kleopatra Havuzu, yüzmek için ayrı ücrete tabidir.",
      },
    ],
  },

  "tr-xanthos": {
    name: "Ksantos-Letoon",
    city: "Antalya",
    location: "Kaş ve Seydikemer, Antalya–Muğla, Likya",
    description:
      "Ksantos antik Likya'nın başkenti, Letoon ise kutsal alanıydı; üç kilometre arayla tek bir dinî ve siyasi merkez olarak işlediler. İkisi birlikte Likya diline ve başka hiçbir yerde görülmeyen bir mezar mimarisine — sütun mezarlar ve ev biçimli lahitler — dair günümüze ulaşan en zengin kaydı korur.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO ikiliyi Likya uygarlığının günümüze ulaşan en önemli merkezi olarak tanıdı; kendine özgü kaya ve sütun mezarları antik Akdeniz'de mezar mimarisini doğrudan etkilemiştir.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Herodotos, Ksantos halkının iki kez teslim olmak yerine toplu intiharı seçtiğini yazar: önce MÖ 540 dolaylarında Pers komutan Harpagos'a, sonra MÖ 42'de Brutus'a karşı. Kent her iki seferinde de yeniden kuruldu.",
      },
      {
        question: "Dil neden önemli?",
        answer:
          "Tek bir stel üzerinde Likçe, Yunanca ve Aramice yazılmış Letoon üç dilli yazıtı, bilim insanlarının Likçeyi çözmesini sağlayan anahtar oldu — Hititçeyle akraba, Hint-Avrupa kökenli ve bunun dışında neredeyse tamamen kaybolmuş bir dil.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Nereidler Anıtı ve Harpyalı Mezar'ın kabartmaları dahil en güzel eserlerin birçoğu 1840'larda British Museum'a götürüldü; yerlerinde kopyaları duruyor. Letoon'un alt kutsal alanı çoğu zaman yeraltı suyuyla kısmen su altında kalır.",
      },
    ],
  },

  "tr-safranbolu": {
    name: "Safranbolu Şehri",
    city: "Karabük",
    location: "Safranbolu, Karabük, Batı Karadeniz Bölgesi",
    description:
      "Doğu–batı ana ticaret yolu üzerinde bir kervan durağı olan Safranbolu, özgün sokak dokusuyla birlikte yaklaşık iki bin ahşap karkas Osmanlı evini korur. Badanalı üst katlar dar sokakların üzerine çıkma yapar; safran, deri ve bakıra dayalı ekonomisi hâlâ çarşı mahallesinin düzeninde okunabilir.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Safranbolu, geleneksel bir Osmanlı kentinin olağanüstü bir örneği olarak listeye girdi; tek tek anıtlar olarak değil, bütünlüklü bir kentsel doku olarak korunmuş ve kervan ticaretinin biçimlendirdiği bir yerleşim.",
      },
      {
        question: "Evleri farklı kılan nedir?",
        answer:
          "Tipik konak, hayvanlar ve depolama için taş bir zemin kata, üstünde kerpiç dolgulu ahşap karkas katlara sahiptir. Odalar merkezî bir sofanın çevresinde dizilir; kafesli cumbalar kadınların görünmeden sokağı izlemesini sağlardı.",
      },
      {
        question: "Şehrin adı neden Safranbolu?",
        answer:
          "Çevre köylerde yüzyıllardır safran yetiştirilir ve kente adını bu vermiştir. Çiğdem çiçeklerinden şafak vakti elle toplandığı için safran, ağırlık başına dünyanın en pahalı tarım ürünlerinden biri olmayı sürdürür.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Konakların çoğu artık butik otel olarak işletiliyor, dolayısıyla koruma alanının içinde konaklamak kolay. Eski şehir ikiye ayrılır: vadideki çarşı çekirdeği Çarşı ve yamaçlardaki daha ferah yazlık mahalle Bağlar.",
      },
    ],
  },

  "tr-troy": {
    name: "Truva Antik Kenti",
    city: "Çanakkale",
    location: "Tevfikiye, Çanakkale, Marmara Bölgesi",
    description:
      "Tek bir höyük üzerinde, Erken Tunç Çağı'ndan Roma dönemi Ilion'una kabaca dört bin yıla yayılan dokuz kent üst üste durur. Heinrich Schliemann'ın 1870'te başlayan kazıları İlyada'nın geçtiği yerin gerçek olduğunu kanıtladı — ve bunu yaparken aradığı katmanların tam ortasından yıkıcı bir hendek açtı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO hem 4.000 yıllık katmanlı bir yerleşim olarak arkeolojik önemini hem de eşsiz kültürel ağırlığını gerekçe gösterdi; Homeros'un destanları aracılığıyla Avrupa edebiyatını ve sanatını bu ölçüde etkilemiş çok az alan vardır.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Truva, Ege'yi Karadeniz'e bağlayan Çanakkale Boğazı'nın girişini denetliyordu. Kentin defalarca uğruna savaşılmasının en olası nedeni bir kraliçenin kaçırılması değil, bu konumdur.",
      },
      {
        question: "Hangi katman Homeros'un Truva'sı?",
        answer:
          "Arkeologların çoğu, MÖ 1300–1180 arasında yıkılan Truva VI veya VIIa'yı en güçlü aday sayar. Schliemann fazla derine indi ve bin yıl daha eski olan Truva II'yi Homeros'un kenti sandı; 'Priamos Hazinesi'ni yanlış katmandan çıkardı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Kalıntılar bağlamla anlam kazanır; katmanlar ilk bakışta belirsizdir ve girişteki tahta at modern bir eklentidir. 2018'de açılan Troya Müzesi buluntuları barındırır ve höyüğü gezmeden önce katmanlaşmayı anlatır.",
      },
    ],
  },

  "tr-selimiye": {
    name: "Selimiye Camii ve Külliyesi",
    city: "Edirne",
    location: "Edirne, Marmara Bölgesi",
    description:
      "Mimar Sinan bu yapıyı ustalık eseri saymış, seksenini geçtiği 1575'te tamamlamıştı. Kubbesi 31,3 metre açıklığıyla Ayasofya'yı yakalar, ama ağır duvarlar yerine sekiz ince ayağa oturur; sonuç, neredeyse dört yüz pencereden ışık alan tek ve bölünmemiş bir iç mekândır.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO yapıyı Osmanlı mimarisinin en olgun ifadesi ve yüzyıllara yayılmış bir yapısal sorunun çözümü olarak tanıdı: engin ve engelsiz bir ibadet mekânını tek bir kubbeyle, hiçbir görsel kesinti olmadan örtmek.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Sinan elli yıl boyunca hassa başmimarı olarak görev yaptı ve yüzlerce yapı üretti. Selimiye, kariyeri boyunca incelediği Bizans kilisesi Ayasofya'ya verdiği yanıttı — ve onu nihayet aştığını düşündüğü andı.",
      },
      {
        question: "Mühendisliğini olağanüstü kılan nedir?",
        answer:
          "Sekiz ayaklı sistem kubbenin itkisini öyle verimli dışarı aktarır ki duvarlar neredeyse yük taşımaz ve pencerelerle açılabilir. Her biri yaklaşık 83 metrelik dört minarenin içinde üçer ayrı merdiven vardır; böylece üç müezzin birbirine rastlamadan çıkabiliyordu.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Külliye, bakımını finanse eden kiralarıyla bir medrese ve kapalı çarşı olan arastayı da kapsar. Edirne, İstanbul'dan yaklaşık iki buçuk saat uzaklıktadır ve çoğu zaman günübirlik gezilir.",
      },
    ],
  },

  "tr-catalhoyuk": {
    name: "Çatalhöyük Neolitik Alanı",
    city: "Konya",
    location: "Çumra, Konya, İç Anadolu Bölgesi",
    description:
      "Bilinen en erken büyük yerleşimlerden biri; MÖ 7400 dolaylarından itibaren sekiz bin kişiye kadar barındırdı. Kerpiç evlerin sokağı ve zemin katta kapısı yoktu: sakinler damların üzerinde yürüyor, tavandaki merdivenlerden evlerine iniyorlardı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO burayı yerleşik köylerden kent yaşamına geçişin olağanüstü tanığı olarak listeye aldı; Neolitik duvar resimleri, kabartmaları ve gömü uygulamaları yaklaşık iki bin yıllık kesintisiz iskân boyunca yerinde korunmuştur.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Saray, tapınak ya da seçkin konutuna dair hiçbir iz yok; her konut kabaca aynı büyüklükte. Çatalhöyük, erken tarım toplumlarının toplumsal hiyerarşi geliştirmeden hatırı sayılır bir ölçeğe ulaşabileceğine dair en güçlü örneklerden biridir.",
      },
      {
        question: "İnsanlar orada nasıl yaşadı?",
        answer:
          "Ölüler evlerin uyuma sekilerinin altına gömülüyordu. İç mekânlar sürekli yeniden sıvanıyordu ve kazıcılar katmanların altında av sahneleri, akbabalar ve dünyanın en eski haritası olabilecek bir tasvir buldu: arkasında bir yanardağ patlarken kasabanın görünümü.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "İki büyük örtü kazı alanlarını korur; yükseltilmiş yürüme yolları açığa çıkarılmış evlerin doğrudan içine bakmanızı sağlar. Konya'ya yaklaşık bir saat uzaklıktadır ve ziyaretçi merkezinde gerçek boyutlu bir konut canlandırması bulunur.",
      },
    ],
  },

  "tr-bursa": {
    name: "Bursa ve Cumalıkızık: Osmanlı İmparatorluğu'nun Doğuşu",
    city: "Bursa",
    location: "Bursa, Marmara Bölgesi",
    description:
      "Bursa ilk Osmanlı başkentiydi ve burada kurulan külliyeler imparatorluğun dört yüzyıl kullanacağı şablonu belirledi: bir cami, bir türbe, bir medrese, bir hamam ve bir imaret; hepsi vakfedilmiş bir çarşının geliriyle finanse edilirdi. Uludağ yamaçlarındaki Cumalıkızık köyü bu düzenin kırsal yarısını korur.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Alan, Osmanlı kent modelinin doğduğu yer olarak listeye girdi; özellikle ticari gelirin dinî, eğitsel ve hayır işlevlerini kalıcı olarak vakfettiği külliye sistemi gerekçe gösterildi.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "1326'da alınan Bursa, saray Edirne'ye taşınana dek başkent olarak kaldı. İlk altı Osmanlı padişahı buraya gömülüdür; Osman ve Orhan'ın türbeleri şehrin üstündeki hisarda yer alır.",
      },
      {
        question: "Yeşil Cami nedir?",
        answer:
          "1420'lerde tamamlanan Yeşil Cami ve yanındaki türbe, külliyeye adını veren koyu yeşil ve mavi renkli cuerda seca çinilerle kaplıdır. Osmanlı mimarisinin Selçuklu modellerini taklit etmeyi bırakıp kendi sesini bulduğu anı işaret eder.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Cumalıkızık merkezin yaklaşık 10 km doğusundadır ve restore edilmiş 270 kadar Osmanlı eviyle yaşayan bir köydür. Bursa'nın kapalı çarşısı Koza Han hâlâ ipek ticareti yapar; şehir İpek Yolu'nun batı ucuydu.",
      },
    ],
  },

  "tr-pergamon": {
    name: "Bergama Çok Katmanlı Kültürel Peyzaj Alanı",
    city: "İzmir",
    location: "Bergama, İzmir, Ege Bölgesi",
    description:
      "Ovanın üstünde sarp bir akropole kurulan Helenistik Pergamon, aşağıdan görülmek üzere tasarlanmış bir başkentti; teraslar İskenderiye'ninkiyle yarışan bir kütüphaneye kadar üst üste yükselir. Yamaca olağanüstü dik bir açıyla oyulmuş tiyatrosu, antik dünyadan günümüze ulaşanların en dik olanıdır.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Bergama'yı, topoğrafyayı mimariye dönüştüren Helenistik kent planlamasının olağanüstü bir örneği ve Helenistik, Roma, Bizans ile Osmanlı katmanlarının birlikte okunabildiği bir peyzaj olarak tanıdı.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "MÖ 3. ve 2. yüzyıllarda Attalos hanedanı yönetiminde Pergamon, Akdeniz'in büyük kültür başkentlerinden biri oldu. Son kralı, uğruna savaşılmasın diye MÖ 133'te bütün krallığı Roma'ya miras bıraktı.",
      },
      {
        question: "'Parşömen' sözcüğü nereden geliyor?",
        answer:
          "Pergamon'dan. Mısır, rakip kütüphanenin büyümesini yavaşlatmak için papirüs ihracatını kısıtlayınca Bergama atölyeleri hayvan derisi işlemeyi geliştirdi. Latince pergamena — parşömen — kentin adını taşır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Akropole teleferikle çıkılır. Aşağı kentteki şifa merkezi Asklepion hastaları su terapisi ve rüya yorumuyla tedavi ederdi; hekim Galenos burada yetişti. Zeus Sunağı'nın frizleri Berlin'dedir.",
      },
    ],
  },

  "tr-diyarbakir": {
    name: "Diyarbakır Kalesi ve Hevsel Bahçeleri Kültürel Peyzajı",
    city: "Diyarbakır",
    location: "Sur, Diyarbakır, Güneydoğu Anadolu Bölgesi",
    description:
      "Dicle'nin üstündeki eski şehri, 82 burçla güçlendirilmiş ve kendisini elinde tutan her gücün — Roma, Sasani, Emevi, Artuklu, Osmanlı — yazıtlarını taşıyan yaklaşık altı kilometrelik siyah bazalt surlar çevreler. Aşağıda ise Hevsel Bahçeleri binlerce yıldır aynı tarlalardan şehri besler.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO surları ve bahçeleri tek bir kültürel peyzaj olarak listeye aldı; müstahkem bir kent ile onu yaşatan tarım teraslarını, Helenistik dönemden beri kesintisiz işleyen tek bir sistem olarak tanıdı.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Surlar, dünyada ayakta duran en uzun kesintisiz istihkâmlar arasındadır; bazı ölçümlere göre uzunlukta yalnızca Çin Seddi'nin ardından gelir. Yazıtları ve kabartmaları, yukarı Mezopotamya'yı çekişen güçlerin katmanlı bir kroniğini oluşturur.",
      },
      {
        question: "Hevsel Bahçeleri nedir?",
        answer:
          "Surlarla Dicle arasında, binlerce yıldır kesintisiz ekilen 700 hektarlık sulu bostan kuşağı. Kuşatmalar sırasında surlu kenti beslerdi ve bugün de göçmen kuşların kullandığı bir sulak alanla birlikte ekimi sürer.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Surların bazı bölümleri yürünebilir ve nehir vadisine bakar. Sur ilçesinin bir kısmı 2015–16'daki çatışmalarda ağır hasar gördü, yeniden yapım sürüyor; bu nedenle bazı sokaklar ve yapılar kapalı olabilir.",
      },
    ],
  },

  "tr-ephesus": {
    name: "Efes",
    city: "İzmir",
    location: "Selçuk, İzmir, Ege Bölgesi",
    description:
      "Akdeniz'in en iyi korunmuş klasik kentlerinden biri olan Efes, körfezi alüvyonla dolup karaya mahkûm olana dek belki iki yüz bin kişilik bir liman metropolüydü. Celsus Kütüphanesi, mermer ana cadde ve yirmi beş bin kişilik tiyatro alanı hâlâ tanımlar.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Efes'i bir Roma liman kentinin olağanüstü örneği, Antik Dünyanın Yedi Harikası'ndan biri olan Artemis Tapınağı'nın bulunduğu yer ve erken Hristiyanlık için büyük öneme sahip bir merkez olarak gerekçelendirdi.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Efes, Roma'nın Asia eyaletinin başkenti ve önemli bir erken Hristiyan merkeziydi. Pavlus burada vaaz verdi ve hapsedildi, Yuhanna İncili geleneksel olarak kentle ilişkilendirilir ve Efes Konsili 431'de burada toplandı.",
      },
      {
        question: "Artemis Tapınağı'na ne oldu?",
        answer:
          "Üç kez yeniden inşa edildi ve geç antik çağda yıkıldı. Ayakta neredeyse hiçbir şey kalmadı — bataklık bir tarlada yeniden dikilmiş tek bir sütun, bir zamanlar Parthenon'un dört katı alana yayılan bir yapıyı işaret ediyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Üst kapıdan girip kütüphaneye doğru yokuş aşağı yürümek tırmanıştan kurtarır. Ayrı biletli ve koruyucu çatı altındaki Yamaç Evler, varlıklı Roma konutlarının mozaik zeminlerini ve boyalı duvarlarını dikkate değer bir bütünlükte korur.",
      },
    ],
  },

  "tr-ani": {
    name: "Ani Arkeolojik Alanı",
    city: "Kars",
    location: "Ocaklı, Kars, Doğu Anadolu Bölgesi",
    description:
      "Belki yüz bin kişilik bir ortaçağ Ermeni başkenti olan Ani, Moğol akınları ve yıkıcı bir depremin ardından terk edildi; şimdi Türkiye–Ermenistan sınırında rüzgârlı bir platoda bomboş duruyor. Kiliseler, bir katedral ve bir cami, bir nehir vadisinin üstündeki otlaklara dağılmış hâlde.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Ani'yi ortaçağ kentleşmesinin ve Ermeni mimari başarısının olağanüstü bir kaydı olarak tanıdı; kent üzerine yeniden inşa edilmek yerine terk edildiği için neredeyse olduğu gibi korunmuştur.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "'Bin bir kilise şehri' olarak bilinen Ani, İpek Yolu üzerinde önemli bir duraktı ve 1000 yılı dolaylarında dünyanın en büyük şehirlerinden biriydi. 1236'dan sonra geriledi ve 1319 depremiyle tamamen boşaldı.",
      },
      {
        question: "Mimarisi neden önemli?",
        answer:
          "Mimar Trdat'ın 1001'de tamamladığı katedral, sivri kemerleri ve demet ayakları Avrupa Gotiği'nde görülmelerinden çok önce kullanır — tarihçilerin bu biçimlerin doğudan batıya aktarımını uzun süredir tartışmasının nedenlerinden biri budur.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Alan Kars'a yaklaşık 45 km uzaklıkta, neredeyse hiç gölgesi olmayan ve kışları sert geçen açık bir platodadır. Kapalı sınır vadi boyunca uzandığı için karşı kıyıya doğru fotoğraf çekmek yer yer kısıtlı olabilir.",
      },
    ],
  },

  "tr-aphrodisias": {
    name: "Afrodisias",
    city: "Aydın",
    location: "Karacasu, Aydın, Ege Bölgesi",
    description:
      "Hemen yanındaki tepelerden çıkarılan mermerle zenginleşen ve o taşı Roma İmparatorluğu'na ihraç eden bir heykel sanayisine dönüştüren bir kent. Yaklaşık otuz bin kişilik stadyumu, Akdeniz'de türünün en iyi korunmuş yapısıdır.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Listeleme hem kenti hem mermer ocaklarını tek bir alan olarak kapsar; ham madde, atölyeler ve bitmiş anıtsal heykelin tek bir antik ekonomi içinde nasıl işlediğine dair alışılmadık ölçüde eksiksiz bir tablo sunduğu için.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Afrodit'e adanan kent, iç savaşlarda kazanan tarafı desteklediği için Roma yönetiminde vergiden muaf ayrıcalıklı bir statü kazandı. Heykeltıraşları eserlerini imzalardı; Afrodisiaslı imzalar taşıyan parçalar İtalya ve Kuzey Afrika kadar uzakta bulunmuştur.",
      },
      {
        question: "Sebasteion nedir?",
        answer:
          "İmparatorluk kültünü onurlandıran, yaklaşık seksen kabartma panoyla kaplı bir tapınak yapısı; imparatorları mitolojik sahneler ve fethedilmiş halkların kişileştirmeleriyle birlikte gösterir. Roma imparatorluk ideolojisinin günümüze ulaşan en zengin görsel programıdır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Alandaki müze heykelleri barındırır; bazıları hâlâ ocak izlerini ve bitmemiş yüzeyleri taşır. Efes'e göre çok daha sakindir ve Ege kıyısından yaklaşık iki saat içeridedir.",
      },
    ],
  },

  "tr-gobeklitepe": {
    name: "Göbekli Tepe",
    city: "Şanlıurfa",
    location: "Örencik, Şanlıurfa, Güneydoğu Anadolu Bölgesi",
    description:
      "5,5 metreye varan T biçimli kireçtaşı dikilitaşlardan oluşan halkalar; üzerlerinde tilkiler, akrepler, akbabalar ve yılanlar oyulu. Bunları MÖ 9500 dolaylarında, henüz çömleği, tarımı ve tekerleği icat etmemiş insanlar dikti. Stonehenge'den kabaca altı bin yıl daha eskidir.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO burayı Çanak Çömleksiz Neolitik'in eşsiz tanığı olarak listeye aldı; dünyanın bilinen en eski anıtsal mimarisini barındırır ve insanların ilk kez ne zaman, neden büyük ölçekte inşa ettiğine dair akademik anlayışı yeniden biçimlendirmiştir.",
      },
      {
        question: "Bildiklerimizi neden değiştirdi?",
        answer:
          "Kabul gören sıralama şuydu: tarım artı ürün üretir, artı ürün kentleri, kentler de tapınakları doğurur. Göbekli Tepe bunu tersine çevirir: önce avcı-toplayıcılar anıtsal kutsal alanlar inşa etti. İnşaatçıları doyurma çabası, yakınlarda buğdayın evcilleştirilmesini tetiklemiş olabilir.",
      },
      {
        question: "Kim yaptı ve neden gömüldü?",
        answer:
          "İnşa edenler geride konut bırakmadı; burası bir yerleşimden çok toplanma yeriydi. Daha da tuhafı, çevrilmiş alanlar kullanımdan sonra bilinçli olarak molozla doldurulmuştu — bu kasıtlı gömme, bu kadarının günümüze ulaşmasının nedenidir.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Alanın onda birinden azı kazıldı; jeofizik taramalar yer altında çok daha fazla çevrili alan olduğunu gösteriyor. Ana bölgeyi koruyucu bir örtü kaplar, yükseltilmiş yürüme yolları vardır ve Şanlıurfa'ya yaklaşık 15 km uzaklıktadır.",
      },
    ],
  },

  "tr-arslantepe": {
    name: "Arslantepe Höyüğü",
    city: "Malatya",
    location: "Battalgazi, Malatya, Doğu Anadolu Bölgesi",
    description:
      "Beş bin yıldan uzun sürede yükselmiş 30 metrelik bir yerleşim höyüğü; Yakın Doğu'nun bilinen en erken saray yapısı olabilecek kalıntıyı barındırır. Dördüncü binyılın sonuna ait kerpiç kamu yapısı duvar resimleri, depoları ve kil mühürlere dayalı bir yönetim sistemiyle birlikte geldi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Arslantepe'yi devlet toplumunun ortaya çıkışının olağanüstü kanıtı olarak gösterdi — bir yerleşimin merkezî yönetim, bürokrasi ve malların yeniden dağıtımını denetleyen bir seçkin sınıf geliştirdiği an.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "Depolarda bulunan binlerce kil mühür baskısı, malların resmî denetim altında girip çıktığını kaydeder. Bu, yazıdan önceki bürokrasidir: bilinen en erken çivi yazılı tabletlerden daha eski bir mülkiyet takip sistemi.",
      },
      {
        question: "Orada ne bulundu?",
        answer:
          "Bir kral mezarından, bugüne dek çıkarılmış en eski metal silahlar arasında yer alan bir kılıç seti çıktı; bazıları gümüş kakmalıydı. Alan adını — 'aslan tepesi' — sonraki bir kapıyı koruyan Geç Hitit taş aslanlarından alır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Höyük Malatya'ya yaklaşık 6 km uzaklıktadır. Kazılmış kerpiç yapılar kırılgandır ve koruyucu çatı altında barındırılır; yürüme yolları ziyaretçileri saray odalarının içinden geçirir.",
      },
    ],
  },

  "tr-gordion": {
    name: "Gordion",
    city: "Ankara",
    location: "Polatlı, Ankara, İç Anadolu Bölgesi",
    description:
      "Antik Frigya'nın başkenti; çevresi mezar tümülüsleriyle kaplı. Elli metreyi aşan en büyüğü, dünyada bilinen en eski ayakta ahşap yapı olan bir ahşap oda barındırır — üstelik burası İskender'in Gordion Düğümü'nü kestiği söylenen kenttir.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Gordion'u Frig uygarlığının olağanüstü arkeolojik kaydı olarak tanıdı; yerleşim, anıtsal kapı ve tümülüs mezarlığı birlikte Demir Çağı Anadolu'sunu istisnai bir derinlikte belgeler.",
      },
      {
        question: "Midas Tümülüsü nedir?",
        answer:
          "MM Tümülüsü, MÖ 740 dolaylarına ait, ardıç ve sedirden yapılmış bozulmamış bir mezar odasını örter; öyle sıkı kapatılmıştı ki mobilyalar, bronz kaplar ve yiyecek kalıntıları günümüze ulaştı. Geleneksel olarak Kral Midas'la ilişkilendirilir, ama içindeki kişi büyük olasılıkla babasıdır.",
      },
      {
        question: "Gordion Düğümü gerçek miydi?",
        answer:
          "Antik kaynaklar düğümlü öküz arabasını Gordion'un kalesine yerleştirir ve onu çözenin Asya'ya hükmedeceği kehanetini aktarır. İskender MÖ 333'te geldi; kılıcıyla mı kestiği yoksa okun çivisini mi çıkardığı kaynaklara göre değişir.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Midas Tümülüsü'ne, ahşap odaya çıkan modern bir tünelden girilebilir. Gordion Ankara'nın yaklaşık 90 km güneybatısındadır ve başkentteki Anadolu Medeniyetleri Müzesi ziyaretiyle doğal olarak eşleşir.",
      },
    ],
  },

  "tr-wooden-mosques": {
    name: "Anadolu'nun Ortaçağ Dönemi Ahşap Hipostil Camileri",
    city: "Afyonkarahisar",
    location: "Afyonkarahisar, Ankara, Eskişehir, Kastamonu ve Konya",
    description:
      "On üçüncü ve on dördüncü yüzyıla ait beş cami; düz çatıları kubbe yerine oymalı ahşap sütun ormanlarına oturur. Anadolu Selçuklu ve beylikler döneminde inşa edilen bu yapılarda geçmeler öyle hassastır ki çoğu neredeyse hiç çivi kullanılmadan kurulmuştur.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Seri listeleme beş camiyi tek bir alan olarak kapsar ve kendine özgü bir bölgesel yapı geleneğini — ahşap hipostil inşa — tanır; bu gelenek başka hiçbir yerde benzer nitelikte ya da sayıda günümüze ulaşmamıştır.",
      },
      {
        question: "Hangi camiler dahil?",
        answer:
          "Afyonkarahisar, Ayaş, Sivrihisar, Kastamonu Mahmut Bey ve Konya Eşrefoğlu camileri. Birlikte, aynı yapısal fikrin farklı kasabalarda kabaca bir yüzyıl boyunca denenmesini kapsarlar.",
      },
      {
        question: "Yapımını olağanüstü kılan nedir?",
        answer:
          "Sütunlar boyalı ve oymalı başlıklar taşır; tavanlar kündekâri denen, birbirine geçen ahşap parçalarla kurulur. Bu teknik ahşağın nemle genleşip büzülmesine izin verir, böylece çatlamaz ya da gevşemez.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Beşi de hâlâ ibadete açıktır, bu yüzden ziyaretleri namaz saatlerinin dışına almak gerekir. Beyşehir'deki Eşrefoğlu Camii en büyüğü ve en çok ziyaret edilenidir; zeminindeki kar kuyusu bir zamanlar kuru yazlar boyunca ahşabın nemini dengelemeye yardım ederdi.",
      },
    ],
  },
};
