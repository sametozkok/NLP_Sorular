import { Question, QuestionType } from "../../types";

export const chapter5Questions: Question[] = [
  // TRUE_FALSE (1 to 10)
  {
    id: "ch5_tf_1",
    index: 1,
    type: QuestionType.TRUE_FALSE,
    chapterId: 5,
    questionText: "Anlam temsili, doğal dildeki anlamın bilgisayar tarafından işlenebilir mantıksal, yapısal veya grafiksel biçimlere dönüştürülmesini amaçlar.",
    correctAnswer: "D",
    expectedAnswerDetail: "Anlam temsili (meaning representation), doğal dil ifadelerinin bilgisayar sistemlerinde yapısal ve biçimsel olarak gösterilmesini sağlar."
  },
  {
    id: "ch5_tf_2",
    index: 2,
    type: QuestionType.TRUE_FALSE,
    chapterId: 5,
    questionText: "Anlamsal işleme yalnızca kelimelerin yüzey biçimlerini karşılaştırır; bağlam, dünya bilgisi ve gömülü anlam gibi unsurlardan yararlanmaz.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Anlamsal işleme, yüzeysel kelime eşleme yerine, kelimelerin taşıdığı bağlam, kavramsal ilişkiler ve dünya bilgisi gibi derin unsurlarla ilgilenir."
  },
  {
    id: "ch5_tf_3",
    index: 3,
    type: QuestionType.TRUE_FALSE,
    chapterId: 5,
    questionText: "KB (Bilgi Tabanı; Knowledge Base) ve Soru Yanıtlama (Q&A) Sistemleri, sohbet robotlarında bilgiye dayalı yanıtların üretilmesine destek olabilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Bilgi tabanları ve soru yanıtlama sistemleri, sohbet robotlarının olgusal verilere dayalı ve anlamsal olarak tutarlı cevaplar üretmesini sağlar."
  },
  {
    id: "ch5_tf_4",
    index: 4,
    type: QuestionType.TRUE_FALSE,
    chapterId: 5,
    questionText: "FOPC (Birinci Derece Yüklem Mantığı), anlamı etiketli yönlü grafiklerdeki düğüm ve yaylarla temsil ettiği için temelde semantik ağla aynı gösterim biçimidir.",
    correctAnswer: "Y", // wait, "FOPC ..., temelde semantik ağla aynı gösterim biçimidir." - Bu "Y" olmalı çünkü FOPC sembolik mantıksal formüldür, Semantik ağlar ise graf tabanlıdır. Şık "Y" olmalı. Teferruatı ve doğruluğu kontrol edelim.
    expectedAnswerDetail: "FOPC sembolik mantık formüllerini kullanır; semantik ağlar ise düğüm ve yaylara dayanan grafiksel bir gösterim modelidir, yapısal olarak farklıdırlar. (Cevap: Y)"
  },
  {
    id: "ch5_tf_5",
    index: 5,
    type: QuestionType.TRUE_FALSE,
    chapterId: 5,
    questionText: "Bir yüklem, bir nesnenin özelliğini veya nesneler arasındaki ilişkiyi ifade ederek FOPC temelli anlam gösteriminde merkezi rol oynar.",
    correctAnswer: "D",
    expectedAnswerDetail: "FOPC'de yüklemler (predicates) nesnelerin niteliklerini veya nesneler arası anlamsal ilişkileri belirten temel unsurlardır."
  },
  {
    id: "ch5_tf_6",
    index: 6,
    type: QuestionType.TRUE_FALSE,
    chapterId: 5,
    questionText: "Semantik ağlar, kavramlar arasındaki ilişkileri göstermek yerine yalnızca kelimelerin alfabetik olarak sıralandığı düz metin listeleridir.",
    correctAnswer: "Y", // "Yalnızca kelimelerin alfabetik sıralandığı düz metin listeleridir." -> YANLIŞ. O halde correctAnswer "Y"
    expectedAnswerDetail: "Semantik ağlar, kavramları hiyerarşik ve ilişkisel olarak düğümler ve yönlü bağlar şeklinde gösteren grafik yapılardır."
  },
  {
    id: "ch5_tf_7",
    index: 7,
    type: QuestionType.TRUE_FALSE,
    chapterId: 5,
    questionText: "Etiketli yönlü grafik, kavramların düğümlerle ve kavramlar arası ilişkilerin adlandırılmış yönlü bağlantılarla gösterilmesine olanak tanır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Etiketli yönlü grafikler semantik ağlarda düğümleri kavram, bağlantı çizgilerini ise ilişkiler (is-a, has-a vs.) olarak temsil etmek için kullanılır."
  },
  {
    id: "ch5_tf_8",
    index: 8,
    type: QuestionType.TRUE_FALSE,
    chapterId: 5,
    questionText: "CD (Kavramsal Bağımlılık; Conceptual Dependency), cümle anlamını akıl yürütme için kullanışlı olacak şekilde temsil etmeye çalışır ve yalnızca özgün dildeki kelime sırasını korumaya odaklanır.",
    correctAnswer: "Y", // "CD ... yalnızca özgün dildeki kelime sırasını korumaya odaklanır" -> YANLIŞ. correctAnswer "Y"
    expectedAnswerDetail: "Kavramsal Bağımlılık (CD), dili temsil ederken yüzeysel kelime sırasına bağlı kalmaz; dilden bağımsız anlamsal atomlara odaklanır."
  },
  {
    id: "ch5_tf_9",
    index: 9,
    type: QuestionType.TRUE_FALSE,
    chapterId: 5,
    questionText: "Anlamsal işleme, mevcut bilgiye dayanarak bilinmeyen olgular hakkında çıkarım yapılmasına ve bir ifadenin doğruluğunun sorgulanmasına katkı sağlayabilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Anlamsal çözümleme, bilgi temsil yapısı üzerinden akıl yürütmeye ve yeni çıkarımlar yapmaya olanak sunar."
  },
  {
    id: "ch5_tf_10",
    index: 10,
    type: QuestionType.TRUE_FALSE,
    chapterId: 5,
    questionText: "Q&A System (Soru Yanıtlama Sistemi), kullanıcının sorusunu anlamlandırmadan yalnızca rastgele cümle üretimi yaparsa bilgiye dayalı yanıt üretmiş sayılır.",
    correctAnswer: "Y", // "rastgele cümle üretimi yaparsa bilgiye dayalı yanıt üretmiş sayılır." -> YANLIŞ. correctAnswer "Y"
    expectedAnswerDetail: "Bilgiye dayalı (knowledge-based) bir soru yanıtlama sisteminin, soruyu ve bilgiyi doğru eşleştirip anlamsal analiz yapması gerekir; rastgele üretim bilgiye dayalı sayılmaz."
  },

  // FILL_BLANK (1 to 10)
  {
    id: "ch5_fill_1",
    index: 1,
    type: QuestionType.FILL_BLANK,
    chapterId: 5,
    questionText: "Cümledeki anlamsal ilişkileri, örneğin eylemi gerçekleştireni (agent), eylemden etkileneni veya eylemde kullanılan nesneyi tanımlayan kavramlar __________ olarak adlandırılır.",
    correctAnswer: "Durum rolleri",
    expectedAnswerDetail: "Durum rolleri (Case Roles), Fillmore kuramında cümledeki öğelerin fiille kurduğu evrensel anlamsal rollerdir."
  },
  {
    id: "ch5_fill_2",
    index: 2,
    type: QuestionType.FILL_BLANK,
    chapterId: 5,
    questionText: "Bir fiilin veya yüklemin cümle kurabilmek için zorunlu veya isteğe bağlı olarak ihtiyaç duyduğu anlamsal rollerin bütünü __________ olarak bilinir.",
    correctAnswer: "Durum çerçevesi",
    expectedAnswerDetail: "Durum çerçevesi (Case Frame), belirli bir fiile veya yükleme bağlı anlamsal rollerin yapısal düzenini ifade eder."
  },
  {
    id: "ch5_fill_3",
    index: 3,
    type: QuestionType.FILL_BLANK,
    chapterId: 5,
    questionText: "Yüklemlerin hangi argümanları, hangi anlamsal kısıtlamalar altında kabul edebileceğini belirleyen kural yapısı __________ olarak ifade edilir.",
    correctAnswer: "Seçimsel kısıtlama",
    expectedAnswerDetail: "Seçimsel kısıtlama (Selectional Restriction), belirli anlamsal rollerin hangi niteliklere sahip nesnelerce doldurulabileceğini kısıtlar."
  },
  {
    id: "ch5_fill_4",
    index: 4,
    type: QuestionType.FILL_BLANK,
    chapterId: 5,
    questionText: "Bir cümle veya ifadenin doğruluğunu, gerçek dünyadaki veya bilgi tabanındaki olgularla eşleşip eşleşmediğini denetleme yeteneği __________ olarak adlandırılır.",
    correctAnswer: "Doğrulanabilirlik",
    expectedAnswerDetail: "Doğrulanabilirlik (Verifiability), anlam temsilinin doğruluğunu sorgulama kapasitesidir."
  },
  {
    id: "ch5_fill_5",
    index: 5,
    type: QuestionType.FILL_BLANK,
    chapterId: 5,
    questionText: "Doğal dildeki farklı kelimelerin veya cümle yapılarının aynı anlama gelmesi durumunda, bu anlamların tek bir ortak gösterim altında birleştirilmesi sürecine __________ adı verilir.",
    correctAnswer: "Kanonik biçim",
    expectedAnswerDetail: "Kanonik biçim (Canonical Form), farklı yüzey yapıdaki eşanlamlı cümleleri aynı soyut semantik gösterimde birleştirir."
  },
  {
    id: "ch5_fill_6",
    index: 6,
    type: QuestionType.FILL_BLANK,
    chapterId: 5,
    questionText: "Anlam temsilinin, dilde açıkça ifade edilmeyen ancak mantıksal olarak çıkarılabilecek dolaylı bilgileri elde edebilme gücüne __________ denir.",
    correctAnswer: "Çıkarım",
    expectedAnswerDetail: "Çıkarım (Inference) kapasitesi, anlam temsilinden yeni ve dilde açıkça yazmayan bilgileri derive etmeye yarar."
  },
  {
    id: "ch5_fill_7",
    index: 7,
    type: QuestionType.FILL_BLANK,
    chapterId: 5,
    questionText: "Doğal dil ifadesinin kendisinde bulunmayan, ancak ifadenin doğru yorumlanabilmesi için gerekli olan genel insanlık ve çevre bilgisi __________ olarak adlandırılır.",
    correctAnswer: "Dünya bilgisi",
    expectedAnswerDetail: "Dünya bilgisi (World Knowledge / Common Sense), dilde tam söylenmese de insanların sahip olduğu genel mantık ve çevre bilgisidir."
  },
  {
    id: "ch5_fill_8",
    index: 8,
    type: QuestionType.FILL_BLANK,
    chapterId: 5,
    questionText: "Yazılı veya sözlü girdilerden yola çıkarak bilgisayarın kullanabileceği bir anlam gösterimi oluşturma ve bu gösterimi yönetme işlemine __________ adı verilir.",
    correctAnswer: "Anlam analizi",
    expectedAnswerDetail: "Anlam analizi (Semantic Analysis), sözel girdilerden soyut anlamsal gösterimler oluşturup bunları işlemektir."
  },
  {
    id: "ch5_fill_9",
    index: 9,
    type: QuestionType.FILL_BLANK,
    chapterId: 5,
    questionText: "Cümledeki bir fiilin anlamsal olarak yüklendiği zorunlu öznitelikleri ve argüman sayısını biçimselleştiren şema __________ olarak bilinir.",
    correctAnswer: "Yüklem-argüman yapısı",
    expectedAnswerDetail: "Yüklem-argüman yapısı (Predicate-Argument Structure), yüklemin argüman ilişkilerini temsil eder."
  },
  {
    id: "ch5_fill_10",
    index: 10,
    type: QuestionType.FILL_BLANK,
    chapterId: 5,
    questionText: "Linguistics alanında, bir eylemi fiziksel olarak gerçekleştiren, irade sahibi canlı veya aktif varlığın üstlendiği anlamsal rol __________ olarak adlandırılır.",
    correctAnswer: "Etmen",
    expectedAnswerDetail: "Etmen (Agent) rolü, Fillmore kuramına göre eylemi doğrudan ve iradeli biçimde başlatan aktif varlığı gösterir."
  },

  // MULTIPLE_CHOICE (1 to 10)
  {
    id: "ch5_mc_1",
    index: 1,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 5,
    questionText: "Durum rolü (Case Role) kavramı için aşağıdaki ifadelerden hangisi en uygundur?",
    options: [
      "A) Bir cümledeki öğenin fiille kurduğu anlamsal ilişkiyi, örneğin etmen, araç veya tema işlevini gösterir.",
      "B) Cümle içindeki kelimelerin sadece harf sırasını belirleyen dil kurallarını ifade eder.",
      "C) Bir ayrıştırma ağacında cümle sonuna yerleştirilen noktalama işaretinin sözdizimsel türüdür.",
      "D) Yalnızca ingilizce edat öbeklerinde kullanılan ve isim öbeklerini dışlayan bir etiket türüdür.",
      "E) Kelimeleri sadece hece parçalarına ayırarak sesbilimsel analiz yapan yöntemdir."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Durum rolü (Case Role), Fillmore'un durumlar kuramında bir kelimenin fiille kurduğu evrensel ve anlamsal rol ilişkisini (etmen, araç, alıcı, tema vs.) temsil eder."
  },
  {
    id: "ch5_mc_2",
    index: 2,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 5,
    questionText: "Durum çerçevesi (Case Frame) kavramını en doğru açıklayan seçenek hangisidir?",
    options: [
      "A) Bir ayrıştırma ağacında kullanılan bütün terminal olmayan sembollerin listesidir.",
      "B) Bir fiilin anlamlı bir yapı kurması için gerektirdiği zorunlu ve isteğe bağlı anlamsal rollerin düzenidir.",
      "C) Sadece kural tabanlı sistemlerde kelimeleri alfabetik düzene yerleştiren veritabanıdır.",
      "D) Doğal dil cümlelerini sadece ses frekanslarına bölerek inceleyen yapıdır.",
      "E) Bir dilde bulunabilecek bütün isim öbeklerini bir araya getiren sözlüktür."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Durum çerçevesi (Case Frame), belirli bir yüklem veya fiilin anlamını tamamlamak adına ihtiyaç duyduğu anlamsal rollerin ve argüman yapısının şematik gösterimidir."
  },
  {
    id: "ch5_mc_3",
    index: 3,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 5,
    questionText: "Seçimsel kısıtlama (Selectional Restriction) hangi amaçla kullanılır?",
    options: [
      "A) Bir kelimenin sadece sözdizimsel düzeyde kaç harfe sahip olması gerektiğini kısıtlamak için.",
      "B) Bütün dillerde cümlelerin yalnızca beş kelimeyle sınırlı kalmasını zorunlu kılmak için.",
      "C) Belirli anlamsal rollerin hangi tür varlıklarla doldurulabileceğini sınırlamak için.",
      "D) Bir kelimenin sesbilimsel analizi sırasında telaffuz biçimlerini tamamen yasaklamak için.",
      "E) Bilgi tabanlarında yalnızca doğru bilgilerin saklanmasını kurala bağlamak için."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Seçimsel kısıtlama (Selectional Restriction), bir eylemin anlamsal argümanlarına getirilen kısıtlamalardır; örneğin 'yemek yemek' eyleminde nesne rolünün her zaman 'yenilebilir bir şey' olması kısıtı gibi."
  },
  {
    id: "ch5_mc_4",
    index: 4,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 5,
    questionText: "Etmen (Agent) rolü için aşağıdaki ifadelerden hangisi doğrudur?",
    options: [
      "A) Eylemi her zaman cümlede en son kelime olarak temsil eden pasif ögedir.",
      "B) Sadece cansız nesnelerin ve doğa olaylarının cümledeki sözdizimsel görevidir.",
      "C) Hiçbir zaman isim öbekleriyle gösterilemeyen soyut bir mantık sembolüdür.",
      "D) Eylemi başlatan veya gerçekleştiren varlığı ifade eder; ancak yüzeyde her zaman özne olmak zorunda değildir.",
      "E) Yalnızca edat öbeği içinde bulunabilen tamamlayıcı bir sözcük türüdür."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Etmen (Agent) rolü, cümlede eylemi veya süreci iradeli olarak başlatan canlı ya da aktif unsurdur; edilgen cümlelerde özne konumunda olmayabilir."
  },
  {
    id: "ch5_mc_5",
    index: 5,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 5,
    questionText: "Araç (Instrument) rolünün anlam temsili açısından temel işlevi hangisidir?",
    options: [
      "A) Eylemin gerçekleştirilme zamanını saniye düzeyinde kesin olarak bildirmektir.",
      "B) Bir cümlenin soru yapısında kurulmasını zorunlu kılmaktır.",
      "C) Her zaman sadece canlı ve iradeli varlıkların eylemini başlatmaktır.",
      "D) Bir cümledeki bütün fiil öbeklerini tamamen ortadan kaldırmaktır.",
      "E) Eylemin gerçekleştirilmesinde kullanılan çoğunlukla cansız varlığı veya aracı ifade eder."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Araç (Instrument) rolü, eylemin yapılması sırasında doğrudan veya dolaylı olarak kullanılan cansız nesne, kuvvet ya da aracı temsil eder."
  },
  {
    id: "ch5_mc_6",
    index: 6,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 5,
    questionText: "Teta rolü (Theta Role) kavramı aşağıdaki ifadelerden hangisiyle en yakından ilişkilidir?",
    options: [
      "A) Bir fiilin gerektirdiği sözdizimsel argüman yapısının biçimsel olarak temsil edilmesiyle.",
      "B) Her kelimenin sesbilimsel olarak alfabetik düzene göre okunmasıyla.",
      "C) İsim öbeklerinin sadece cümlenin başında özne olarak etiketlenmesiyle.",
      "D) Belgedeki bütün kelimelerin olasılık değerlerini bağımsız olarak ölçmekle.",
      "E) Bilgisayar sistemlerinin veri tabanlarında yalnızca grafik yapı kullanmasıyla."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Teta rolü (Theta Role), üretken üretici dilbilgisinde yüklemin argümanlarına atadığı anlamsal rollerin biçimsel ve kavramsal temsilidir."
  },
  {
    id: "ch5_mc_7",
    index: 7,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 5,
    questionText: "FOPC (Birinci Derece Yüklem Mantığı; First-Order Predicate Calculus) temsil şeması için aşağıdaki ifadelerden hangisi en uygundur?",
    options: [
      "A) Doğal dil cümlelerini hiçbir mantıksal kural olmadan tamamen rasgele sembollerle gösterir.",
      "B) Cümle veya sözce anlamını terimler, yüklemler, bağlayıcılar ve niceleyiciler aracılığıyla biçimsel olarak temsil eder.",
      "C) Sadece konuşma seslerinin frekans değerlerini ve kelime sıklığını hesaplayan istatistiksel modeldir.",
      "D) Bir cümlenin hiyerarşik sözdizim ağacı yerine sadece tek satırlık kelime listesini saklar.",
      "E) Dilbilgisi kurallarını devre dışı bırakarak sadece sözcüklerin uzunluklarını ölçen araçtır."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "FOPC (Birinci Derece Yüklem Mantığı), nesneleri, özellikleri ve ilişkileri matematiksel ve mantıksal bir formda temsil etmeye yarayan yaygın bir sembolik anlam gösterim modelidir."
  },
  {
    id: "ch5_mc_8",
    index: 8,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 5,
    questionText: "Niceleyici (Quantifier) kavramı anlam temsilinde hangi işlevi yerine getirir?",
    options: [
      "A) Cümledeki kelimelerin sözcük türünü istatistiksel olarak tahmin etmeye.",
      "B) Sadece sayı içeren kelimeleri cümle dışına çıkarmaya.",
      "C) Nesneler üzerinde “tüm” veya “bazı” gibi genelleme ve varlık bildiren mantıksal kapsam kurar.",
      "D) Bir dildeki her cümlenin eşit uzunluğa sahip olmasını kısıtlamaya.",
      "E) Bilgi tabanlarındaki yüklemlerin tamamını silerek sadece terimleri bırakmaya."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Niceleyiciler (Quantifiers: ∀ - Evrensel/Tüm, ∃ - Varlıksal/Bazı), FOPC'de belirli nesne kümeleri üzerinde mantıksal kapsam kurmayı ve nicel ilişkileri temsil etmeyi sağlar."
  },
  {
    id: "ch5_mc_9",
    index: 9,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 5,
    questionText: "Yüklem-argüman yapısı (Predicate-Argument Structure) için en doğru açıklama hangisidir?",
    options: [
      "A) Yalnızca noktalama işaretlerinin hangi kelimelerle yan yana gelebileceğini listeleyen kuraldır.",
      "B) Bir dilde eylem bildirmeyen cümlelerin hiçbir zaman kurulamayacağını söyleyen görüştür.",
      "C) Cümleleri sadece biçimbilimsel kök ve ek düzeyine ayırarak inceleyen sistemdir.",
      "D) Eylem, olay veya ilişkileri yüklemle; bu yüklemi tamamlayan kişi, nesne ya da yer gibi öğeleri argümanlarla temsil eder.",
      "E) Kelime tahmini yaparken sadece unigram olasılık değerlerini hesaplayan yapıdır."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Yüklem-argüman yapısı, bir süreç veya eylemi (yüklem) ve onunla doğrudan ilgili kişi, nesne, yer veya durum gibi yapı taşlarını (argüman) anlamsal bir ilişki içinde gösterir."
  },
  {
    id: "ch5_mc_10",
    index: 10,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 5,
    questionText: "Isa yüklemi (Isa Predicate) ile AKO (Bir Türüdür Yüklemi; A Kind Of Predicate) arasındaki ayrımı en iyi açıklayan seçenek hangisidir?",
    options: [
      "A) Isa yüklemi sadece fiil öbeklerinde kullanılır; AKO ise yalnızca isim öbeklerinin ekidir.",
      "B) İki yüklem yapısı da dilde hiçbir anlam taşımayan ama konuşma sesini temsil eden birimlerdir.",
      "C) Isa yüklemi her zaman cümlenin en son kelimesiyle, AKO ise en baştaki özneyle eşleşmek zorundadır.",
      "D) Hiçbir dilsel fark yoktur, ikisi de semantik ağlarda sadece unigram olasılığıyla eşdeğerdir.",
      "E) Isa yüklemi (Isa Predicate) bir varlığın bir sınıfa ait olduğunu, AKO (Bir Türüdür Yüklemi; A Kind Of Predicate) ise bir kavramın başka bir kavramın türü olduğunu gösterir."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Semantik ağlarda 'Isa' (is-a) bireysel bir üyenin bir sınıfa olan aidiyetini (örn: Jack is-a Student) belirtirken, 'AKO' (a-kind-of) alt sınıf-üst sınıf ilişkisini (örn: Student a-kind-of Person) tanımlar."
  },

  // SHORT_ANSWER (1 to 10)
  {
    id: "ch5_sa_1",
    index: 1,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 5,
    questionText: "Anlam ve Anlam Temsili: Bir doğal dil sisteminde anlam temsili neden yalnızca kelimelerin yüzeysel anlamlarını saklamaktan ibaret değildir? Semantik işleme açısından açıklayınız.",
    correctAnswer: "Doğal dillerdeki kelimelerin anlamları bağlama, kelime sırasına ve cümleyi oluşturan diğer öğelerin ilişkilerine göre değişebilir. Bu nedenle, sadece yüzeysel bir sözlük anlamı saklamak bilgisayarın cümlenin asıl amacını kavramasını sağlayamaz. Semantik işleme, bu kelimelerin cümle içindeki eylem ve olaylarla nasıl bir ağ kurduğunu, kimin neyi yaptığını ve eylemlerin koşullarını çözümlemeyi amaçlar. Böylece bilgisayar, dildeki doğrudan belirtilmemiş derin gerçekleri anlayabilir ve mantıklı çıkarımlar geliştirebilir.",
    expectedAnswerDetail: "Doğal dillerdeki kelimelerin anlamları bağlama, kelime sırasına ve cümleyi oluşturan diğer öğelerin ilişkilerine göre değişebilir. Bu nedenle, sadece yüzeysel bir sözlük anlamı saklamak bilgisayarın cümlenin asıl amacını kavramasını sağlayamaz. Semantik işleme, bu kelimelerin cümle içindeki eylem ve olaylarla nasıl bir ağ kurduğunu, kimin neyi yaptığını ve eylemlerin koşullarını çözümlemeyi amaçlar. Böylece bilgisayar, dildeki doğrudan belirtilmemiş derin gerçekleri anlayabilir ve mantıklı çıkarımlar geliştirebilir."
  },
  {
    id: "ch5_sa_2",
    index: 2,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 5,
    questionText: "Ortak Anlam Temsili Yöntemleri: FOPC (Birinci Derece Yüklem Mantığı; First-Order Predicate Calculus), semantik ağ, CDD (Kavramsal Bağımlılık Diyagramı; Conceptual Dependency Diagram) ve çerçeve tabanlı temsil yaklaşımlarını anlamı gösterme biçimleri açısından karşılaştırınız.",
    correctAnswer: "Birinci Derece Yüklem Mantığı (FOPC), anlamı sembolik, matematiksel ve kurallı formüllerle gösterir. Semantik ağlar, kavramları düğümler ve aralarındaki ilişkileri yönlü çizgilerle temsil eden grafik yapılardır. Kavramsal Bağımlılık (CD), dili yüzeysel yapısından kurtararak dilden bağımsız anlamsal atomlara ve temel eylemlere (TRANS, PTRANS vb.) indirger. Çerçeve tabanlı gösterimlerde ise bilgiler, belirli durumlar veya nesneler etrafında 'boşluklar' (slots) ve bunlara atanan değerler biçiminde yapılandırılmış nesne-merkezli şablonlar olarak saklanır.",
    expectedAnswerDetail: "Birinci Derece Yüklem Mantığı (FOPC), anlamı sembolik, matematiksel ve kurallı formüllerle gösterir. Semantik ağlar, kavramları düğümler ve aralarındaki ilişkileri yönlü çizgilerle temsil eden grafik yapılardır. Kavramsal Bağımlılık (CD), dili yüzeysel yapısından kurtararak dilden bağımsız anlamsal atomlara ve temel eylemlere (TRANS, PTRANS vb.) indirger. Çerçeve tabanlı gösterimlerde ise bilgiler, belirli durumlar veya nesneler etrafında 'boşluklar' (slots) ve bunlara atanan değerler biçiminde yapılandırılmış nesne-merkezli şablonlar olarak saklanır."
  },
  {
    id: "ch5_sa_3",
    index: 3,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 5,
    questionText: "Semantik işleme ve Bilgiye Dayalı Yanıt: Semantik işleme, bir soru yanıtlama sisteminin yalnızca anahtar kelime eşleştirmesi yapmasından nasıl ayrılır? Örnek bir kullanım senaryosu üzerinden açıklayınız.",
    correctAnswer: "Anahtar kelime eşleştirme sistemleri, sorudaki kelimelerin geçtiği belgeleri bulur ancak kelimelerin cümledeki rollerine duyarsızdır. Örneğin, 'Kedi fareyi kovaladı' cümlesi ile 'Fare kediyi kovaladı' cümlesi aynı kelimeleri içerir ve anahtar kelime eşlemede aynı çıkar. Ancak semantik işleme, eylemi kimin gerçekleştirdiğini (etmen) ve eylemden kimin etkilendiğini belirler. Soru yanıtlama sistemi 'Kimi kovaladı?' sorusuna yanıt ararken, bu rolleri çözerek 'fareyi' veya 'kediyi' şeklinde doğru ve anlamsal bilgiye dayalı yanıt üretir.",
    expectedAnswerDetail: "Anahtar kelime eşleştirme sistemleri, sorudaki kelimelerin geçtiği belgeleri bulur ancak kelimelerin cümledeki rollerine duyarsızdır. Örneğin, 'Kedi fareyi kovaladı' cümlesi ile 'Fare kediyi kovaladı' cümlesi aynı kelimeleri içerir ve anahtar kelime eşlemede aynı çıkar. Ancak semantik işleme, eylemi kimin gerçekleştirdiğini (etmen) ve eylemden kimin etkilendiğini belirler. Soru yanıtlama sistemi 'Kimi kovaladı?' sorusuna yanıt ararken, bu rolleri çözerek 'fareyi' veya 'kediyi' şeklinde doğru ve anlamsal bilgiye dayalı yanıt üretir."
  },
  {
    id: "ch5_sa_4",
    index: 4,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 5,
    questionText: "Doğrulanabilirlik ve Doğruluk Koşulları: Doğrulanabilirlik kavramı, anlam temsillerinin değerlendirilmesinde neden önemlidir? Doğruluk koşulu analiziyle ilişkisini açıklayınız.",
    correctAnswer: "Doğrulanabilirlik, bilgisayarın elde ettiği anlam temsilinin doğruluğunu gerçek dünya veya elindeki bilgi tabanı verileriyle denetleyebilmesi yeteneğidir. Doğruluk koşulları analizi, bir cümlenin hangi koşullar altında doğru kabul edilebileceğini biçimselleştirir. Anlam temsili, sistemin bu koşulları açıkça ifade edilerek denetlemesini sağlar. Örneğin, 'Hava yağmurludur' ifadesinin anlam temsili, bilgi tabanındaki nem ve hava durumu verileriyle otomatik olarak sorgulanıp sistem tarafından onaylanabilir ya da reddedilebilir.",
    expectedAnswerDetail: "Doğrulanabilirlik, bilgisayarın elde ettiği anlam temsilinin doğruluğunu gerçek dünya veya elindeki bilgi tabanı verileriyle denetleyebilmesi yeteneğidir. Doğruluk koşulları analizi, bir cümlenin hangi koşullar altında doğru kabul edilebileceğini biçimselleştirir. Anlam temsili, sistemin bu koşulları açıkça ifade edilerek denetlemesini sağlar. Örneğin, 'Hava yağmurludur' ifadesinin anlam temsili, bilgi tabanındaki nem ve hava durumu verileriyle otomatik olarak sorgulanıp sistem tarafından onaylanabilir ya da reddedilebilir."
  },
  {
    id: "ch5_sa_5",
    index: 5,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 5,
    questionText: "Belirsizlik, Muğlaklık ve Kanonik Biçim: Belirsizlik, muğlaklık ve kanonik biçim kavramları anlam temsili tasarımında hangi problemlere karşılık gelir? Aralarındaki farkları açıklayınız.",
    correctAnswer: "Belirsizlik (Ambiguity), bir ifadenin birden fazla farklı şekilde yorumlanabilme durumudur. Muğlaklık (Vagueness), ifadenin sınırlarının net olmaması ve kesin bir yargı taşımamasıdır. Kanonik biçim (Canonical Form) ise, doğal dildeki farklı kelime ve yapıların (örneğin etken ve edilgen cümleler) aynı anlama çıkması durumunda, bu anlamların tek bir ortak gösterimde birleştirilmesini sağlar. İyi tasarlanmış bir anlam temsili, belirsizlikleri ortadan kaldırıp muğlaklıkları netleştirmeli ve eşanlamlı tüm ifadeleri tek bir kanonik biçime indirgeyebilmelidir.",
    expectedAnswerDetail: "Belirsizlik (Ambiguity), bir ifadenin birden fazla farklı şekilde yorumlanabilme durumudur. Muğlaklık (Vagueness), ifadenin sınırlarının net olmaması ve kesin bir yargı taşımamasıdır. Kanonik biçim (Canonical Form) ise, doğal dildeki farklı kelime ve yapıların (örneğin etken ve edilgen cümleler) aynı anlama çıkması durumunda, bu anlamların tek bir ortak gösterimde birleştirilmesini sağlar. İyi tasarlanmış bir anlam temsili, belirsizlikleri ortadan kaldırıp muğlaklıkları netleştirmeli ve eşanlamlı tüm ifadeleri tek bir kanonik biçime indirgeyebilmelidir."
  },
  {
    id: "ch5_sa_6",
    index: 6,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 5,
    questionText: "Çıkarım ve Bilinmeyen Olgular: Çıkarım süreci, anlam temsilinin yalnızca mevcut bilgiyi saklamaktan öteye geçmesini nasıl sağlar? Tümdengelim ve tümevarım ayrımıyla birlikte açıklayınız.",
    correctAnswer: "Çıkarım (Inference), mevcut gerçeklerden yola çıkarak doğrudan söylenmeyen yeni bilgileri mantıksal olarak derive etmektir. Tümdengelim (Deduction), genel kuralları özel durumlara uygulayarak kesin doğrular üretir (örn: 'Tüm insanlar ölümlüdür' ve 'Sokrates insandır' -> 'Sokrates ölümlüdür'). Tümevarım (Induction) ise, özel örneklerden yola çıkarak olasılıksal genel kurallara ulaşmayı amaçlar. Çıkarım mekanizmaları, bilgi tabanındaki boşlukları doldurarak sistemin bilinmeyen olgular hakkında akıl yürütmesini ve karmaşık soruları yanıtlamasını destekler.",
    expectedAnswerDetail: "Çıkarım (Inference), mevcut gerçeklerden yola çıkarak doğrudan söylenmeyen yeni bilgileri mantıksal olarak derive etmektir. Tümdengelim (Deduction), genel kuralları özel durumlara uygulayarak kesin doğrular üretir (örn: 'Tüm insanlar ölümlüdür' ve 'Sokrates insandır' -> 'Sokrates ölümlüdür'). Tümevarım (Induction) ise, özel örneklerden yola çıkarak olasılıksal genel kurallara ulaşmayı amaçlar. Çıkarım mekanizmaları, bilgi tabanındaki boşlukları doldurarak sistemin bilinmeyen olgular hakkında akıl yürütmesini ve karmaşık soruları yanıtlamasını destekler."
  },
  {
    id: "ch5_sa_7",
    index: 7,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 5,
    questionText: "Fillmore’un Durum Rolleri: Fillmore’un evrensel durumlar kuramı, cümledeki öğelerin yalnızca sözdizimsel görevlerle açıklanmasının neden yetersiz kalabileceğini nasıl gösterir?",
    correctAnswer: "Sözdizimsel analiz, cümle öğelerini özne, nesne veya tümleç olarak inceler; oysa bir cümlenin eylem ve anlam yapısında bu öğelerin rolleri sabit kalabilir. Örneğin, 'Anahtar kapıyı açtı' ve 'Jack kapıyı anahtarla açtı' cümlelerinde 'anahtar' kelimesi ilk cümlede özne, ikinci cümlede ise edat tümlecidir. Sadece sözdizimsel analize dayanan bir sistem bu iki cümlede anahtarın tamamen farklı işlevlerde olduğunu düşünebilir. Fillmore'un kuramına göre ise 'anahtar' her iki cümlede de 'araç' (instrument) rolündedir. Bu şekilde rollerin ayrıştırılması, yüzeydeki değişime rağmen anlamsal özün korunmasını sağlar.",
    expectedAnswerDetail: "Sözdizimsel analiz, cümle öğelerini özne, nesne veya tümleç olarak inceler; oysa bir cümlenin eylem ve anlam yapısında bu öğelerin rolleri sabit kalabilir. Örneğin, 'Anahtar kapıyı açtı' ve 'Jack kapıyı anahtarla açtı' cümlelerinde 'anahtar' kelimesi ilk cümlede özne, ikinci cümlede ise edat tümlecidir. Sadece sözdizimsel analize dayanan bir sistem bu iki cümlede anahtarın tamamen farklı işlevlerde olduğunu düşünebilir. Fillmore'un kuramına göre ise 'anahtar' her iki cümlede de 'araç' (instrument) rolündedir. Bu şekilde rollerin ayrıştırılması, yüzeydeki değişime rağmen anlamsal özün korunmasını sağlar."
  },
  {
    id: "ch5_sa_8",
    index: 8,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 5,
    questionText: "Seçimsel Kısıtlamalar: Seçimsel kısıtlamalar anlamsal rollerin doğru yorumlanmasına nasıl katkı sağlar? Etmen, araç ve tema rolleri üzerinden açıklayınız.",
    correctAnswer: "Seçimsel kısıtlamalar, bir fiilin veya yüklemin belirli rolleri üstlenmesini beklediği nesne ve varlık sınıflarına getirdiği anlamsal şartlardır. Örneğin, 'Düşünmek' eyleminde etmen (agent) rolünün 'bilinçli/düşünebilen bir varlık' olması şartı aranır. Bir cümlede bu rolleri dolduran öğelerin özellikleri incelenerek belirsizlikler giderilebilir. 'Klavye yazdı' cümlesinde 'klavye' eylemi gerçekleştiren iradeli bir etmen olamayacağı için onun aslında 'araç' rolü üstlendiği anlaşılır. Böylece seçimsel kısıtlamalar, eylemin anlamsal kurgusunu mantıksal sınırlar içinde koruyarak rollerin doğru algılanmasına destek verir.",
    expectedAnswerDetail: "Seçimsel kısıtlamalar, bir fiilin veya yüklemin belirli rolleri üstlenmesini beklediği nesne ve varlık sınıflarına getirdiği anlamsal şartlardır. Örneğin, 'Düşünmek' eyleminde etmen (agent) rolünün 'bilinçli/düşünebilen bir varlık' olması şartı aranır. Bir cümlede bu rolleri dolduran öğelerin özellikleri incelenerek belirsizlikler giderilebilir. 'Klavye yazdı' cümlesinde 'klavye' eylemi gerçekleştiren iradeli bir etmen olamayacağı için onun aslında 'araç' rolü üstlendiği anlaşılır. Böylece seçimsel kısıtlamalar, eylemin anlamsal kurgusunu mantıksal sınırlar içinde koruyarak rollerin doğru algılanmasına destek verir."
  },
  {
    id: "ch5_sa_9",
    index: 9,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 5,
    questionText: "Birinci Derece Yüklem Mantığı: FOPC (Birinci Derece Yüklem Mantığı; First-Order Predicate Calculus) temsil şemasında terim, yüklem, bağlayıcı ogelerinin işlevlerini açıklayınız.",
    correctAnswer: "FOPC şemasında terimler (terms), dünyadaki nesneleri veya bireyleri (örn: Jack, Book) temsil eden değişmezler, değişkenler ya da fonksiyonlardır. Yüklemler (predicates), terimler arasındaki ilişkileri veya terimlerin özelliklerini ifade eder (örn: Student(Jack) veya Own(Jack, Book)). Bağlayıcılar (connectives), ve (∧), veya (∨), değil (¬) ve ise (⇒) gibi mantıksal operatörleri kullanarak karmaşık ifadelerin ve mantıksal akıl yürütmelerin formüle edilmesini sağlar.",
    expectedAnswerDetail: "FOPC şemasında terimler (terms), dünyadaki nesneleri veya bireyleri (örn: Jack, Book) temsil eden değişmezler, değişkenler ya da fonksiyonlardır. Yüklemler (predicates), terimler arasındaki ilişkileri veya terimlerin özelliklerini ifade eder (örn: Student(Jack) veya Own(Jack, Book)). Bağlayıcılar (connectives), ve (∧), veya (∨), değil (¬) ve ise (⇒) gibi mantıksal operatörleri kullanarak karmaşık ifadelerin ve mantıksal akıl yürütmelerin formüle edilmesini sağlar."
  },
  {
    id: "ch5_sa_10",
    index: 10,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 5,
    questionText: "Yüklem-Argüman Yapısı Belirleme ve Temsil Problemleri: Yüklem-argüman yapısı, anlam temsili problemlerinin çözümünde neden merkezî bir rol oynar? Rol sayısı ve yüklem kombinasyonu açısından açıklayınız.",
    correctAnswer: "Yüklem-argüman yapısı, dilsel bir ifadedeki ana olayı (yüklem) ve bu olayın parçası olan tüm unsurları (argümanlar) düzenleyen temel semantic iskelettir. Farklı fiillerin kabul edebileceği argüman sayıları ve anlamsal rol kombinasyonları değişiklik gösterir. Örneğin 'gitmek' fiili bir hareket bildirdiği için etmen ve hedef argümanları isterken, 'vermek' fiili etmen, tema ve alıcı olmak üzere daha karmaşık bir rol kombinasyonuna ihtiyaç duyar. Temsil problemlerinde bu yapıların standartlaştırılması, cümleler arası semantik bağlantıların doğru kurgulanmasını ve sorgu mekanizmalarının tutarlı çalışmasını sağlar.",
    expectedAnswerDetail: "Yüklem-argüman yapısı, dilsel bir ifadedeki ana olayı (yüklem) ve bu olayın parçası olan tüm unsurları (argümanlar) düzenleyen temel semantic iskelettir. Farklı fiillerin kabul edebileceği argüman sayıları ve anlamsal rol kombinasyonları değişiklik gösterir. Örneğin 'gitmek' fiili bir hareket bildirdiği için etmen ve hedef argümanları isterken, 'vermek' fiili etmen, tema ve alıcı olmak üzere daha karmaşık bir rol kombinasyonuna ihtiyaç duyar. Temsil problemlerinde bu yapıların standartlaştırılması, cümleler arası semantik bağlantıların doğru kurgulanmasını ve sorgu mekanizmalarının tutarlı çalışmasını sağlar."
  }
];
