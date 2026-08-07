import type { LocalizedSite } from "@/lib/types";

/** Çin, Hindistan, Japonya, Kamboçya ve Ürdün miraslarının Türkçe içeriği. */
export const trAsia: Record<string, LocalizedSite> = {
  // ------------------------------------------------------------------ Çin
  "cn-great-wall": {
    name: "Çin Seddi",
    city: "Pekin",
    location: "Kuzey Çin, Liaoning'den Gansu'ya",
    description:
      "Tek bir duvar değil, birbirini izleyen hanedanların iki bin yıl boyunca tarım toprakları ile bozkır arasındaki sınır boyunca inşa edip yenilediği çok sayıda duvar. Araştırmalar tüm kolların toplam uzunluğunu 21.000 kilometrenin üzerinde gösteriyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu hem ölçeği hem araziyi izleyen yapısıyla mutlak bir inşaat başyapıtı ve imparatorluk Çin'inin sınır savunmasının eşsiz bir simgesi olarak nitelendirdi.",
      },
      {
        question: "Uzaydan görülebilir mi?",
        answer:
          "Hayır. Duvar dardır ve çevresindeki zeminin rengine çok yakındır. Astronotlar yörüngeden çıplak gözle görünmediğini defalarca doğruladı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Pekin yakınındaki Badaling en çok restore edilmiş ve en kalabalık kesimdir; Mutianyu ve Jinshanling daha sakin ve daha dik özgün bölümler sunar. Duvarın başka yerlerdeki büyük bölümü restore edilmemiş ve aşınıyor.",
      },
    ],
  },

  "cn-forbidden-city": {
    name: "Ming ve Qing Hanedanları'nın İmparatorluk Sarayları",
    city: "Pekin",
    location: "Pekin ve Shenyang",
    description:
      "Yasak Şehir, beş yüzyıl boyunca yirmi dört imparatoru yaklaşık 980 yapıda barındırdı; hepsi kesin bir kuzey–güney ekseninde ve bütün topluluk kozmik düzen ile hiyerarşi fikirleri çevresinde düzenlenmiş.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu dünyadaki en büyük korunmuş antik ahşap yapı topluluğu ve Çin saray mimarisinin en üst ifadesi olarak tanıdı.",
      },
      {
        question: "Neden 'yasak'?",
        answer:
          "İmparatorluk izni olmadan girmenin cezası ölümdü. Topluluk kapalı bir kent gibi işliyordu; sıradan bir kişi bütün ömrünü Pekin'de geçirip içini hiç görmeyebilirdi.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Günlük ziyaretçi sayısı sınırlıdır ve biletler pasaportla önceden alınır. Gezi güneyden kuzeye tek yönlüdür, bu yüzden geri dönmek yerine rotayı önceden planlamak gerekir.",
      },
    ],
  },

  "cn-terracotta": {
    name: "İlk Qin İmparatoru'nun Mozolesi",
    city: "Xi'an",
    location: "Lintong, Xi'an, Shaanxi",
    description:
      "Çin'i ilk kez birleştiren imparatorun mezarını korumak üzere savaş düzeninde gömülmüş, gerçek boyutta yaklaşık sekiz bin kil asker ile atlar ve savaş arabaları. 1974'te kuyu kazan çiftçiler tarafından bulundu.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu gerçekçiliğin bir başyapıtı ve imparatorluk Çin'inin kuruluş anında Qin hanedanının siyasi ve askerî örgütlenmesinin eşsiz bir kaydı olarak gösterdi.",
      },
      {
        question: "Boyalı mıydılar?",
        answer:
          "Evet — parlak, lake esaslı boyayla. Kazıldıklarında lake tabakası kuru havayla temastan dakikalar içinde kıvrılıp dökülüyor; alanın büyük bölümünün kazılmadan bırakılmasının başlıca nedeni bu.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "İmparatorun mezar tümülüsü hiç açılmadı. Toprak araştırmaları, mezarın içinde cıva nehirleri aktığını anlatan antik kayıtla uyumlu cıva yoğunlukları gösteriyor.",
      },
    ],
  },

  "cn-mogao": {
    name: "Mogao Mağaraları",
    city: "Dunhuang",
    location: "Dunhuang, Gansu",
    description:
      "İpek Yolu üzerinde bir çöl kayalığına oyulmuş 492 mağara tapınak; bin yıllık Budist himayesi boyunca üretilmiş yaklaşık 45.000 metrekare duvar resmi ve iki binden fazla boyalı heykel barındırıyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO mağaraları bin yıla yayılan Budist sanatının eşsiz bir kaydı ve İpek Yolu boyunca yaşanan kültürel alışverişin kanıtı olarak tanıdı.",
      },
      {
        question: "Kütüphane Mağarası neydi?",
        answer:
          "1000 dolaylarında mühürlenip 1900'de yeniden açılan, yaklaşık 50.000 elyazması içeren bir oda — aralarında bilinen en eski tarihli basılı kitap olan 868 tarihli Elmas Sutra da vardı. Çoğu on yıl içinde yurt dışına satıldı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Ziyaretler rehberlidir, sınırlı bir mağara kümesi arasında dönüşümlüdür ve nemi denetlemek için günlük olarak sınırlanır. İçeride fotoğraf yasaktır; önce dijital merkezde yüksek çözünürlüklü kopyalar gösterilir.",
      },
    ],
  },

  "cn-potala": {
    name: "Potala Sarayı Tarihî Topluluğu",
    city: "Lhasa",
    location: "Lhasa, Tibet Özerk Bölgesi",
    description:
      "3.700 metrede bir tepeden yükselen on üç katlı saray-kale; 1645'ten itibaren Dalay Lamaların kışlık ikametgâhı olarak inşa edildi ve binden fazla odası ile metrelerce kalınlıkta sıkıştırılmış toprak ve taş duvarları var.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO olağanüstü mimarisini, dağ peyzajıyla bütünleşmesini ve Tibet Budizmi ile yönetiminin simgesel merkezi olma rolünü gerekçe gösterdi.",
      },
      {
        question: "Nasıl inşa edildi?",
        answer:
          "Duvarlar içe doğru daralır ve yer yer temellere depremlere karşı bağlayıcı olarak erimiş bakır döküldü. Kereste yüzlerce kilometre uzaktaki vadilerden taşındı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Ziyaretler yaklaşık bir saatle ve sıkı günlük kotalarla sınırlıdır; yabancı gezginler Tibet izni almalıdır. Rakım ciddidir, çoğu ziyaretçi önce Lhasa'da bir iki gün alışır.",
      },
    ],
  },

  "cn-jiuzhaigou": {
    name: "Jiuzhaigou Vadisi",
    city: "Jiuzhaigou",
    location: "Aba Bölgesi, Siçuan",
    description:
      "Traverten setler üzerinden akan kar suyuyla beslenen, olmayacak mavi ve yeşillerde teraslı göllerden oluşan yüksek bir vadi; şelaleleri ve yaşlı ormanları dev pandaları ve takinleri barındırıyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu olağanüstü doğal güzelliği ve dar konik karst yer şekilleri ile traverten setli göl dizisi için listeye aldı.",
      },
      {
        question: "Su neden o renkte?",
        answer:
          "Çözünmüş kalsiyum karbonat ve su altındaki travertenin üzerinde yetişen algler ışığı yoğun turkuaz üretecek biçimde saçar. Su o kadar berrak ki devrilmiş ağaçlar metrelerce derinde görülebiliyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "2017'deki deprem vadinin bölümlerine, en tanınmış göllerinden birine dahil, zarar verdi; park aşamalı olarak ve sınırlı ziyaretçi sayısıyla yeniden açıldı. Renk için en yoğun sezon sonbahardır.",
      },
    ],
  },

  "cn-suzhou": {
    name: "Suzhou Klasik Bahçeleri",
    city: "Suzhou",
    location: "Suzhou, Jiangsu",
    description:
      "On birinci ile on dokuzuncu yüzyıllar arasında yapılmış dokuz âlim bahçesi; dağı, suyu ve ormanı kaya, havuz, köşk ve özenle çerçevelenmiş manzaralar aracılığıyla duvarlarla çevrili kent parsellerine sıkıştırır.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onları Çin peyzaj tasarımının başyapıtları olarak tanıdı; insan ile doğa arasındaki felsefi ilişkiyi küçük ölçekte ifade ediyorlar.",
      },
      {
        question: "'Ödünç manzara' nedir?",
        answer:
          "Jiejing — görüş hatlarını, uzaktaki bir pagoda ya da komşu bir çatı bahçeye aitmiş gibi görünecek biçimde tasarlamak. Kafesli pencereler ve ay kapıları çerçeve işlevi görür ve yürüyüşü kurgulanmış resimler dizisine dönüştürür.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Mütevazı Yönetici Bahçesi en büyüğü ve en yoğunudur; Ağ Ustası Bahçesi küçüktür ve en iyi erken saatte ya da gece deneyimlenir. Delikleri ve kıvrımlarıyla değer görmüş aşınmış Taihu kireçtaşları buranın imzasıdır.",
      },
    ],
  },

  "cn-south-china-karst": {
    name: "Güney Çin Karstı",
    city: "Kunming",
    location: "Yunnan, Guizhou, Guangxi ve Chongqing",
    description:
      "Dört eyalete yayılan taş ormanları, kule karstları, boğazlar ve devasa mağara sistemlerini kapsayan seri bir alan — nemli tropikal ve subtropikal kireçtaşı yer şekillerinin dünyadaki en eksiksiz sergisi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu karst jeomorfolojisinin küresel başvuru noktası olarak listeye aldı; yeryüzünde bulunan en geniş karst özellikleri yelpazesini içeriyor.",
      },
      {
        question: "Taş Ormanı nedir?",
        answer:
          "Shilin'in sivri uçları, yaklaşık 270 milyon yıllık bir kireçtaşı deniz tabanının aşınmış kalıntılarıdır; yağmur suyu dikey çatlaklar boyunca kayayı çözdü ve geriye yalnızca bıçak sırtları ile kuleler kaldı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Guilin yakınlarındaki Li Nehri boyunca uzanan kule karstı, Çin banknotlarında ve yüzyıllardır mürekkep resimlerinde görülen manzaradır. Wulong'un doğal köprüleri ve obrukları sonradan eklenenlerin en çarpıcısıdır.",
      },
    ],
  },

  // ------------------------------------------------------------ Hindistan
  "in-taj-mahal": {
    name: "Tac Mahal",
    city: "Agra",
    location: "Agra, Uttar Pradeş",
    description:
      "Şah Cihan'ın eşi Mümtaz Mahal için yaptırdığı beyaz mermer türbe; 1653 dolaylarında kusursuz simetrik bir plan üzerinde tamamlandı, yarı değerli taşlarla kakıldı ve düzenli bir bahçenin başına yerleştirildi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu Hindistan'daki Müslüman sanatının mücevheri ve oranlarının ve malzemelerinin uyumunda eşi olmayan, evrensel olarak hayranlık duyulan bir dünya mirası başyapıtı olarak nitelendirdi.",
      },
      {
        question: "Minareler neden dışa eğik?",
        answer:
          "Bir depremde türbenin üstüne değil dışarı devrilsinler diye türbeden hafifçe uzağa eğdirilmişlerdir — tasarıma bilinçli olarak yerleştirilmiş bir güvence.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Mermer gün boyunca renk değiştirir; şafakta pembe, gün batımında altın. Havadaki kirleticiler taşı sarartttığı için yakın çevredeki sanayi onlarca yıldır kısıtlanıyor.",
      },
    ],
  },

  "in-ajanta": {
    name: "Ajanta Mağaraları",
    city: "Aurangabad",
    location: "Aurangabad, Maharashtra",
    description:
      "Bir nehir boğazının üstündeki at nalı biçimli kayalığa oyulmuş otuz Budist mağara manastırı ve salonu; MÖ ikinci yüzyıldan 480 dolaylarına dek resmedildi ve sonra bin yıldan uzun süre ormana bırakıldı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO mağaraları, resimleri ve heykeliyle Asya genelindeki sanat geleneklerini etkilemiş Budist dinî sanatının başyapıtları olarak tanıdı.",
      },
      {
        question: "Nasıl yeniden bulundu?",
        answer:
          "1819'da bir kaplanın izini süren İngiliz av grubu mağaralara rastladı. Yalıtılmışlık ve karanlık, açık havada asla dayanamayacak pigmentleri korumuştu.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "İçerideki aydınlatma bilinçli olarak loştur ve duvar resimlerini korumak için flaşlı fotoğraf yasaktır. Hindu, Jain ve Budist mağaralarıyla çok farklı bir alan olan Ellora yaklaşık iki saat uzaklıkta.",
      },
    ],
  },

  "in-ellora": {
    name: "Ellora Mağaraları",
    city: "Aurangabad",
    location: "Aurangabad, Maharashtra",
    description:
      "Bir bazalt yamacına yan yana oyulmuş, üç dine ait otuz dört manastır ve tapınak; başta Kailasa tapınağı geliyor — tek bir kaya kütlesinden aşağı doğru kazılarak çıkarılmış, çok katlı eksiksiz bir tapınak.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Ellora'yı olağanüstü bir sanatsal başarı ve Budist, Hindu ile Jain tapınaklarının tek bir alanda birlikte inşa edilmesine olanak tanıyan dinsel hoşgörünün kanıtı olarak gösterdi.",
      },
      {
        question: "Kailasa tapınağı nasıl yapıldı?",
        answer:
          "İşçiler kayalığın tepesinden başlayıp aşağı doğru kestiler ve tahminen 200.000 ton kaya çıkardılar. Hiçbir şey monte edilmedi — her sütun, türbe ve fil özgün ana kayanın parçasıdır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Ellora salı dışında her gün açıktır. Kailasa tapınağını en iyi anlamanın yolu önce yukarıdaki uçurum patikasından bakmaktır; kazının ölçeği ancak orada anlaşılıyor.",
      },
    ],
  },

  "in-qutb-minar": {
    name: "Kutub Minar ve Anıtları",
    city: "Yeni Delhi",
    location: "Mehrauli, Delhi",
    description:
      "1199'da başlanan 73 metrelik kırmızı kumtaşı ve mermer zafer kulesi; çevresinde erken Hint-İslam camileri ile türbeler ve on altı yüzyıldır neredeyse hiç paslanmamış dördüncü yüzyıldan kalma bir demir sütun.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO topluluğu, büyük ölçüde alandaki daha eski tapınakların malzemesiyle inşa edilmiş Hindistan'daki ilk İslam mimarisinin olağanüstü bir kaydı olarak tanıdı.",
      },
      {
        question: "Demir sütun neden paslanmıyor?",
        answer:
          "Yüksek fosfor içeriği, Delhi ikliminde ince ve koruyucu bir demir hidrojen fosfat hidrat filmi oluşturuyor — açıklanmadan çok önce metalurgları etkilemiş bir korozyon direnci.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "1981'deki merdiven izdihamından sonra minareye çıkış yasaklandı. Yakındaki yarım kalmış Alai Minar iki katı yükseklikte olacaktı ama 25 metrede bırakıldı.",
      },
    ],
  },

  "in-khajuraho": {
    name: "Khajuraho Anıtlar Topluluğu",
    city: "Khajuraho",
    location: "Chhatarpur, Madhya Pradeş",
    description:
      "Chandela hanedanına ait, günümüze ulaşan yaklaşık yirmi beş Hindu ve Jain tapınağı; 950–1050 arasında inşa edildi ve tanrılardan müzisyenlere, ünlü erotik panolara uzanan konularla kaplandı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO tapınakları, heykellerinin kusursuzluğu ve mimari ile figürlü bezeme arasındaki uyum nedeniyle eşsiz bir sanatsal yaratım olarak gösterdi.",
      },
      {
        question: "Erotik heykeller neden var?",
        answer:
          "Kabartmaların belki onda birini oluştururlar ve genellikle Hindu düşüncesindeki dört yaşam amacından biri olan kamayı — görev, refah ve kurtuluşun yanında — ifade ettikleri biçiminde okunur.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Özgün seksen beş tapınaktan yaklaşık yirmi beşi ayakta kaldı; onları kurtaran şey ıssızlıktı. Kandariya Mahadeva en büyüğü ve en zengin işlenmiş olanıdır.",
      },
    ],
  },

  "in-hampi": {
    name: "Hampi Anıtlar Topluluğu",
    city: "Hampi",
    location: "Vijayanagara, Karnataka",
    description:
      "Vijayanagara İmparatorluğu'nun son başkenti; granit tepelerden ve dev kaya bloklarından oluşan bir peyzaja yayılmış tapınaklar, çarşılar ve su yapıları — 1565'te yağmalanıp bir daha hiç iskân edilmemiş bir kent.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Hampi'yi Vijayanagara uygarlığının zirvesindeki hâlinin ve yıkımının dramatik anının olağanüstü bir kaydı olarak tanıdı.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "On altıncı yüzyıl ziyaretçileri burayı dünyanın en büyük ve en zengin kentleri arasında anlatıyordu. Talikota yenilgisinden sonra kent birkaç ay içinde sistemli biçimde yıkıldı.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Vittala tapınağının taş arabası Hindistan'ın elli rupilik banknotunda yer alır ve oymalı sütunları vurulduğunda farklı perdelerde çınlar — ancak onlara dokunmak artık kısıtlı.",
      },
    ],
  },

  "in-kaziranga": {
    name: "Kaziranga Millî Parkı",
    city: "Golaghat",
    location: "Golaghat ve Nagaon, Assam",
    description:
      "Brahmaputra üzerindeki taşkın ovası çayırları ve ormanları; dünyadaki tek boynuzlu Hint gergedanlarının kabaca üçte ikisini, ayrıca kaplanları, filleri ve yabani su mandalarını barındırıyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu olağanüstü biyoçeşitliliği ve 1900'e gelindiğinde birkaç düzine hayvana düşmüş tek boynuzlu gergedanın toparlanmasındaki rolü nedeniyle listeye aldı.",
      },
      {
        question: "Taşkının rolü nedir?",
        answer:
          "Yıllık muson selleri parkın büyük bölümünü su altında bırakır ve hayvanları yüksek zemine sürer, ama aynı zamanda çayırları yeniler. Bu ritim hem yıkıcı hem vazgeçilmezdir.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Park muson döneminde, kabaca mayıs–ekim arasında kapalıdır. Safariler cip ve bazı bölgelerde fil sırtında yapılır; sezonda gergedan görmek neredeyse kesindir.",
      },
    ],
  },

  // -------------------------------------------------------------- Japonya
  "jp-himeji": {
    name: "Himeji Kalesi",
    city: "Himeji",
    location: "Himeji, Hyōgo",
    description:
      "Günümüze ulaşan en güzel Japon kalesi; 1609'da parlak beyaz sıvalı duvarlarla ve saldırganları ana kuleye ulaşmadan önce şaşırtıp açığa çıkarmak için tasarlanmış kapı ve avlulardan oluşan bir labirentle tamamlandı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu on yedinci yüzyıl başı Japon kale mimarisinin en üst örneği olarak tanıdı; seksenden fazla yapıyı özgün ahşap hâliyle koruyor.",
      },
      {
        question: "Savunma nasıl işliyor?",
        answer:
          "Yaklaşım spiral çizer, geri kıvrılır ve daralarak saldırganları ok, tüfek ve kaynar sıvı mazgallarının gözetlediği ölüm bölgelerine sokar. Ana kuleye ulaşmak, savunanların önünden defalarca geçmek demektir.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "1945'teki Himeji bombardımanından ve 1995 Kobe depreminden yapısal hasar almadan çıktı. 2015'te tamamlanan beş yıllık restorasyon sıvayı özgün parlak beyazına döndürdü.",
      },
    ],
  },

  "jp-kyoto": {
    name: "Antik Kyoto'nun Tarihî Anıtları",
    city: "Kyoto",
    location: "Kyoto, Uji ve Ōtsu",
    description:
      "Bin yıllık imparatorluk başkentine yayılmış on yedi tapınak, tapınak ve bir kale; altın varaklı Kinkaku-ji, Kiyomizu-dera'nın devasa ahşap sahnesi ve Ryōan-ji'nin kuru kaya bahçesi de aralarında.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Kyoto'yu bin yılı aşkın süre Japon kültürünün merkezi ve dinî ile sivil mimarinin, bahçe tasarımının en yüksek gelişimine ulaştığı yer olarak gösterdi.",
      },
      {
        question: "Ryōan-ji'nin bahçesi nedir?",
        answer:
          "Taranmış çakılda on beş kaya; verandadaki herhangi bir noktadan bakıldığında en az biri gizli kalacak biçimde yerleştirilmiş. Anlamı hiç kaydedilmedi ve bu genellikle işin özü sayılır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Kiyomizu-dera'nın sahnesi çivi kullanmayan bir geçme sistemiyle kurulmuş ve yamaçtan 13 metre yükseliyor. Kinkaku-ji 1950'de bir keşiş tarafından yakıldı ve beş yıl sonra yeniden inşa edildi.",
      },
    ],
  },

  "jp-itsukushima": {
    name: "Itsukushima Şinto Tapınağı",
    city: "Hatsukaichi",
    location: "Miyajima, Hatsukaichi, Hiroşima",
    description:
      "Gelgitli bir koyun üzerinde kazıklar üstüne kurulmuş tapınak; vermilyon rengi torii kapısı denizin içinde durur. Gelgit yükseldiğinde bütün topluluk yüzüyormuş gibi görünür, alçaldığında ziyaretçiler kumun üstünden kapıya yürür.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO tapınağı, mimari ile deniz ve dağın kaynaşması yoluyla Japon manzara güzelliği anlayışını ifade eden, büyük sanatsal ve teknik ustalık ürünü bir eser olarak tanıdı.",
      },
      {
        question: "Neden suyun üstüne inşa edildi?",
        answer:
          "Adanın kendisi kutsal sayıldığı için sıradan insanlar ayak basamıyordu. Gelgit çizgisinin üstüne inşa etmek, kutsal toprağa basmadan ibadet edilmesini sağlıyordu.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Büyük torii'nin ayakları zemine sabitlenmemiştir — yapı kendi ağırlığıyla durur ve üst kirişine taşlar doldurulmuştur. Onu yüzerken mi yoksa kumda mı göreceğiniz gelgit çizelgesine bağlı.",
      },
    ],
  },

  "jp-hiroshima": {
    name: "Hiroşima Barış Anıtı (Genbaku Kubbesi)",
    city: "Hiroşima",
    location: "Hiroşima, Hiroşima",
    description:
      "6 Ağustos 1945'teki atom patlamasının neredeyse tam altında kalan bir sergi salonunun iskelet hâlindeki kalıntısı; bilinçli olarak yıkık hâliyle korunarak anıt ve uyarı olarak bırakıldı.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu şimdiye dek yaratılmış en yıkıcı gücün çıplak ve güçlü bir simgesi ve barış ile nükleer silahların ortadan kaldırılması umudunun ifadesi olarak listeye aldı.",
      },
      {
        question: "Bu yapı neden ayakta kaldı?",
        answer:
          "Patlama neredeyse tam tepesinde gerçekleşti; bu yüzden aşağı yönlü basınç bazı düşey duvarları ve kubbenin çelik çerçevesini ayakta bıraktı, oysa çevredeki kent dümdüz oldu.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Kent yıllarca kalıntıyı yıkmayı tartıştıktan sonra korumayı seçti. Yakındaki Barış Anıtı Müzesi tavizsizdir ve sönmeyen alevin, son nükleer silah yok olana dek yanması amaçlanıyor.",
      },
    ],
  },

  "jp-shirakawa-go": {
    name: "Shirakawa-gō ve Gokayama Tarihî Köyleri",
    city: "Shirakawa",
    location: "Gifu ve Toyama",
    description:
      "Dik eğimli sazdan çatıları metrelerce kış karını atan ve üst katlarında bir zamanlar ipek böcekçiliği yapılan gasshō-zukuri çiftlik evlerinden oluşan dağ köyleri.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO köyleri, çevresine ve belirli bir toplumsal-ekonomik yaşam biçimine kusursuzca uyarlanmış geleneksel bir yerleşimin olağanüstü örneği olarak tanıdı.",
      },
      {
        question: "Gasshō-zukuri ne demek?",
        answer:
          "Çatının dik açısından ötürü 'dua eder gibi birleşmiş eller' anlamına gelir. Karkaslarda çivi kullanılmaz ve çatılar, rüzgâr direnci ile kış güneşini dengelemek için vadi boyunca yönlendirilir.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Bir çatının yeniden sazlanması, yui denen karşılıklı yardım düzeninde yüzlerce köylünün birlikte çalışmasını gerektirir ve her çatı kabaca otuz-kırk yıl dayanır. Kış aydınlatmaları biletlidir ve talep kapasitenin çok üstündedir.",
      },
    ],
  },

  "jp-fuji": {
    name: "Fuji Dağı: Kutsal Yer ve Sanatsal İlham Kaynağı",
    city: "Fujinomiya",
    location: "Shizuoka ve Yamanashi",
    description:
      "3.776 metreyle Japonya'nın en yüksek zirvesi; neredeyse kusursuz konisi yüzyıllardır bir hac noktası ve ülkenin en çok çoğaltılan imgesi olan etkin bir tabakalı yanardağ.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Dikkat çekici biçimde Fuji, Doğal değil Kültürel miras olarak listelenmiştir — dinî önemi ve başta Hokusai'nin Otuz Altı Görünüm'ü olmak üzere sanat üzerindeki etkisi nedeniyle.",
      },
      {
        question: "En son ne zaman patladı?",
        answer:
          "1707'deki Hōei patlaması, yaklaşık 100 kilometre uzaktaki Edo'ya kül düşürdü. Yanardağ etkin sınıflandırılıyor ve sürekli izleniyor.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Resmî tırmanış sezonu temmuz başından eylül başına kadardır; dışında patikalar denetimsiz ve tehlikelidir. En yoğun rotada artık giriş ücreti ve günlük kota uygulanıyor.",
      },
    ],
  },

  // ------------------------------------------------------------- Kamboçya
  "kh-angkor": {
    name: "Angkor",
    city: "Siem Reap",
    location: "Siem Reap",
    description:
      "Yaklaşık dört yüz kilometrekareye yayılan Khmer İmparatorluğu'nun başkenti; yeryüzünün en büyük dinî anıtı Angkor Wat'ı ve Bayon'un yüz kulelerini içerir, hepsi devasa bir su şebekesiyle beslenirdi.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Angkor'u Güneydoğu Asya'nın en önemli arkeolojik alanlarından biri olarak tanıdı; dokuzuncu ile on beşinci yüzyıllar arasındaki Khmer başkentlerinin kalıntılarını barındırıyor.",
      },
      {
        question: "Kent ne kadar büyüktü?",
        answer:
          "Havadan lazer taraması, belki dörtte üç milyon insanı besleyen kanallar, yollar ve su haznelerinden oluşan düşük yoğunluklu bir kent yayılması haritaladı — dünyanın en büyük sanayi öncesi kenti olması akla yatkın.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Angkor Wat batıya bakar; bu bir Khmer tapınağı için alışılmadıktır ve çoğu zaman cenaze işleviyle açıklanır. Ta Prohm bilinçli olarak restore edilmeden, kısmen boğan incir ağaçlarının pençesinde bırakılmıştır.",
      },
    ],
  },

  "kh-preah-vihear": {
    name: "Preah Vihear Tapınağı",
    city: "Preah Vihear",
    location: "Preah Vihear",
    description:
      "Dângrêk sırtındaki bir yamaç boyunca 800 metrelik bir eksene dizilmiş on birinci yüzyıl Şiva tapınağı; Kamboçya ovasına 525 metre yükseklikten bakan bir uçurumda son bulur.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu Khmer mimarisinin olağanüstü bir başyapıtı olarak gösterdi; planının uzun, dar ve çarpıcı bir doğal alana verdiği yanıt bakımından istisnai.",
      },
      {
        question: "Neden anlaşmazlık konusu oldu?",
        answer:
          "Uluslararası Adalet Divanı 1962'de tapınağı Kamboçya'ya verdi ve 2013'te kararı yineledi. 2008'deki listelemesi sınırda silahlı çatışmaları tetikledi ve tapınak hasar gördü.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Alana Kamboçya tarafından dik bir dağ yoluyla ulaşılır ve erişim kısa sürede kapanabilir. Birbirini izleyen dört avlusu zirvedeki ana tapınağa doğru istikrarlı biçimde tırmanır.",
      },
    ],
  },

  // ---------------------------------------------------------------- Ürdün
  "jo-petra": {
    name: "Petra",
    city: "Vadi Musa",
    location: "Maan",
    description:
      "Nebatî kervan başkenti; gül rengi kumtaşı kayalıklara oyulmuş ve Siq denen, bir kilometreyi aşan dar bir boğazdan girilir — boğaz aniden Hazine'nin cephesine açılır.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO Petra'yı insanlığın en değerli kültür varlıklarından biri olarak tanımladı; Helenistik mimari ile doğu kaya oyma geleneğinin kaynaşması bakımından eşsiz.",
      },
      {
        question: "Bir çöl kenti nasıl ayakta kaldı?",
        answer:
          "Nebatîler ani selleri yakalayıp yıl boyu depolayan barajlar, sarnıçlar ve seramik borular kurdu; neredeyse çöl koşullarında belki yirmi bin kişiyi besliyordu.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Hazine bir hazine değil, bir mezar cephesidir; ad, gizli altına dair sonraki bir efsaneden gelir. Manastır'a çıkmak kayaya oyulmuş yaklaşık 800 basamak gerektirir ve çok daha tenhadır.",
      },
    ],
  },

  "jo-wadi-rum": {
    name: "Vadi Rum Koruma Alanı",
    city: "Vadi Rum",
    location: "Akabe",
    description:
      "Kızıl kumdan yükselen kumtaşı ve granit kütlelerinden oluşan, dar kanyonlar ve doğal kemerlerle yarılmış bir çöl; on iki bin yıla yayılan yaklaşık 25.000 kaya oymasını ve 20.000 yazıtı taşıyor.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "Vadi Rum, çöl yer şekilleri ve bölgedeki insan varlığı ile alfabetik yazının evrimini kaydeden kaya sanatı ile yazıtları için Karma alan olarak listelenmiştir.",
      },
      {
        question: "Tarihî önemi nedir?",
        answer:
          "T. E. Lawrence Arap İsyanı sırasında burada faaliyet gösterdi ve vadiyi Bilgeliğin Yedi Sütunu'nda anlattı. Manzara o günden bu yana sayısız filmde Mars'ın yerine geçti.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Ziyaretlerin çoğu yerel Bedeviler tarafından cip turu ya da kamp olarak düzenlenir. Gece ile gündüz arasındaki sıcaklık farkı serttir ve çöl geceleri ılık aylarda bile gerçekten soğuktur.",
      },
    ],
  },

  "jo-quseir-amra": {
    name: "Kusayr Amra",
    city: "Zerka",
    location: "Zerka",
    description:
      "Sekizinci yüzyıl başına ait bir Emevî çöl kalesi ve hamamı; iç mekânı figürlü fresklerle kaplı — av sahneleri, yıkananlar, zanaatkârlar ve gece göğüyle resmedilmiş bir kubbe.",
    interestingFacts: [
      {
        question: "Neden UNESCO listesine alındı?",
        answer:
          "UNESCO onu erken İslam sivil sanatının ve mimarisinin olağanüstü ölçüde iyi korunmuş bir örneği olarak gösterdi; eksiksiz resim programının günümüze ulaşması bakımından alışılmadık.",
      },
      {
        question: "Freskler neden şaşırtıcı?",
        answer:
          "İnsan ve hayvan figürleri içerirler; bu da erken İslam sanatının tasvirden kaçındığına dair basit varsayımları karmaşıklaştırır. Caldarium kubbesi, göklerin eğri bir yüzeye bilinen en eski tasvirlerinden birini taşır.",
      },
      {
        question: "Ziyaretçilerin bilmesi gerekenler",
        answer:
          "Yapı, Amman'ın yaklaşık 85 km doğusunda açık çölde tek başına durur ve genellikle diğer Emevî çöl kaleleriyle birlikte gezilir. Uzun süren bir koruma projesi resimleri sağlamlaştırıp temizledi.",
      },
    ],
  },
};
