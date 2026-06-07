import { Question, QuestionType } from "../../types";

export const chapter4Questions: Question[] = [
  // TRUE_FALSE (1 to 10)
  {
    id: "ch4_tf_1",
    index: 1,
    type: QuestionType.TRUE_FALSE,
    chapterId: 4,
    questionText: "İsimler; kişi, nesne, yer ya da kavramları gösterebilir ve isim öbeğinin merkezinde yer alabilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "İsim, isim öbeğinin merkezinde bulunabilen kişi, nesne, yer ya da kavram bildiren sözcük türüdür."
  },
  {
    id: "ch4_tf_2",
    index: 2,
    type: QuestionType.TRUE_FALSE,
    chapterId: 4,
    questionText: "Cümle, ayrıştırma ağacında yalnızca yaprak düğüm olarak temsil edilen tek bir kelime birimidir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Cümle, sözdizimsel analiz ve ayrıştırmanın temel dilsel birimlerinden biridir; yaprak düğümler genellikle gerçek kelime veya belirteçleri temsil eder."
  },
  {
    id: "ch4_tf_3",
    index: 3,
    type: QuestionType.TRUE_FALSE,
    chapterId: 4,
    questionText: "Sözdizim analizi, kelimeler arasındaki yapısal ilişkileri inceleyerek cümlenin sözdizimsel düzenini belirlemeye çalışır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Sözdizim analizi, cümledeki kelimelerin yapısal ilişkilerini ve düzenini ortaya koyan analiz aşamasıdır."
  },
  {
    id: "ch4_tf_4",
    index: 4,
    type: QuestionType.TRUE_FALSE,
    chapterId: 4,
    questionText: "Tümleç, yalnızca öznenin yerine kullanılan ve fiil öbeğinde hiçbir tamamlayıcı görevi olmayan sözcük türüdür.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Tümleç, cümlede anlamı tamamlayan öğedir; öznenin yerine kullanılan yapı zamirdir, tümleç değildir."
  },
  {
    id: "ch4_tf_5",
    index: 5,
    type: QuestionType.TRUE_FALSE,
    chapterId: 4,
    questionText: "Sözdizim, kelime gruplarının öbek, yan tümce, cümle ya da sözce oluşturacak biçimde nasıl düzenlendiğini açıklayan kurallar bütünüdür.",
    correctAnswer: "D",
    expectedAnswerDetail: "Sözdizim, kelimelerin anlamlı öbekler, yan tümceler, cümleler ve sözceler oluşturmak üzere düzenlenmesiyle ilgilenir."
  },
  {
    id: "ch4_tf_6",
    index: 6,
    type: QuestionType.TRUE_FALSE,
    chapterId: 4,
    questionText: "Nesne, cümlede her zaman eylemi gerçekleştiren öğedir ve özneyle aynı işlevi üstlenir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Nesne eylemden etkilenen veya eylemin yöneldiği öğedir; eylemi gerçekleştiren temel öğe ise öznedir."
  },
  {
    id: "ch4_tf_7",
    index: 7,
    type: QuestionType.TRUE_FALSE,
    chapterId: 4,
    questionText: "Fiil, eylem, oluş veya durum bildiren sözcüktür ve fiil öbeğinin merkezinde yer alabilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Fiil, fiil öbeğinin merkezinde bulunan ve eylem, oluş ya da durum bildiren sözcük türüdür."
  },
  {
    id: "ch4_tf_8",
    index: 8,
    type: QuestionType.TRUE_FALSE,
    chapterId: 4,
    questionText: "Sözlükçe, ayrıştırma sürecinde kelimelerin sözcük türü veya kullanım bilgisini içermez; yalnızca konuşma seslerinin frekans değerlerini saklar.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Sözlükçe, ayrıştırma sırasında kelimelerin tür, anlam ve kullanım bilgilerini sağlayan dilsel kaynaktır."
  },
  {
    id: "ch4_tf_9",
    index: 9,
    type: QuestionType.TRUE_FALSE,
    chapterId: 4,
    questionText: "Yineleme, dilbilgisi kurallarının kendi içinde tekrar uygulanarak daha uzun ve iç içe yapılar üretmesine olanak tanır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Yineleme, dilbilgisi kurallarının yeniden uygulanmasıyla daha uzun ve karmaşık yapılar üretilebilmesini sağlar."
  },
  {
    id: "ch4_tf_10",
    index: 10,
    type: QuestionType.TRUE_FALSE,
    chapterId: 4,
    questionText: "Yardımcı fiil, cümlede edat öbeğini başlatan sözcüktür ve zaman ya da kip bilgisini desteklemez.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Yardımcı fiil, fiil öbeğinde zaman, kip veya yapı bilgisini destekleyen unsurdur; edat öbeğini başlatan unsur edattır."
  },

  // FILL_BLANK (1 to 10)
  {
    id: "ch4_fill_1",
    index: 1,
    type: QuestionType.FILL_BLANK,
    chapterId: 4,
    questionText: "Bir cümlenin üretim kurallarıyla modellenmesini sağlayan, başlangıç sembolü, terminal, terminal olmayan semboller ve üretim kurallarını kullanan yapı __________ olarak adlandırılır.",
    correctAnswer: "Bağlamdan bağımsız dilbilgisi",
    expectedAnswerDetail: "Bağlamdan bağımsız dilbilgisi (CFG), cümlelerin üretim kurallarıyla modellenmesinde kullanılan temel biçimsel dilbilgisi yapısıdır."
  },
  {
    id: "ch4_fill_2",
    index: 2,
    type: QuestionType.FILL_BLANK,
    chapterId: 4,
    questionText: "Dilbilgisel üretim sürecinde artık başka sembollere genişletilemeyen ve genellikle gerçek kelimeleri temsil eden son birim __________ olarak adlandırılır.",
    correctAnswer: "Terminal sembol",
    expectedAnswerDetail: "Terminal semboller (Terminal Symbol) gerçek kelime ya da son birimleri temsil eder ve daha fazla genişletilmez."
  },
  {
    id: "ch4_fill_3",
    index: 3,
    type: QuestionType.FILL_BLANK,
    chapterId: 4,
    questionText: "Bir terminal olmayan sembolün hangi sembol dizisine dönüştürülebileceğini gösteren ifade __________ olarak adlandırılır.",
    correctAnswer: "Üretim kuralı",
    expectedAnswerDetail: "Üretim kuralı (Production Rule), terminal olmayan bir sembolün hangi sembollere açılacağını tanımlar."
  },
  {
    id: "ch4_fill_4",
    index: 4,
    type: QuestionType.FILL_BLANK,
    chapterId: 4,
    questionText: "Bir kelimenin kök, ek ve biçimsel bileşenlerini çözümlemeye odaklanan ayrıştırma türü __________ olarak adlandırılır.",
    correctAnswer: "Biçimbilimsel ayrıştırma",
    expectedAnswerDetail: "Biçimbilimsel ayrıştırma (Morphological Parsing), kelime içi yapıların kök ve ek düzeyinde çözümlenmesiyle ilgilidir."
  },
  {
    id: "ch4_fill_5",
    index: 5,
    type: QuestionType.FILL_BLANK,
    chapterId: 4,
    questionText: "Bir cümle için olası ayrıştırma ağaçları arasından geçerli yapıya ulaşma sürecinin arama problemi gibi ele alınması __________ yaklaşımıyla açıklanır.",
    correctAnswer: "Ağaç arama olarak ayrıştırma",
    expectedAnswerDetail: "Ağaç arama olarak ayrıştırma (Parsing as Tree Searching), olası ağaç yapıları arasında uygun yapıyı bulma problemi olarak modellenebilir."
  },
  {
    id: "ch4_fill_6",
    index: 6,
    type: QuestionType.FILL_BLANK,
    chapterId: 4,
    questionText: "Kök sembolden başlayarak daha küçük bileşenlere ve en sonunda kelimelere doğru ilerleyen ayrıştırıcı __________ olarak adlandırılır.",
    correctAnswer: "Yukarıdan aşağıya ayrıştırıcı",
    expectedAnswerDetail: "Yukarıdan aşağıya ayrıştırıcı (Top-Down Parser), kök yapıdan başlayarak alt yapılara ve kelimelere iner."
  },
  {
    id: "ch4_fill_7",
    index: 7,
    type: QuestionType.FILL_BLANK,
    chapterId: 4,
    questionText: "Gerçek kelimelerden başlayıp daha büyük öbeklere ve kök yapıya doğru ilerleyen ayrıştırıcı __________ olarak adlandırılır.",
    correctAnswer: "Aşağıdan yukarıya ayrıştırıcı",
    expectedAnswerDetail: "Aşağıdan yukarıya ayrıştırıcı (Bottom-Up Parser), gözlenen kelimelerden başlayarak daha büyük yapılara ulaşır."
  },
  {
    id: "ch4_fill_8",
    index: 8,
    type: QuestionType.FILL_BLANK,
    chapterId: 4,
    questionText: "Birden fazla geçerli ayrıştırma yapısı bulunduğunda, olasılık değerlerini kullanarak en uygun yapıyı seçmeye çalışan yaklaşım __________ olarak adlandırılır.",
    correctAnswer: "Olasılıksal ayrıştırma",
    expectedAnswerDetail: "Olasılıksal ayrıştırma (Probabilistic Parsing), alternatif ayrıştırmalar arasında olasılığa dayalı seçim yapar."
  },
  {
    id: "ch4_fill_9",
    index: 9,
    type: QuestionType.FILL_BLANK,
    chapterId: 4,
    questionText: "CFG (Bağlamdan Bağımsız Dilbilgisi) kurallarına olasılık değerleri ekleyerek ayrıştırma ağacı seçimini destekleyen model __________ olarak bilinir.",
    correctAnswer: "PCFG",
    expectedAnswerDetail: "PCFG (Olasılıksal Bağlamdan Bağımsız Dilbilgisi), CFG kurallarını olasılıklarla zenginleştirerek ayrıştırma kararlarını destekler."
  },
  {
    id: "ch4_fill_10",
    index: 10,
    type: QuestionType.FILL_BLANK,
    chapterId: 4,
    questionText: "Olasılıksal kurallar kullanılsa bile bazı sözdizimsel ve anlamsal ayrımların yeterince yakalanamaması __________ kapsamında tartışılır.",
    correctAnswer: "PCFG sınırlılıkları",
    expectedAnswerDetail: "PCFG sınırlılıkları (PCFG Limitations), olasılıksal CFG modellerinin tüm dilsel ayrımları yakalayamamasını ifade eder."
  },

  // MULTIPLE_CHOICE (1 to 10)
  {
    id: "ch4_mc_1",
    index: 1,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 4,
    questionText: "Sözlükselleştirilmiş ayrıştırmanın temel amacı aşağıdakilerden hangisidir?",
    options: [
      "A) Ayrıştırma kararlarında yalnızca kategori düzeyini değil, belirli kelimelerin ve baş kelimelerin etkisini de hesaba katmak.",
      "B) Bir cümledeki bütün kelimeleri alfabetik sıraya göre yeniden düzenlemek.",
      "C) Dilbilgisi kurallarını tamamen devre dışı bırakarak yalnızca ses bilgisine göre analiz yapmak.",
      "D) Her kelimeyi otomatik olarak isim kabul ederek ayrıştırma maliyetini azaltmak.",
      "E) Ayrıştırma ağacındaki tüm terminal olmayan sembolleri silerek yalnızca kelimeleri bırakmak."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Sözlükselleştirilmiş ayrıştırma, kategori düzeyindeki kuralları belirli kelime bilgileriyle zenginleştirir ve baş kelimelerin ayrıştırma üzerindeki etkisini dikkate alır."
  },
  {
    id: "ch4_mc_2",
    index: 2,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 4,
    questionText: "Bir öbek içindeki baş kelimeyi en doğru tanımlayan seçenek aşağıdakilerden hangisidir?",
    options: [
      "A) Cümlenin sonunda bulunan ve her zaman noktalama işaretinden hemen önce gelen kelimedir.",
      "B) Bir öbeğin sözdizimsel ve anlamsal özelliklerini büyük ölçüde belirleyen merkez sözcüktür.",
      "C) Ayrıştırma ağacında yalnızca kök düğümü temsil eden soyut semboldür.",
      "D) Sadece edat öbeklerinde kullanılan ve hiçbir zaman isim öbeğinde bulunmayan kelimedir.",
      "E) Bir cümlede anlam taşımayan ama biçimsel olarak zorunlu olan boş karakterdir."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Baş kelime, bir öbekte yapısal ve anlamsal yönü belirleyen merkez birimdir; örneğin bir fiil öbeğinde fiil, öbeğin temel yönünü belirleyebilir."
  },
  {
    id: "ch4_mc_3",
    index: 3,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 4,
    questionText: "Bir ayrıştırma ağacının olasılığını hesaplama fikri en çok hangi amaçla ilişkilidir?",
    options: [
      "A) Cümlenin bütün kelimelerini aynı sözcük türüne dönüştürmek.",
      "B) Ağaçtaki yaprak düğümleri silerek daha kısa bir cümle elde etmek.",
      "C) Birden fazla aday ayrıştırma ağacı arasında olasılık değerlerine göre daha uygun yapıyı seçmek.",
      "D) Sözlüksel bilgiyi tamamen dışlayarak yalnızca harf frekanslarına göre karar vermek.",
      "E) Ayrıştırma sürecinde cümledeki kelimelerin anlamını bilinçli olarak yok saymak."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Ağaç olasılığı, farklı aday ayrıştırma ağaçlarının olasılıksal olarak karşılaştırılmasını sağlar ve en olası yapının seçilmesine yardımcı olur."
  },
  {
    id: "ch4_mc_4",
    index: 4,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 4,
    questionText: "Bağımlılık ilişkisi kavramı aşağıdakilerden hangisini ifade eder?",
    options: [
      "A) Bir kelimenin yalnızca metindeki sıklığına göre anlam kazanmasını.",
      "B) Tüm kelimelerin cümlede birbirinden tamamen bağımsız biçimde yer almasını.",
      "C) Bir cümledeki her kelimenin aynı anda hem isim hem fiil olarak etiketlenmesini.",
      "D) Bir yöneten kelime ile ona bağlı kelime arasındaki yapısal bağlantıyı.",
      "E) Cümledeki noktalama işaretlerinin tamamının üretim kuralı olarak kabul edilmesini."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Bağımlılık ilişkisi, kelimeler arasında yöneten ve bağımlı öğe ilişkisini gösterir; bu ilişki cümledeki yapısal bağlantıların açıklanmasına yardım eder."
  },
  {
    id: "ch4_mc_5",
    index: 5,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 4,
    questionText: "Yapısal belirsizlik durumunu en iyi açıklayan seçenek aşağıdakilerden hangisidir?",
    options: [
      "A) Bir kelimenin derlemde hiç görülmemesi nedeniyle olasılığının sıfır olmasıdır.",
      "B) Bir cümlenin yalnızca tek bir sözdizimsel yapıya sahip olmasıdır.",
      "C) Bir dil modelinin yalnızca kelime köklerini tanımasıdır.",
      "D) Bir cümlede hiçbir öbeğin bulunmaması durumudur.",
      "E) Aynı cümlenin birden fazla geçerli ayrıştırma yapısıyla yorumlanabilmesidir."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Yapısal belirsizlik, aynı yüzey biçime sahip bir cümlenin birden fazla sözdizimsel yapı veya ayrıştırma ağacı ile açıklanabilmesi durumudur."
  },
  {
    id: "ch4_mc_6",
    index: 6,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 4,
    questionText: "Eklenme belirsizliği en çok hangi tür ayrıştırma problemiyle ilişkilidir?",
    options: [
      "A) Bir öbeğin hangi sözdizimsel yapıya bağlanacağının belirsiz olmasıyla.",
      "B) Bir cümledeki bütün kelimelerin yalnızca tek harften oluşmasıyla.",
      "C) Bir ayrıştırıcının yalnızca ses dalgalarını işlemesiyle.",
      "D) Her cümlenin zorunlu olarak emir yapısında kurulmasıyla.",
      "E) Dilbilgisi kurallarının hiçbir terminal sembol içermemesiyle."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Eklenme belirsizliği, özellikle edat öbekleri gibi yapıların hangi öbeğe bağlanacağı konusunda birden fazla olası çözüm bulunmasıyla ilgilidir."
  },
  {
    id: "ch4_mc_7",
    index: 7,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 4,
    questionText: "Geçerli dize kavramı aşağıdakilerden hangisini anlatır?",
    options: [
      "A) Rastgele seçilmiş ve herhangi bir dilbilgisi kuralıyla ilişkisi olmayan kelime dizisini.",
      "B) Bir dilin kurallarına göre kabul edilebilir olan kelime veya sembol dizisini.",
      "C) Yalnızca sayılardan oluşan ve doğal dil açısından yorumlanamayan veri parçasını.",
      "D) Ayrıştırma ağacında kök düğümden önce gelen görünmez sembolü.",
      "E) Her zaman anlamsal olarak yanlış olmak zorunda olan cümle biçimini."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Geçerli dize, ilgili dilbilgisi kuralları tarafından üretilebilen veya kabul edilebilen kelime ya da sembol dizisidir."
  },
  {
    id: "ch4_mc_8",
    index: 8,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 4,
    questionText: "Soyut anlam temsili hangi amaca daha yakındır?",
    options: [
      "A) Cümledeki kelimeleri sadece alfabetik olarak sıralamaya.",
      "B) Ayrıştırma ağacındaki tüm sözdizimsel ilişkileri görmezden gelmeye.",
      "C) Cümlenin yüzeysel kelime sırasından bağımsız daha soyut bir anlam yapısını göstermeye.",
      "D) Her kelimeyi yalnızca sesbilimsel biçimiyle temsil etmeye.",
      "E) Dilbilgisel kuralları olasılık değerleri olmadan rastgele uygulamaya."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Soyut anlam temsili, cümlenin yalnızca yüzeydeki kelime sırasına değil, daha genel ve soyut anlam ilişkilerine odaklanır."
  },
  {
    id: "ch4_mc_9",
    index: 9,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 4,
    questionText: "Dilbilgisel üretim kavramı aşağıdakilerden hangisini ifade eder?",
    options: [
      "A) Bir cümlenin yalnızca anlamsal olarak değil, ses düzeyinde de silinmesini.",
      "B) Bir ayrıştırma ağacının bütün olası yorumlarının yasaklanmasını.",
      "C) Bir kelimenin sözcük türünün hiçbir bağlam dikkate alınmadan atanmasını.",
      "D) Başlangıç sembolünden üretim kuralları aracılığıyla geçerli dil yapılarının oluşturulmasını.",
      "E) Bir öbeğin hangi yapıya bağlanacağının tamamen rastgele seçilmesini."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Dilbilgisel üretim, dilbilgisi kuralları kullanılarak başlangıç sembolünden geçerli cümle veya öbek yapıları oluşturma sürecidir."
  },
  {
    id: "ch4_mc_10",
    index: 10,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 4,
    questionText: "Sözdizimsel örüntü kavramını en iyi karşılayan açıklama hangisidir?",
    options: [
      "A) Bir cümlenin yalnızca kelime uzunluklarına göre sınıflandırılmasıdır.",
      "B) Kelimelerin hiçbir yapısal ilişki kurmadan art arda gelmesidir.",
      "C) Bir ayrıştırıcının yalnızca bilinmeyen kelimeleri işlemesidir.",
      "D) Bir cümledeki bütün kelimelerin eşit olasılıkla seçilmesidir.",
      "E) Özne, yüklem, nesne veya tümleç gibi öğelerin tekrar eden yapısal düzenidir."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Sözdizimsel örüntü, cümledeki öğelerin belirli yapısal düzenler içinde tekrarlanmasıdır; bu düzenler ayrıştırma ve cümle yapısı analizinde önemlidir."
  },

  // SHORT_ANSWER (1 to 10)
  {
    id: "ch4_sa_1",
    index: 1,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 4,
    questionText: "Sözdizim ve ayrıştırma ilişkisi: Sözdizim bilgisinin, bir cümlenin ayrıştırma ağacına dönüştürülmesindeki rolünü açıklayınız. Açıklamanızda kelime sırası, yapısal ilişki ve anlamdan bağımsız biçimsel çözümleme boyutlarına yer veriniz.",
    correctAnswer: "Sözdizim, kelimelerin öbek, yan tümce ve cümle oluşturacak biçimde hangi sırayla ve hangi ilişkilerle bir araya geldiğini belirleyen kurallar bütünüdür. Ayrıştırma ise bu kuralları kullanarak verilen bir cümlenin yapısal çözümlemesini üretir. Bir ayrıştırma ağacı, cümlenin en üst düzeyde bir bütün olarak nasıl kurulduğunu, daha sonra hangi alt öbeklere ayrıldığını ve en sonunda hangi kelimelere ulaşıldığını gösterir. Bu süreçte sistem, kelimelerin gerçek dünyadaki anlamını ayrıntılı olarak bilmek zorunda değildir; öncelikle kelime sırası, sözcük türü ve dilbilgisel kalıp gibi biçimsel ipuçlarını kullanır.",
    expectedAnswerDetail: "Sözdizim, kelimelerin öbek, yan tümce ve cümle oluşturacak biçimde hangi sırayla ve hangi ilişkilerle bir araya geldiğini belirleyen kurallar bütünüdür. Ayrıştırma ise bu kuralları kullanarak verilen bir cümlenin yapısal çözümlemesini üretir. Bir ayrıştırma ağacı, cümlenin en üst düzeyde bir bütün olarak nasıl kurulduğunu, daha sonra hangi alt öbeklere ayrıldığını ve en sonunda hangi kelimelere ulaşıldığını gösterir. Bu süreçte sistem, kelimelerin gerçek dünyadaki anlamını ayrıntılı olarak bilmek zorunda değildir; öncelikle kelime sırası, sözcük türü ve dilbilgisel kalıp gibi biçimsel ipuçlarını kullanır."
  },
  {
    id: "ch4_sa_2",
    index: 2,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 4,
    questionText: "Sözdizimsel kurallar ve örüntüler: Sözdizimsel kuralların ve yaygın sözdizimsel örüntülerin otomatik dil işleme sistemleri açısından önemini tartışınız. Yanıtınızda özne, yüklem, nesne, bağlaç ve sıfat sırası gibi yapılardan yararlanınız.",
    correctAnswer: "Sözdizimsel kurallar, bir dilde hangi kelime dizilişlerinin kabul edilebilir olduğunu belirler. İngilizce gibi dillerde cümleler çoğunlukla özne, yüklem ve nesne düzeniyle kurulur; bu nedenle otomatik dil işleme sistemleri bu örüntüleri kullanarak cümle yapısını tahmin edebilir. Sıfat sırası ise aynı ismi niteleyen birden fazla sıfatın belirli bir düzene göre kullanılmasını sağlar. Bu tür kurallar yalnızca dilbilgisel doğruluğu belirlemek için değil, aynı zamanda ayrıştırma sürecindeki arama alanını daraltmak için de önemlidir. Sistem tüm olası kelime kombinasyonlarını denemek yerine, bilinen örüntülerin dışındakileri eleyerek daha hızlı çözüm sağlar.",
    expectedAnswerDetail: "Sözdizimsel kurallar, bir dilde hangi kelime dizilişlerinin kabul edilebilir olduğunu belirler. İngilizce gibi dillerde cümleler çoğunlukla özne, yüklem ve nesne düzeniyle kurulur; bu nedenle otomatik dil işleme sistemleri bu örüntüleri kullanarak cümle yapısını tahmin edebilir. Sıfat sırası ise aynı ismi niteleyen birden fazla sıfatın belirli bir düzene göre kullanılmasını sağlar. Bu tür kurallar yalnızca dilbilgisel doğruluğu belirlemek için değil, aynı zamanda ayrıştırma sürecindeki arama alanını daraltmak için de önemlidir. Sistem tüm olası kelime kombinasyonlarını denemek yerine, bilinen örüntülerin dışındakileri eleyerek daha hızlı çözüm sağlar."
  },
  {
    id: "ch4_sa_3",
    index: 3,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 4,
    questionText: "Bileşen yapıları: Bileşen kavramını tanımlayınız ve isim öbeği, fiil öbeği ve edat öbeği gibi yapıların cümle ayrıştırmadaki işlevini açıklayınız.",
    correctAnswer: "Bileşen, cümle içinde tek bir yapısal birim gibi davranan kelime veya kelime grubudur. Bir bileşen, daha büyük bir cümlenin parçası olabilir ve kendi içinde daha küçük alt yapılara ayrılabilir. İsim öbeği, genellikle bir isim etrafında kurulur ve özne, nesne ya da tümleç görevinde kullanılabilir. Fiil öbeği, eylemi ve ona bağlı tamamlayıcıları içerir; cümlenin yüklem yapısının temelini oluşturur. Edat öbeği ise edat ve ona bağlı isim öbeğinden oluşur; yer, yön, kaynak veya ilişki gibi bilgileri ifade edebilir. Ayrıştırma sırasında bu öbeklerin doğru belirlenmesi, cümlenin hiyerarşik yapısını ortaya çıkarır.",
    expectedAnswerDetail: "Bileşen, cümle içinde tek bir yapısal birim gibi davranan kelime veya kelime grubudur. Bir bileşen, daha büyük bir cümlenin parçası olabilir ve kendi içinde daha küçük alt yapılara ayrılabilir. İsim öbeği, genellikle bir isim etrafında kurulur ve özne, nesne ya da tümleç görevinde kullanılabilir. Fiil öbeği, eylemi ve ona bağlı tamamlayıcıları içerir; cümlenin yüklem yapısının temelini oluşturur. Edat öbeği ise edat ve ona bağlı isim öbeğinden oluşur; yer, yön, kaynak veya ilişki gibi bilgileri ifade edebilir. Ayrıştırma sırasında bu öbeklerin doğru belirlenmesi, cümlenin hiyerarşik yapısını ortaya çıkarır."
  },
  {
    id: "ch4_sa_4",
    index: 4,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 4,
    questionText: "Sözlükçe ve fiil öbeği alt sınıflandırması: Fiil öbeği alt sınıflandırması ve sözlükçe bilgisinin ayrıştırma başarısını nasıl etkilediğini açıklayınız. Yanıtınızda fiillerin hangi tamamlayıcılarla kullanılabildiği konusuna değininiz.",
    correctAnswer: "Fiil öbeği alt sınıflandırması, bir fiilin hangi tür tamamlayıcılarla birlikte kullanılabileceğini gösteren sözdizimsel bilgidir. Bazı fiiller nesne ister (geçişli), bazıları edat öbeğiyle tamamlanır, bazıları ise tamamlayıcı almadan kullanılabilir. Sözlükçe, kelimelerin sözcük türünü, kullanım özelliklerini ve hangi yapılarla birlikte görülebileceğini içerdiği için ayrıştırıcıya rehberlik eder. Örneğin bir fiilin geçişli olduğu biliniyorsa, sistem fiilden sonra gelen isim öbeğini nesne olarak yorumlar. Böylece gereksiz aday ayrıştırma ağaçları azaltılır ve daha tutarlı sonuçlar elde edilir.",
    expectedAnswerDetail: "Fiil öbeği alt sınıflandırması, bir fiilin hangi tür tamamlayıcılarla birlikte kullanılabileceğini gösteren sözdizimsel bilgidir. Bazı fiiller nesne ister (geçişli), bazıları edat öbeğiyle tamamlanır, bazıları ise tamamlayıcı almadan kullanılabilir. Sözlükçe, kelimelerin sözcük türünü, kullanım özelliklerini ve hangi yapılarla birlikte görülebileceğini içerdiği için ayrıştırıcıya rehberlik eder. Örneğin bir fiilin geçişli olduğu biliniyorsa, sistem fiilden sonra gelen isim öbeğini nesne olarak yorumlar. Böylece gereksiz aday ayrıştırma ağaçları azaltılır ve daha tutarlı sonuçlar elde edilir."
  },
  {
    id: "ch4_sa_5",
    index: 5,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 4,
    questionText: "Yineleme ve dilbilgisi üretkenliği: Dilbilgisi kurallarında yineleme kavramını açıklayınız. Yinelemenin doğal dilde uzun ve iç içe geçmiş cümlelerin modellenmesi açısından neden önemli olduğunu tartışınız.",
    correctAnswer: "Yineleme, bir dilbilgisi kuralının kendi içinde tekrar uygulanabilmesi veya aynı türden yapıları yeniden üretebilmesidir. Doğal diller sınırlı sayıda kelime ve kuralla sonsuz sayıda cümle üretebildiği için yineleme oldukça önemlidir. Örneğin bir isim öbeği, başka bir edat öbeğiyle genişletilebilir; bu genişletilmiş yapı tekrar başka bir edat öbeğiyle birleşebilir. Böylece kısa bir ifade giderek daha uzun ve karmaşık hale gelir. Ayrıştırma açısından yineleme, cümlelerin yalnızca basit özne-yüklem-nesne yapılarıyla sınırlı olmadığını, iç içe geçmiş yan tümceler ve ardışık öbek yapılarını modellemeyi sağlar.",
    expectedAnswerDetail: "Yineleme, bir dilbilgisi kuralının kendi içinde tekrar uygulanabilmesi veya aynı türden yapıları yeniden üretebilmesidir. Doğal diller sınırlı sayıda kelime ve kuralla sonsuz sayıda cümle üretebildiği için yineleme oldukça önemlidir. Örneğin bir isim öbeği, başka bir edat öbeğiyle genişletilebilir; bu genişletilmiş yapı tekrar başka bir edat öbeğiyle birleşebilir. Böylece kısa bir ifade giderek daha uzun ve karmaşık hale gelir. Ayrıştırma açısından yineleme, cümlelerin yalnızca basit özne-yüklem-nesne yapılarıyla sınırlı olmadığını, iç içe geçmiş yan tümceler ve ardışık öbek yapılarını modellemeyi sağlar."
  },
  {
    id: "ch4_sa_6",
    index: 6,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 4,
    questionText: "Bağlamdan bağımsız dilbilgisi: CFG (Bağlamdan Bağımsız Dilbilgisi; Context-Free Grammar) yapısının temel bileşenlerini açıklayınız ve bu yapının cümle türetme sürecinde nasıl kullanıldığını örneklendiriniz.",
    correctAnswer: "CFG, cümleleri biçimsel üretim kurallarıyla modellemek için kullanılan temel bir dilbilgisi çerçevesidir. Temel bileşenleri başlangıç sembolü, terminal olmayan semboller, terminal semboller ve üretim kurallarıdır. Başlangıç sembolü genellikle tüm cümleyi (S) temsil eder. Terminal olmayan semboller, isim öbeği veya fiil öbeği gibi daha küçük yapılara ayrılabilen soyut kategorilerdir. Terminal semboller ise gerçek kelimelerdir. Üretim kuralları, bir sembolün hangi sembol dizisine dönüşebileceğini gösterir. Örneğin bir cümle, isim öbeği ve fiil öbeği biçiminde türetilebilir; isim öbeği de belirleyici ve isim olarak ayrılabilir.",
    expectedAnswerDetail: "CFG, cümleleri biçimsel üretim kurallarıyla modellemek için kullanılan temel bir dilbilgisi çerçevesidir. Temel bileşenleri başlangıç sembolü, terminal olmayan semboller, terminal semboller ve üretim kurallarıdır. Başlangıç sembolü genellikle tüm cümleyi (S) temsil eder. Terminal olmayan semboller, isim öbeği veya fiil öbeği gibi daha küçük yapılara ayrılabilen soyut kategorilerdir. Terminal semboller ise gerçek kelimelerdir. Üretim kuralları, bir sembolün hangi sembol dizisine dönüşebileceğini gösterir. Örneğin bir cümle, isim öbeği ve fiil öbeği biçiminde türetilebilir; isim öbeği de belirleyici ve isim olarak ayrılabilir."
  },
  {
    id: "ch4_sa_7",
    index: 7,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 4,
    questionText: "Ayrıştırma düzeyleri: Biçimbilimsel, sesbilimsel ve sözdizimsel ayrıştırma türlerini karşılaştırınız. Bu üç ayrıştırma düzeyinin farklı dilsel birimleri nasıl ele aldığını açıklayınız.",
    correctAnswer: "Biçimbilimsel ayrıştırma, kelimelerin iç yapısını inceler. Kök, ek, çoğul, zaman veya çekim gibi biçimsel özellikleri belirlemeye çalışır. Sesbilimsel ayrıştırma, dilin ses düzeyindeki yapısıyla ilgilenir; ses birimleri, telaffuz örüntüleri ve konuşma girdisinin sözcüklere bağlanması bu düzeyde önemlidir. Sözdizimsel ayrıştırma ise kelimelerin ve öbeklerin cümle içinde nasıl düzenlendiğini inceler. İsim öbeği, fiil öbeği, özne, nesne ve tümleç gibi yapıları belirleyerek cümlenin ağaç biçimindeki temsilini üretir. Bu üç düzey birbirini tamamlar.",
    expectedAnswerDetail: "Biçimbilimsel ayrıştırma, kelimelerin iç yapısını inceler. Kök, ek, çoğul, zaman veya çekim gibi biçimsel özellikleri belirlemeye çalışır. Sesbilimsel ayrıştırma, dilin ses düzeyindeki yapısıyla ilgilenir; ses birimleri, telaffuz örüntüleri ve konuşma girdisinin sözcüklere bağlanması bu düzeyde önemlidir. Sözdizimsel ayrıştırma ise kelimelerin ve öbeklerin cümle içinde nasıl düzenlendiğini inceler. İsim öbeği, fiil öbeği, özne, nesne ve tümleç gibi yapıları belirleyerek cümlenin ağaç biçimindeki temsilini üretir. Bu üç düzey birbirini tamamlar."
  },
  {
    id: "ch4_sa_8",
    index: 8,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 4,
    questionText: "Yukarıdan aşağıya ve aşağıdan yukarıya ayrıştırma: Yukarıdan aşağıya ayrıştırıcı ile aşağıdan yukarıya ayrıştırıcı yaklaşımlarını karşılaştırınız. Her iki yaklaşımın güçlü ve sınırlı yönlerini açıklayınız.",
    correctAnswer: "Yukarıdan aşağıya ayrıştırıcı, en üst düzey başlangıç sembolünden hareket eder ve üretim kurallarını uygulayarak gerçek kelimelere ulaşmaya çalışır. Bu yaklaşım, cümlenin genel dilbilgisel beklentisinden başladığı için kurallı ve hedef odaklıdır. Ancak bazen girişte bulunmayan yapılar için gereksiz aday ağaçlar üretebilir. Aşağıdan yukarıya ayrıştırıcı ise gerçek kelimelerden başlar ve bunları daha büyük öbeklere, sonunda da cümle düzeyindeki kök yapıya dönüştürmeye çalışır. Bu yaklaşım gözlenen girdiye doğrudan bağlıdır; ancak çok sayıda olası birleşim üretmesi nedeniyle arama maliyeti artabilir.",
    expectedAnswerDetail: "Yukarıdan aşağıya ayrıştırıcı, en üst düzey başlangıç sembolünden hareket eder ve üretim kurallarını uygulayarak gerçek kelimelere ulaşmaya çalışır. Bu yaklaşım, cümlenin genel dilbilgisel beklentisinden başladığı için kurallı ve hedef odaklıdır. Ancak bazen girişte bulunmayan yapılar için gereksiz aday ağaçlar üretebilir. Aşağıdan yukarıya ayrıştırıcı ise gerçek kelimelerden başlar ve bunları daha büyük öbeklere, sonunda da cümle düzeyindeki kök yapıya dönüştürmeye çalışır. Bu yaklaşım gözlenen girdiye doğrudan bağlıdır; ancak çok sayıda olası birleşim üretmesi nedeniyle arama maliyeti artabilir."
  },
  {
    id: "ch4_sa_9",
    index: 9,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 4,
    questionText: "Olasılıksal ayrıştırma ve PCFG: PCFG (Olasılıksal Bağlamdan Bağımsız Dilbilgisi; Probabilistic Context-Free Grammar) yaklaşımının ayrıştırma sürecine ne kattığını açıklayınız. Birden fazla olası ayrıştırma ağacı bulunduğunda olasılıkların nasıl kullanıldığını tartışınız.",
    correctAnswer: "PCFG, klasik CFG kurallarına olasılık değerleri ekleyen bir yaklaşımdır. Klasik CFG, bir cümlenin hangi kurallarla üretilebileceğini gösterir; fakat birden fazla geçerli ayrıştırma ağacı olduğunda hangisinin daha uygun olduğunu tek başına belirleyemez. PCFG bu noktada devreye girer. Her üretim kuralına bir olasılık atanır ve bir ayrıştırma ağacının toplam olasılığı, kullanılan kuralların olasılıkları çarpılarak hesaplanır. En yüksek olasılığa sahip ağaç, en olası ve doğru çözüm olarak seçilir. Bu yaklaşım özellikle yapısal belirsizlik durumlarında en uygun ağacın seçimi için kritik öneme sahiptir.",
    expectedAnswerDetail: "PCFG, klasik CFG kurallarına olasılık değerleri ekleyen bir yaklaşımdır. Klasik CFG, bir cümlenin hangi kurallarla üretilebileceğini gösterir; fakat birden fazla geçerli ayrıştırma ağacı olduğunda hangisinin daha uygun olduğunu tek başına belirleyemez. PCFG bu noktada devreye girer. Her üretim kuralına bir olasılık atanır ve bir ayrıştırma ağacının toplam olasılığı, kullanılan kuralların olasılıkları çarpılarak hesaplanır. En yüksek olasılığa sahip ağaç, en olası ve doğru çözüm olarak seçilir. Bu yaklaşım özellikle yapısal belirsizlik durumlarında en uygun ağacın seçimi için kritik öneme sahiptir."
  },
  {
    id: "ch4_sa_10",
    index: 10,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 4,
    questionText: "Sözlükselleştirilmiş ayrıştırma: Sözlükselleştirilmiş ayrıştırmanın klasik olasılıksal ayrıştırma yaklaşımlarındaki hangi eksikliği gidermeye çalıştığını açıklayınız. Yanıtınızda baş kelime ve sözlüksel olasılık kavramlarına yer veriniz.",
    correctAnswer: "Sözlükselleştirilmiş ayrıştırma, yalnızca soyut dilbilgisel kategorilere dayanan ayrıştırma yaklaşımlarının kelimeler arasındaki ilişkileri göz ardı etmesi sınırlılığını azaltmayı amaçlar. Klasik olasılıksal ayrıştırma, kuralların genel olasılıklarını kullanır; ancak belirli kelimelerin hangi yapılarla daha sık birlikte görüldüğünü yeterince dikkate almaz. Sözlükselleştirilmiş ayrıştırmada öbeklerin baş kelimesi önem kazanır. Baş kelime, bir öbeğin temel sözdizimsel ve anlamsal özelliklerini belirleyen merkez sözcüktür. Sözlüksel olasılık, belirli kelimelerin belirli yapılar içinde görülme olasılığını temsil eder; böylece kelimeye özgü kullanım bilgileriyle daha doğru bir ayrıştırma sağlanır.",
    expectedAnswerDetail: "Sözlükselleştirilmiş ayrıştırma, yalnızca soyut dilbilgisel kategorilere dayanan ayrıştırma yaklaşımlarının kelimeler arasındaki ilişkileri göz ardı etmesi sınırlılığını azaltmayı amaçlar. Klasik olasılıksal ayrıştırma, kuralların genel olasılıklarını kullanır; ancak belirli kelimelerin hangi yapılarla daha sık birlikte görüldüğünü yeterince dikkate almaz. Sözlükselleştirilmiş ayrıştırmada öbeklerin baş kelimesi önem kazanır. Baş kelime, bir öbeğin temel sözdizimsel ve anlamsal özelliklerini belirleyen merkez sözcüktür. Sözlüksel olasılık, belirli kelimelerin belirli yapılar içinde görülme olasılığını temsil eder; böylece kelimeye özgü kullanım bilgileriyle daha doğru bir ayrıştırma sağlanır."
  }
];
