import { Question, QuestionType } from "../../types";

export const chapter2Questions: Question[] = [
  // TRUE_FALSE (1 to 25)
  {
    id: "ch2_tf_1",
    index: 1,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "N-gram dil modeli (N-Gram Language Model), önceki kelimesi veya kelime dizilerinin görülme sıklıklarından yararlanarak sonraki kelimeyi olasılıksal biçimde tahmin etmeye çalışır.",
    correctAnswer: "D",
    expectedAnswerDetail: "N-gram'lar olasılıksal tahmin modelleridir."
  },
  {
    id: "ch2_tf_2",
    index: 2,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "N-gram (N-Gram), N sayıda ardışık kelimedeki oluşan istatistiksel bir dil birimi olarak düşünülebilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Örn: Bigram unigram dizilerini ikişerli gruplar."
  },
  {
    id: "ch2_tf_3",
    index: 3,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Dil modeli (Language Model), yalnızca dilbilgisi kurallarıyla çalışan ve kelime dizilerinin olasılığını hesaplamayan bir yapıdır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Dil modellerinin asli görevi kelime dizilerinin olasılık dağılımını hesaplamaktır."
  },
  {
    id: "ch2_tf_4",
    index: 4,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Kelime tahmini (Word Prediction), önceki bağlamdan sonraki kelimeyi tahmin etmeye yönelir; ancak istatistiksel yüksek olasılık her zaman anlamsal uygunluğu garanti etmez.",
    correctAnswer: "D",
    expectedAnswerDetail: "Olasılığı yüksek olan kelime bağlamda anlamsal olarak saçma kalabilir."
  },
  {
    id: "ch2_tf_5",
    index: 5,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "N-gramlarda olasılık hesabı (Probability Calculation) yapılırken kelimelerin derlemdeki görülme sıklıkları dikkate alınmaz.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Tam tersine, olasılıklar derlemdeki frekansların (sıklıkların) oranına dayanır."
  },
  {
    id: "ch2_tf_6",
    index: 6,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Ardışık en iyi kestirim (Sequential Optimum Estimation), bağlamdan bağımsız biçimde tamamen rastgele kelime seçmek anlamına gelir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Sequential Optimum, bağlama dayalı ardışık en uygun olasılığı seçer, rastgele değildir."
  },
  {
    id: "ch2_tf_7",
    index: 7,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Sözce (Utterance), dil modelinde işlenen cümle veya konuşma girdisi olarak ele alınabilir; gerektiğinde başlangıç ve bitiş işaretleriyle gösterilebilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Örn: <s> ve </s> sembolleri eklenebilir."
  },
  {
    id: "ch2_tf_8",
    index: 8,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Sözdizimsel bilgi (Syntactic Knowledge), yalnızca kelimelerin sözlük anlamlarını belirler; kelime sırası ve cümle yapısıyla ilişkili değildir.",
    correctAnswer: "Y",
    expectedAnswerDetail: " Sözdizimsel bilgi kelime sırası ve gramerle ilgilidir. Sözlük anlamları ise anlamsaldır."
  },
  {
    id: "ch2_tf_9",
    index: 9,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Sözcüksel bilgi (Lexical Knowledge), kelimelerin biçimleri, kullanımları ve söz varlığı içindeki özellikleriyle ilgilidir; ancak tek başına tüm bağlamsal anlamı çözmek için yeterli olmayabilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Doğrudur, bağlam ve pragmatik de gereklidir."
  },
  {
    id: "ch2_tf_10",
    index: 10,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "N-gram modelinin yalnızca istatistiksel olarak yüksek olasılıklı diziler üretmesi, ortak dünya bilgisi (Common Sense / World Knowledge) gerektiren bağlamlarda her zaman yeterli değildir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Salt olasılık örüntüleri mantık çelişkilerini engelleyemez."
  },
  {
    id: "ch2_tf_11",
    index: 11,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Alana özgü bilgi (Domain-Specific Knowledge), modelin yalnızca genel derlemlerden yararlanması ve belirli bir konu alanına ait terimleri dışlaması anlamına gelir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Tam tersine, tıp, hukuk gibi özel alanlara özgü dil terminolojisini içermesidir."
  },
  {
    id: "ch2_tf_12",
    index: 12,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Unigram (Unigram), tek kelimeden oluşan N-gram (N-Gram) türüdür ve N = 1 durumunu temsil eder.",
    correctAnswer: "D",
    expectedAnswerDetail: "Unigram tek sözcük kelime birimidir."
  },
  {
    id: "ch2_tf_13",
    index: 13,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Bigram (Bigram), iki kelimelik bir diziyi veya bir kelimenin hemen önceki kelimeye bağlı olasılığını temsil edebilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "İkili kelime dizileridir."
  },
  {
    id: "ch2_tf_14",
    index: 14,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Trigram (Trigram), üç kelimelik bağlamda kelime ilişkilerini daha tutarlı yakalayabilir ve bigrama göre daha fazla bağlam sağlayabilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Çünkü üçlü gruplandırma bağlamsal pencereyi genişletir."
  },
  {
    id: "ch2_tf_15",
    index: 15,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Quadrigram (Quadrigram), yalnızca iki kelime arasındaki olasılık ilişkisini modelleyen bir bigram (Bigram) türüdür.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Quadrigram 4'lü dizidir, bigram (2'li) türü değildir."
  },
  {
    id: "ch2_tf_16",
    index: 16,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Normalizasyon (Normalization), N-gram olasılıklarında tüm olasılık değerlerini sıfırlamak için kullanılan bir işlemdir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Normalizasyon olasılıkların toplamının 1 olmasını sağlayan süreçtir."
  },
  {
    id: "ch2_tf_17",
    index: 17,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Derlem (Corpus), N-gram sayımlarının, frekansların ve olasılıkların çıkarılabildiği metin koleksiyonudur.",
    correctAnswer: "D",
    expectedAnswerDetail: "Büyük yazılı veya sözlü metin yığınıdır."
  },
  {
    id: "ch2_tf_18",
    index: 18,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Büyük derlem (Sizeable Corpus), token ve farklı kelime sayısı ne kadar azsa o kadar güvenilir N-gram olasılıkları üreten derlemdir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Derlemin ne kadar büyük ve temsil gücü yüksekse o kadar güvenilirdir."
  },
  {
    id: "ch2_tf_19",
    index: 19,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Brown Derlemi (Brown Corpus), yalnızca N-gram düzeltmesi yapan bir algoritmadır ve metin koleksiyonu olarak kullanılamaz.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Brown Derlemi çok ünlü ve ilk standart İngilizce metin derlemidir; algoritma değildir."
  },
  {
    id: "ch2_tf_20",
    index: 20,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Belirteç (Token), metnin kelime veya işlenebilir parça düzeyinde ayrılmış birimi olarak N-gram sayımlarında kullanılabilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Tokenleştirme (tokenization) sonrası elde edilen birimlerdir."
  },
  {
    id: "ch2_tf_21",
    index: 21,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Kelime türü (Word Type), bir kelimenin derlemdeki her tekrarını ayrı ve yeni bir tür olarak sayar.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Kelime türü (Type) kelimenin benzersiz biçimidir, tekrarlar 'token'dır."
  },
  {
    id: "ch2_tf_22",
    index: 22,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Farklı kelime (Distinct Word), bir derlemde tekrarlar çıkarıldığında kalan benzersiz kelime birimini ifade eder.",
    correctAnswer: "D",
    expectedAnswerDetail: "Aslında sözcük türünün (Word Type) bir diğer ifadesidir."
  },
  {
    id: "ch2_tf_23",
    index: 23,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Kelime birleşimi (Word Combination), derlemde yalnızca tekil kelimelerin alfabetik listesini ifade eder ve ardışık kelime ilişkileriyle ilgili değildir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Kelimelerin bir araya nasıl geldiği sırayla ilişkilidir."
  },
  {
    id: "ch2_tf_24",
    index: 24,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Geçiş olasılığı (Transition Probability), bir kelimeden sonra başka bir kelimenin gelme olasılığını ifade eder.",
    correctAnswer: "D",
    expectedAnswerDetail: "P(w_i | w_{i-1}) gibi koşullu olasılıktır."
  },
  {
    id: "ch2_tf_25",
    index: 25,
    type: QuestionType.TRUE_FALSE,
    chapterId: 2,
    questionText: "Koşullu olasılık (Conditional Probability), önceki bağlamı tamamen yok sayarak tüm kelimelere eşit olasılık verilmesi anlamına gelir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Koşullu olasılık tam tersine bağlamı (önceki kelimeleri) koşul kabul ederek olasılık atar."
  },

  // FILL_BLANK (1 to 30)
  {
    id: "ch2_fill_1",
    index: 1,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Bir N-gramın derlemdeki görülme sıklığına dayanarak hesaplanan değer, N-gram dil modelinde __________ olarak adlandırılır.",
    correctAnswer: "Olasılık",
    expectedAnswerDetail: "Genellikle N-gram olasılığı veya bağıl frekans olarak hesaplanır."
  },
  {
    id: "ch2_fill_2_1",
    index: 2,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Bir cümlede arka arkaya gelen kelimelerin oluşturduğu yapı __________; bu yapının toplam olasılığını ardışık koşullu olasılıklar biçiminde ifade eden kural ise Zincir Kuralı (Chain Rule) olarak adlandırılır.",
    correctAnswer: "N-gram",
    expectedAnswerDetail: "Cümleyi oluşturan parça zinciridir."
  },
  {
    id: "ch2_fill_3",
    index: 3,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Kelime tahmini yapılırken tahmin edilecek kelimeden önce gelen kelime veya kelime grubu __________ olarak adlandırılır.",
    correctAnswer: "Bağlam",
    expectedAnswerDetail: "Bağlam (Context) olasılığın koşul bileşenidir."
  },
  {
    id: "ch2_fill_4",
    index: 4,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Chapter 2’de cümlenin başlangıcını göstermek için <s>, cümlenin sonunu göstermek için ise __________ özel işareti kullanılır.",
    correctAnswer: "</s>",
    expectedAnswerDetail: "</s> sembolü cümlenin bittiğini olasılıksal modele belirtir."
  },
  {
    id: "ch2_fill_5",
    index: 5,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Bir olayın olasılığının yalnızca önceki sınırlı duruma bağlı olduğunu varsayan olasılıksal model __________ olarak adlandırılır.",
    correctAnswer: "Markov Modeli",
    expectedAnswerDetail: "Markov varsayımlarına dayanan stokastik modeldir."
  },
  {
    id: "ch2_fill_6",
    index: 6,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Markov zinciri (Markov Chain) mantığıyla çalışan ve olayları ardışık durumlar üzerinden modelleyen süreç __________ olarak adlandırılır.",
    correctAnswer: "Markov Süreci",
    expectedAnswerDetail: "Olayların durum geçişleriyle modellendiği süreçtir."
  },
  {
    id: "ch2_fill_7",
    index: 7,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Olasılık kurallarına göre ilerleyen olay dizisi, Chapter 2'de Markov zinciri bağlamında __________ olarak tanımlanır.",
    correctAnswer: "Stokastik Süreç",
    expectedAnswerDetail: "Zamana veya sıraya bağlı olasılıksal olaylar kümesidir."
  },
  {
    id: "ch2_fill_8",
    index: 8,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Bir olayın tüm geçmişe değil, yalnızca yakın veya sabit uzunluktaki önceki bağlama bağlı olduğunu kabul eden temel varsayım __________ olarak adlandırılır.",
    correctAnswer: "Markov Varsayımı",
    expectedAnswerDetail: "Belleksizlik (memoryless) özelliği de denir."
  },
  {
    id: "ch2_fill_9",
    index: 9,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "El yazısı karakter tanıma ve insan sesi tanıma gibi görevlerde gözlenmeyen durumlara dayalı olarak kullanılan Markov modeli __________ olarak adlandırılır.",
    correctAnswer: "Gizli Markov Modeli",
    expectedAnswerDetail: "Veya HMM (Hidden Markov Model) olarak dil işleme sürecinde çok yaygındır."
  },
  {
    id: "ch2_fill_10",
    index: 10,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Olaylar arasındaki geçiş olasılıklarını liste biçiminde göstermeye yarayan Markov zinciri matris gösterimi __________ olarak adlandırılır.",
    correctAnswer: "Geçiş Matrisi",
    expectedAnswerDetail: "Durumlar arası geçiş olasılıklarını içeren kare matristir."
  },
  {
    id: "ch2_fill_11_1",
    index: 11,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "N-gram olasılıklarının öğrenildiği metin koleksiyonu __________; modelin kullanabileceği yapılandırılmış bilgi kaynağı ise sözlükçedir.",
    correctAnswer: "Derlem",
    expectedAnswerDetail: "İngilizcesiyle Corpus."
  },
  {
    id: "ch2_fill_12",
    index: 12,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Belirli bir konu alanına çok sıkı biçimde odaklanan ve kapsamı sınırlı olan derlem türü __________ olarak adlandırılır.",
    correctAnswer: "Özel Alan Derlemi",
    expectedAnswerDetail: "Özel tıp veya hukuk makaleleri gibi kümelenmiş derlemlerdir."
  },
  {
    id: "ch2_fill_13",
    index: 13,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Belirli bir alanla sınırlı olmayan ve daha geniş dil kullanımlarını içeren derlem türü __________ olarak adlandırılır.",
    correctAnswer: "Genel Derlem",
    expectedAnswerDetail: "Örn: Haberler, kitaplar ve genel web metinleridir."
  },
  {
    id: "ch2_fill_14",
    index: 14,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Tıp, hukuk, edebiyat veya yapay zekâ gibi belirli bir bilgi alanına ait metinleri içeren derlem __________ olarak adlandırılır.",
    correctAnswer: "Özel Alan Derlemi",
    expectedAnswerDetail: "Belirli teknik domain verisidir."
  },
  {
    id: "ch2_fill_15",
    index: 15,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Modelin parametrelerini ayarlamak ve ara değerlendirmelerde kullanılması için ayrılan veri bölümü __________ olarak adlandırılır.",
    correctAnswer: "Geliştirme Kümesi",
    expectedAnswerDetail: "Veya İngilizce Validation/Held-out Set olarak adlandırılır."
  },
  {
    id: "ch2_fill_16",
    index: 16,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Eğitim sürecinde kullanılmayan ve model performansını nihai ölçmek için ayrı tutulan veri bölümü __________ olarak adlandırılır.",
    correctAnswer: "Test Kümesi",
    expectedAnswerDetail: "Test seti (Test Set) asla eğitimde görülmemelidir."
  },
  {
    id: "ch2_fill_17",
    index: 17,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Model sonuçlarının farklı veri bölümleriyle sınanması ve güvenilirliğinin artırılması için kullanılan değerlendirme yöntemi __________ olarak adlandırılır.",
    correctAnswer: "Çapraz Doğrulama",
    expectedAnswerDetail: "Veya cross-validation olarak bilinir."
  },
  {
    id: "ch2_fill_18",
    index: 18,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Model başarısının rastlantısal olup olmadığını sınamaya yarayan istatistiksel ölçüt __________ olarak adlandırılır.",
    correctAnswer: "İstatistiksel Anlamlılık",
    expectedAnswerDetail: "Significance testing veya hipotez testi süreçleridir."
  },
  {
    id: "ch2_fill_19",
    index: 19,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Chapter 2’de N-gram olasılıklarının hesaplanması için örnek edebi derlem olarak kullanılan metin koleksiyonu __________ olarak adlandırılır.",
    correctAnswer: "Shakespeare Derlemi",
    expectedAnswerDetail: "Shakespeare eserleri üzerinden frekans dökümü yapılmıştır."
  },
  {
    id: "ch2_fill_20",
    index: 20,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Telif açısından erişilebilir ve ücretsiz indirilebilir klasik metinlerin sağlandığı kaynak, Chapter 2'de __________ olarak anılır.",
    correctAnswer: "Project Gutenberg",
    expectedAnswerDetail: "Binlerce klasik eserin ücretsiz e-kitap formatında sunulduğu portaldır."
  },
  {
    id: "ch2_fill_21",
    index: 21,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "N-gram olasılıklarını kullanarak rastgele fakat insan diline benzeyen cümleler üretmeye yönelik yaklaşım __________ olarak adlandırılır.",
    correctAnswer: "Metin Üretimi",
    expectedAnswerDetail: "Shannon Generation tekniğiyle olasılık bazlı sözcük sıralamadır."
  },
  {
    id: "ch2_fill_22",
    index: 22,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Bir dil modelinin yeni cümle veya metin oluşturması genel olarak __________; özellikle yazılı içerik üretmesi ise Doğal Dil Üretimi olarak adlandırılır.",
    correctAnswer: "Metin Üretimi",
    expectedAnswerDetail: "Olasılıksal model çıktılarıdır."
  },
  {
    id: "ch2_fill_23",
    index: 23,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "N-gram olasılıklarına göre kelimelerin seçilerek ardışık yeni bir cümle oluşturulması süreci __________ olarak adlandırılır.",
    correctAnswer: "Shannon Yöntemi",
    expectedAnswerDetail: "Claude Shannon'ın dil modeli kapasitesini ölçmek için geliştirdiği kelime fırlatma metodudur."
  },
  {
    id: "ch2_fill_24",
    index: 24,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Shannon yöntemi (Shannon’s Method) içinde bir sonraki kelimenin veya N-gramın olasılık değerine göre seçilmesi adımı __________ olarak adlandırılır.",
    correctAnswer: "Örnekleme",
    expectedAnswerDetail: "Veya İngilizce Sampling olarak adlandırılır."
  },
  {
    id: "ch2_fill_25",
    index: 25,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Kelime ilişkilerinin koşullu olasılık değerlerine göre dağıtılması ve listelenmesi __________ olarak adlandırılır.",
    correctAnswer: "Koşullu Olasılık Dağılımı",
    expectedAnswerDetail: "Her bir kelimeden sonra hangi kelimelerin geleceğinin yüzdeleridir."
  },
  {
    id: "ch2_fill_26",
    index: 26,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Haber metinleri üzerinden N-gram tabanlı metin üretimini örneklendirmek için kullanılan ünlü gazete derlemi __________ olarak adlandırılır.",
    correctAnswer: "Wall Street Journal Derlemi",
    expectedAnswerDetail: "Wall Street Journal (WSJ) finansal ve gazete dili için standart kabul edilir."
  },
  {
    id: "ch2_fill_27",
    index: 27,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Bir dil modelinin eğitim kümesinden sonra yeni veri üzerindeki başarısını ölçmeye yönelik süreç __________ olarak adlandırılır.",
    correctAnswer: "Dil Modeli Değerlendirmesi",
    expectedAnswerDetail: "Açılımı LME (Language Model Evaluation) şeklindedir."
  },
  {
    id: "ch2_fill_28_1",
    index: 28,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Model parametrelerinin öğrenildiği veri genel olarak __________; bu verinin model eğitimi için ayrılmış bölümüdür.",
    correctAnswer: "Eğitim Kümesi",
    expectedAnswerDetail: "Training set modelin sıklık tablosunun çıkarıldığı asıl metindir."
  },
  {
    id: "ch2_fill_29_1",
    index: 29,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "Modelin eğitim sırasında görmediği veri genel olarak __________; bu veri değerlendirme için ayrılır.",
    correctAnswer: "Görülmemiş Veri",
    expectedAnswerDetail: "Unseen data modelin genelleme başarısını test etmek için kritik önem taşır."
  },
  {
    id: "ch2_fill_30",
    index: 30,
    type: QuestionType.FILL_BLANK,
    chapterId: 2,
    questionText: "DDİ bağlamında eğitim ve test kümelerinin aynı kaynaktan gelmesi, fakat birbirinden farklı veri bölümleri olması, __________ sürecinin sağlıklı yapılması için önemlidir.",
    correctAnswer: "Model Değerlendirme",
    expectedAnswerDetail: "Sağlıklı çapraz doğrulama (cross-validation) ve test süreçlerini tanımlar."
  },

  // MULTIPLE_CHOICE (1 to 30)
  {
    id: "ch2_mc_1",
    index: 1,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "N-gram dil modellerinde \"görülmeyen bilgi\" kavramı hangi durumu en doğru biçimde açıklar?",
    options: [
      "A) Modelin eğitim sırasında karşılaşmadığı, test aşamasında ortaya çıkan yeni dil verisi.",
      "B) Modelin eğitim derleminde en sık gördüğü kelime çiftleri.",
      "C) Yalnızca dilbilgisel olarak imkansız olan cümle yapıları.",
      "D) Bütün olasılıkları 1 olan kelime dizileri.",
      "E) Eğitim kümesinden bilinçli olarak silinen noktalama işaretleri."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Görülmemiş metin / veriler (unseen data) model eğitiminde yer almayan test aşaması verileridir."
  },
  {
    id: "ch2_mc_2",
    index: 2,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Aşağıdakilerden hangisi \"bilinmeyen kelime\" kavramını Chapter 2 bağlamına uygun olarak tanımlar?",
    options: [
      "A) Derlemde en yüksek frekansa sahip kelime.",
      "B) Eğitim verisinde görülmeyip test sırasında karşılaşılan kelime.",
      "C) Cümle başlangıcını gösteren özel sembol.",
      "D) Sadece bigram olasılığı hesaplanabilen kelime.",
      "E) N-gram modelinde her zaman sıfır olasılığa sahip olması gereken kelime."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Sözlük dışı veya eğitimde geçmeyen kelimeler (Out-Of-Vocabulary / OOV)."
  },
  {
    id: "ch2_mc_3",
    index: 3,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "<UNK> (Bilinmeyen kelime belirteci) N-gram dil modelinde temel olarak hangi amaçla kullanılır?",
    options: [
      "A) Tüm cümle sonlarını temsil etmek için.",
      "B) Yalnızca noktalama işaretlerini silmek için.",
      "C) Eğitimde görülmeyen kelimeleri ortak bir özel belirteçle temsil etmek için.",
      "D) Bütün N-gram sayımlarını bire eşitlemek için.",
      "E) Derlemdeki her kelimeyi farklı bir dilbilgisel etikete dönüştürmek için."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "<UNK> (unknown) etiketi modelin bilinmeyen kelimelere de bir olasılık biçebilmesini sağlar."
  },
  {
    id: "ch2_mc_4",
    index: 4,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Açık söz varlığı görevi, N-gram modelleme açısından hangi özelliğiyle kapalı söz varlığı yaklaşımından ayrılır?",
    options: [
      "A) Yalnızca daha önce görülmüş kelimeleri kabul eder.",
      "B) Her kelimenin frekansını aynı kabul eder.",
      "C) Koşullu olasılık kullanımını tamamen kaldırır.",
      "D) Modelin daha önce görülmeyen kelimeleri işleyebilmesine izin verir.",
      "E) Sadece unigram tabanlı metin üretimine izin verir."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Açık söz varlığı (open vocabulary) OOV ve <UNK> kelimelerin kabul edilip modellenmesidir."
  },
  {
    id: "ch2_mc_5",
    index: 5,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "PP (Perpleksite; Perplexity) değeri bir N-gram dil modelinin değerlendirilmesinde nasıl yorumlanır?",
    options: [
      "A) PP değeri arttıkça model her zaman daha iyi sayılır.",
      "B) PP yalnızca eğitim kümesindeki kelime sayısını gösterir.",
      "C) PP sadece bilinmeyen kelimeleri saymak için kullanılır.",
      "D) PP dışsal değerlendirme sırasında kullanıcı memnuniyetini ölçer.",
      "E) Daha düşük PP (Perplexity), modelin test verisini daha iyi öngördüğünü gösterir."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Perplexity geometrik ortalama olasılığının tersidir. Düşük PP sürpriz faktörünü azaltır ve daha iyi model anlama performansını gösterir."
  },
  {
    id: "ch2_mc_6",
    index: 6,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "İçsel değerlendirme (Intrinsic evaluation), Chapter 2 bağlamında aşağıdakilerden hangisiyle en iyi açıklanır?",
    options: [
      "A) Dil modelini mutlaka bir arama motoruna bağlayarak ölçme süreci.",
      "B) Modelin bağımsız bir ölçütle, örneğin PP (Perpleksite) ile değerlendirilmesi.",
      "C) Kullanıcıların model çıktısını sosyal medyada puanlaması.",
      "D) Modelin sadece eğitim verisi üzerinde ezber başarısının ölçülmesi.",
      "E) Dış bir uygulamadaki ticari başarıya göre yapılan ölçüm."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "İçsel (intrinsic) değerlendirme hızlı ve bağımsız testlerin yapılmasıdır (örn: PP testi)."
  },
  {
    id: "ch2_mc_7",
    index: 7,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Dışsal değerlendirme, N-gram dil modeli için hangi ölçme yaklaşımını ifade eder?",
    options: [
      "A) Modelin yalnızca olasılık formülünün matematiksel olarak yazılması.",
      "B) Modelin eğitim derlemindeki frekans tablosuyla karşılaştırılması.",
      "C) Modelin gerçek bir uygulama veya görev (örn: arama motoru, çeviri) içinde performansının ölçülmesi.",
      "D) Tüm bilinmeyen kelimelerin <UNK> ile değiştirilmesi.",
      "E) Kelime sayımlarına aynı k değerinin eklenmesi."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Dışsal (extrinsic) değerlendirme dil modelinin gerçek sistem başarısını (çeviri doğruluğunu vb.) ölçer."
  },
  {
    id: "ch2_mc_8",
    index: 8,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Bir değerlendirme metriği, N-gram dil modeli bağlamında hangi işleve sahiptir?",
    options: [
      "A) Derlemi otomatik olarak edebi metne dönüştürür.",
      "B) Her N-gramın dilbilgisel olarak doğru olduğunu kanıtlar.",
      "C) Markov varsayımını ortadan kaldırır.",
      "D) Model performansını nicel veya sistematik bir ölçütle değerlendirmeye yarar.",
      "E) Sadece cümle başlangıç sembollerini üretir."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "PP, kelime hata oranı (WER) gibi kantitatif değerlendirme standartlarıdır."
  },
  {
    id: "ch2_mc_9",
    index: 9,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Sıfır sayım problemi N-gram modellerinde neden önemli bir sorundur?",
    options: [
      "A) Tüm kelimelerin derlemde aynı sıklıkta görülmesine neden olur.",
      "B) N-gram modelinde sadece unigramların kullanılmasına yol açar.",
      "C) Derlemdeki tüm kelimeleri bilinmeyen kelimeye dönüştürür.",
      "D) Markov zincirini koşullu olasılıktan bağımsız hale getirir.",
      "E) Derlemde hiç görülmeyen olası N-gramlara sıfır olasılık atanmasına yol açar."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Eğer derlemde geçmeyen meşru bir kombinasyon varsa, olasılığı 0 olur. Bu durum tüm cümle olasılık çarpımını sıfır yaparak modeli çalışmaz kılar."
  },
  {
    id: "ch2_mc_10",
    index: 10,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Sıfır koşullu olasılık kavramı aşağıdakilerden hangisini ifade eder?",
    options: [
      "A) Önceki bağlam verildiğinde ilgili N-gram derlemde görülmediği için koşullu olasılığın sıfır hesaplanması.",
      "B) Bir cümledeki bütün kelimelerin eşit olasılığa sahip olması.",
      "C) Modelin yalnızca test verisine göre eğitilmesi.",
      "D) Her bigramın frekansının birden büyük olması.",
      "E) Düzeltme tekniklerinin olasılıkları her zaman 1 yapması."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Veri kıtlığı ve sıfır sıklık (zero probability) durumunu tanımlar."
  },
  {
    id: "ch2_mc_11",
    index: 11,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Gerçek sıfır ile nadir olay arasındaki farkı en doğru açıklayan seçenek hangisidir?",
    options: [
      "A) Gerçek sıfır çok sık, nadir olay ise her zaman imkansızdır.",
      "B) İkisi de yalnızca PP hesaplamasında kullanılan eş anlamlı terimlerdir.",
      "C) Gerçek sıfır dilsel olarak beklenmeyen veya olanaksız durumu, nadir olay ise az görülen fakat mümkün durumu ifade eder.",
      "D) Nadir olay sadece cümle sonu sembolleri için geçerlidir.",
      "E) Gerçek sıfır yalnızca eğitim kümesindeki en sık bigramı tanımlar."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Nadir olaylar dilde mümkündür ancak derlemin kısıtlılığından dolayı sıfır sayım almıştır, bunlara olasılık payı ayrılmalıdır (örneğin düzeltme ile)."
  },
  {
    id: "ch2_mc_12",
    index: 12,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Zipf yasası, Chapter 2 bağlamında kelime dağılımlarına ilişkin hangi gözlemi destekler?",
    options: [
      "A) Bütün kelimeler her derlemde eşit frekansta görülür.",
      "B) Sadece cümle sonu sembolleri yüksek frekansa sahiptir.",
      "C) N-gram olasılıkları her zaman sıfırdır.",
      "D) Sadece bilinen bigramlar olasılık taşır.",
      "E) Az sayıda kelime çok sık, çok sayıda kelime ise düşük frekansla görülür."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Kelimelerin sıklığı ile derlemlerdeki sıralamaları ters orantılıdır (Power Law)."
  },
  {
    id: "ch2_mc_13",
    index: 13,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Düzeltme teknikleri (Smoothing) N-gram dil modellerinde temel olarak hangi amaçla kullanılır?",
    options: [
      "A) Sıfır sayım problemini azaltmak ve görülmeyen ya da nadir N-gramlara makul olasılık payı ayırmak için.",
      "B) Derlemdeki bütün kelimeleri alfabetik sıraya koymak için.",
      "C) Her cümlenin aynı uzunlukta olmasını sağlamak için.",
      "D) Dışsal değerlendirmeyi tamamen gereksiz hale getirmek için.",
      "E) Markov zincirindeki bütün geçişleri silmek için."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Olasılık kütlesinin bir kısmını sıfır sayımlılara dağıtma işlemidir (Laplace, Add-k, Good-Turing, vb.)."
  },
  {
    id: "ch2_mc_14",
    index: 14,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Laplace düzeltmesi ve bir ekleme düzeltmesi arasındaki ilişki hangi seçenekte doğru verilmiştir?",
    options: [
      "A) Laplace düzeltmesi sadece trigramlara uygulanır, ekleme düzeltmesi sadece unigramlara.",
      "B) Bir ekleme düzeltmesi, Laplace düzeltmesinin her sayımı 1 artıran özel kullanım biçimidir.",
      "C) İki yöntem de olasılıkları yalnızca sıfıra düşürmek için kullanılır.",
      "D) Laplace düzeltmesi k değerini 0.5 almak zorundadır.",
      "E) Bir ekleme düzeltmesi, yalnızca dışsal değerlendirme metriğidir."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Laplace (plus-one smoothing) ekleme düzeltmesinin (add-one) diğer adıdır."
  },
  {
    id: "ch2_mc_15",
    index: 15,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Add-k düzeltmesi, bir ekleme düzeltmesinden (Laplace) hangi yönüyle ayrılır?",
    options: [
      "A) Hiçbir N-gram sayımını değiştirmez.",
      "B) Sadece bilinen bigramları siler.",
      "C) Bütün kelimeleri <UNK> ile değiştirir.",
      "D) Sayım değerlerine 1 yerine genellikle 0 ile 1 arasında seçilebilen k değerini (örn: 0.5 veya 0.05) ekler.",
      "E) PP ölçümünü doğrudan dışsal değerlendirmeye dönüştürür."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "k değeri ekleyerek 1 eklemenin (Laplace'ın) yarattığı fazla sapmayı (over-smoothing) yumuşatır."
  },
  {
    id: "ch2_mc_16",
    index: 16,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "k değeri, Add-k düzeltmesi içinde hangi rolü üstlenir?",
    options: [
      "A) Derlemin kaç sayfadan oluştuğunu gösterir.",
      "B) Sadece cümle başlangıç sembolünü tanımlar.",
      "C) Markov varsayımını devre dışı bırakır.",
      "D) Modelin eğitim ve test kümelerini birleştirir.",
      "E) Nadir veya sıfır sayımlara eklenecek küçük pozitif miktarı belirler."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Sıfır olasılıkları gidermek için kullanılan bir hiperparametredir."
  },
  {
    id: "ch2_mc_17",
    index: 17,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Kesirli sayım kavramı, Chapter 2’deki Add-k düzeltmesi bağlamında neyi ifade eder?",
    options: [
      "A) Sayım değerlerine 1 yerine 0 ile 1 arasında bir miktar (k değeri) eklenmesiyle oluşan olasılık sayımını.",
      "B) Her bigramın ikiye bölünerek ayrı derleme aktarılmasını.",
      "C) Sadece kelime uzunluklarının sayılmasını.",
      "D) Bütün olasılıkların negatif değerlere dönüştürülmesini.",
      "E) Test kümesindeki tüm kelimelerin silinmesini."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Count + k durumudur."
  },
  {
    id: "ch2_mc_18",
    index: 18,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Geri çekilme (Backoff) düzeltmesi, yüksek dereceli bir N-gram için yeterli veri bulunmadığında nasıl çalışır?",
    options: [
      "A) Olasılığı doğrudan sıfır yapar ve işlem biter.",
      "B) Daha düşük dereceli N-gram olasılıklarına (örn: trigram yoksa bigrama) başvurarak tahmin yapmaya çalışır.",
      "C) Sadece kelime türlerini alfabetik olarak sıralar.",
      "D) Tutulan derlemi eğitim kümesine dönüştürür.",
      "E) Tüm lambda ağırlıklarını 2 yapar."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Katz Backoff vb. yöntemlerle eğer trigram eşleşmesi sıfır ise bigrama, o da sıfır ise unigrama 'geri çekilmeyi' (backoff) sağlar."
  },
  {
    id: "ch2_mc_19",
    index: 19,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Enterpolasyon (Interpolation) düzeltmesi N-gram olasılıklarını nasıl kullanır?",
    options: [
      "A) Yalnızca en yüksek dereceli N-gramı dikkate alır.",
      "B) Tüm bilinmeyen kelimeleri siler.",
      "C) Farklı derecelerdeki (unigram, bigram, trigram) N-gram olasılıklarını ağırlıklarla (lambda) birleştirir.",
      "D) Sıfır sayım problemini artırmak için kullanılır.",
      "E) Derlemdeki frekans değerlerini rastgele değiştirir."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Çapraz birleştirme (linear interpolation) ile tüm N-gram düzeylerini ağırlıklı toplar."
  },
  {
    id: "ch2_mc_20",
    index: 20,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "B&I (Geri Çekilme ve Enterpolasyon Yöntemi; Backoff and Interpolation Method) Chapter 2’de hangi mantıkla açıklanır?",
    options: [
      "A) Sadece bilinmeyen kelimeleri yok sayma mantığıyla.",
      "B) Derlemdeki bütün kelimeleri aynı frekansa zorlama mantığıyla.",
      "C) N-gram sayımlarını rastgele değiştirme mantığıyla.",
      "D) Dışsal değerlendirmeyi PP (Perpleksite) değerine dönüştürme mantığıyla.",
      "E) Yeterli yüksek dereceli N-gram yoksa daha düşük dereceli N-gramlara bakma ve farklı olasılıkları ağırlıklarla birleştirme mantığıyla."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Bu iki ana düzeltme mantığının dil modellerinde veri seyrekliğini (data sparsity) yenmek için kullanılmasını anlatır."
  },
  {
    id: "ch2_mc_21",
    index: 21,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Basit enterpolasyon için aşağıdakilerden hangisi en uygun açıklamadır?",
    options: [
      "A) Farklı N-gram derecelerine ait olasılıkların sabit ağırlıklarla (lambda) birleştirilmesi.",
      "B) N-gram modelinden tüm unigram olasılıklarının çıkarılması.",
      "C) Olasılıkların yalnızca bilinmeyen bigramlara atanması.",
      "D) Derlemdeki bütün cümlelerin tek kelimeye indirgenmesi.",
      "E) Tüm lambda ağırlıklarının bağlama göre otomatik olarak değişmesi."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Lambdaların sabit olduğu (simple linear interpolation) haldir."
  },
  {
    id: "ch2_mc_22",
    index: 22,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Koşullu enterpolasyon, basit enterpolasyondan hangi açıdan ayrılır?",
    options: [
      "A) Hiçbir olasılığı ağırlıklandırmaz.",
      "B) Ağırlıkları (lambda) bağlama veya koşula göre belirleyebilir.",
      "C) Sadece gerçek sıfır olayları için uygulanır.",
      "D) Bilinmeyen kelimeleri değerlendirme dışı bırakır.",
      "E) Bütün sayımlara zorunlu olarak 1 ekler."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Koşullu enterpolasyonda lambdalar sabit olmayıp, kelimelerin bağlamsal sıklıklarına göre adapte edilir."
  },
  {
    id: "ch2_mc_23",
    index: 23,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Lambda ağırlığı, enterpolasyon düzeltmesinde hangi işlevi görür?",
    options: [
      "A) Bilinmeyen kelimeleri tamamen siler.",
      "B) Derlemdeki metinleri cümle uzunluğuna göre böler.",
      "C) Unigram, bigram veya trigram olasılıklarının birleşimdeki katkı payını belirler.",
      "D) Zipf yasasını geçersiz kılar.",
      "E) PP (Perpleksite) değerini doğrudan kelime sayısına eşitler."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Olasılıkların (unigram, bigram, vb.) toplam kütledeki ağırlığını (katkısını) ayarlar; toplamları 1 olmalıdır."
  },
  {
    id: "ch2_mc_24",
    index: 24,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Tutulan derlem (Held-out corpus), Chapter 2’de lambda ağırlıkları gibi değerlerin belirlenmesinde nasıl konumlandırılır?",
    options: [
      "A) Modelin hiç erişmemesi gereken ve sadece yayınevi tarafından saklanan metindir.",
      "B) Bütün sıfır sayımları gerçek sıfıra dönüştüren derlemdir.",
      "C) Yalnızca cümle sonu sembollerinden oluşan derlemdir.",
      "D) Hiperparametreleri (lambdalar, k değeri) ayarlamak için kullanılan ek eğitim derlemidir.",
      "E) Sadece dışsal değerlendirme sonuçlarını saklayan tablo adıdır."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Modelin lambdalarını eğitmek amacıyla saklanan ara doğrulama kümesidir (Held-out / Validation)."
  },
  {
    id: "ch2_mc_25",
    index: 25,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Hiperparametre kavramı N-gram düzeltme yöntemleri bağlamında nasıl anlaşılmalıdır?",
    options: [
      "A) Model tarafından doğrudan veriden öğrenilmeyen, dışarıdan ayarlanması gereken değer.",
      "B) Derlemdeki her kelimenin zorunlu frekansı.",
      "C) Yalnızca bilinmeyen kelimeleri temsil eden sembol.",
      "D) Sadece gerçek sıfır olayları için kullanılan dilbilgisel etiket.",
      "E) Good Turing düzeltmesinde her zaman sıfır olan olasılık."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Ağırlıklar (lambda) ve düzeltme sabitleri (k) gibi dışsal parametrelere denir."
  },
  {
    id: "ch2_mc_26",
    index: 26,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Olabilirlik (Likelihood) kavramı, tutulan derlemle lambda ağırlıklarının ayarlanmasında hangi anlamda kullanılır?",
    options: [
      "A) Kelime sayımlarının alfabetik sıralaması anlamında.",
      "B) Belirli ağırlıklar altında tutulan derlemin olasılığını artırma ölçütü anlamında.",
      "C) Bir cümlenin kaç karakter içerdiğini sayma anlamında.",
      "D) Sıfır koşullu olasılığı zorunlu olarak koruma anlamında.",
      "E) Bütün N-gramları bilinen bigrama dönüştürme anlamında."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Maksimum olabilirlik kestirimi (MLE) hedefine hizmet eder."
  },
  {
    id: "ch2_mc_27",
    index: 27,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "EM (Beklenti Maksimizasyon Algoritması; Expectation Maximization) Chapter 2’de hangi amaçla anılır?",
    options: [
      "A) Tüm bilinmeyen bigramları silmek için.",
      "B) Zipf yasasını tersine çevirmek için.",
      "C) Lambda ağırlıklarını yerel olarak uygun değerlere yakınsatabilecek yinelemeli bir öğrenme yöntemi olarak.",
      "D) Sadece cümle başlangıç sembollerini üretmek için.",
      "E) Dışsal değerlendirmede kullanıcı sayısını ölçmek için."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "EM algoritması, lambdaları doğrudan analitik olarak çözemediğimizde yinelemeli (iterative) şekilde en uygun değerlere optimize etmeyi sağlar."
  },
  {
    id: "ch2_mc_28",
    index: 28,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "GT (Good Turing Düzeltmesi; Good Turing Smoothing) temel olarak hangi fikre dayanır?",
    options: [
      "A) Bütün N-gram sayımlarına 1 eklenmesine.",
      "B) Tüm bilinmeyen kelimelerin yok sayılmasına.",
      "C) Yalnızca trigramlardan olasılık hesaplanmasına.",
      "D) Bir kez görülen olayların frekansından yararlanarak görülmeyen olaylara olasılık payı ayrılmasına.",
      "E) Lambda ağırlıklarının toplamının 2 olmasına."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Frekansı r olan olayların sayısını, r+1 olanların oranına göre ayarlayarak hiç görülmeyenler için bir olasılık kütlesi hesaplar."
  },
  {
    id: "ch2_mc_29",
    index: 29,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Bilinen bigram ile bilinmeyen bigram arasındaki farkı doğru veren seçenek hangisidir?",
    options: [
      "A) Bilinen bigram derlemde hiç görülmeyen, bilinmeyen bigram ise en sık görülen iki kelimelik dizidir.",
      "B) İki kavram da yalnızca tek kelimelik unigram yapısını ifade eder.",
      "C) Bilinen bigram sadece <UNK> içeren dizidir.",
      "D) Bilinen bigram derlemde gözlenmiş iki kelimelik dizidir; bilinmeyen bigram ise eğitim derleminde hiç gözlenmemiş iki kelimelik dizidir.",
      "E) Bilinmeyen bigram, koşullu enterpolasyon ağırlığının diğer adıdır."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Bilinenler sıklığı > 0 olan diziler, bilinmeyenler sıklığı = 0 olan dizilerdir."
  },
  {
    id: "ch2_mc_30",
    index: 30,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 2,
    questionText: "Bigram türü kavramı en doğru biçimde hangi seçenekte açıklanmıştır?",
    options: [
      "A) Bir cümledeki toplam karakter sayısı.",
      "B) N-gram modelinde kullanılan tek kelimelik yapı.",
      "C) Dışsal değerlendirme için kullanılan kullanıcı görevi.",
      "D) Add-k düzeltmesinde seçilen k değerinin adı.",
      "E) Derlemdeki benzersiz iki kelimelik birleşim türü (Word Type bazlı)."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Eşsiz ikili kelime permutasyon dizileridir."
  },

  // SHORT_ANSWER (1 to 7)
  {
    id: "ch2_sa_1",
    index: 1,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 2,
    questionText: "Soru 1 - Bir N-gram dil modelinde bigram kombinasyonu (Bigram Combination), frekans (Frequency), sayım (Count) ve frekans tablosu (Frequency Table) kavramları birlikte nasıl çalışır? Bu kavramların kelime tahmini açısından önemini açıklayınız.",
    correctAnswer: "Bigram kombinasyonu, arka arkaya gelebilecek iki kelime birleşimidir. Model, derlemde her kombinasyonun kaç defa geçtiğini 'sayım' (count) ile tespit eder ve bunları 'frekans tablosu'nda saklar. Bu sıklıklar olasılıkların (frekansların) hesaplanmasında kullanılır. Kelime tahmininde, önceki kelime verildiğinde sıradaki en olası kelimeyi bulmak için bu frekans tablosundan yararlanarak olasılık dağılımı sorgulanır.",
    expectedAnswerDetail: "Bigram kombinasyonu, arka arkaya gelebilecek iki kelime birleşimidir. Model, derlemde her kombinasyonun kaç defa geçtiğini 'sayım' (count) ile tespit eder ve bunları 'frekans tablosu'nda saklar. Bu sıklıklar olasılıkların (frekansların) hesaplanmasında kullanılır. Kelime tahmininde, önceki kelime verildiğinde sıradaki en olası kelimeyi bulmak için bu frekans tablosundan yararlanarak olasılık dağılımı sorgulanır."
  },
  {
    id: "ch2_sa_2",
    index: 2,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 2,
    questionText: "Soru 2 - Frekans (Frequency), görülme sıklığı (Occurrence Frequency) ve sayım (Count) kavramları arasındaki ilişkiyi açıklayınız. Bu üç kavram neden aynı anlama gelmez?",
    correctAnswer: "Sayım (count), bir birimin derlemdeki net toplam kaç defa geçtiğini gösteren ham tam sayıdır. Frekans (frequency) ise bu sayımın toplam kelime sayısına oranlanarak normalize edilmiş olasılıksal değeridir. Görülme sıklığı (occurrence frequency), bu terimin metin bloğu içindeki yoğunluğu ve dağılımını ifade eder. Ham sayı (sayım) ile olasılık (oran/frekans) matematiksel olarak aynı değildir ve farklı normalization gereksinimleri duyarlar.",
    expectedAnswerDetail: "Sayım (count), bir birimin derlemdeki net toplam kaç defa geçtiğini gösteren ham tam sayıdır. Frekans (frequency) ise bu sayımın toplam kelime sayısına oranlanarak normalize edilmiş olasılıksal değeridir. Görülme sıklığı (occurrence frequency), bu terimin metin bloğu içindeki yoğunluğu ve dağılımını ifade eder. Ham sayı (sayım) ile olasılık (oran/frekans) matematiksel olarak aynı değildir ve farklı normalization gereksinimleri duyarlar."
  },
  {
    id: "ch2_sa_3",
    index: 3,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 2,
    questionText: "Soru 3 - Frekans tablosu (Frequency Table), olası bigram kombinasyonlarının (Bigram Combinations) büyük bölümünün derlemde hiç görülmediği durumlarda hangi problemi görünür hale getirir? Açıklayınız.",
    correctAnswer: "f-tablosu, teorik olarak dilde mümkün olan milyarlarca bigram kombinasyonundan yalnızca küçük bir kısmının derlemde gözüktüğünü, çoğunluğunun sıfır çeken hücreler (sayım = 0) olduğunu göstererek 'sıfır sayım problemini' ve 'veri kıtlığı problemini' açıkça görünür kılar. Bu durum, eğitimde geçmeyen meşru bir cümlenin olasılığının dil modeli tarafından '0' olarak hesaplanmasına sebep olur, bunu düzeltmek için smoothing şarttır.",
    expectedAnswerDetail: "f-tablosu, teorik olarak dilde mümkün olan milyarlarca bigram kombinasyonundan yalnızca küçük bir kısmının derlemde gözüktüğünü, çoğunluğunun sıfır çeken hücreler (sayım = 0) olduğunu göstererek 'sıfır sayım problemini' ve 'veri kıtlığı problemini' açıkça görünür kılar. Bu durum, eğitimde geçmeyen meşru bir cümlenin olasılığının dil modeli tarafından '0' olarak hesaplanmasına sebep olur, bunu düzeltmek için smoothing şarttır."
  },
  {
    id: "ch2_sa_4",
    index: 4,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 2,
    questionText: "Soru 4 - N-gram tabanlı metin üretiminde dilbilgisel anlamsızlık (Grammatical Meaninglessness), sözdizimsel anlamsızlık (Syntactic Meaninglessness) ve edimbilimsel anlamsızlık (Pragmatic Meaninglessness) nasıl ortaya çıkabilir? Karşılaştırarak açıklayınız.",
    correctAnswer: "N-gram sadece kısıtlı bir kelime penceresine (örn: trigramda 3 kelime) baktığı için global bağlamı ve anlamı kaybeder. Dilbilgisel anlamsızlık local kelime ek uyumsuzluğuyla oluşur. Sözdizimsel anlamsızlık, cümledeki uzun vadeli özne-yüklem uyumu ve yapısal bütünlüğün kaybolmasıyla, cümlenin yarım kalmasıyla ortaya çıkar. Edimbilimsel (pragmatik) anlamsızlık ise cümle gramer olarak mükemmel olsa da, dünya bilgisi ve bağlamsal amaç açısından tamamen çelişkili ve mantıksız (örn: 'uçan masalar çay içti') olmasıyla belirir.",
    expectedAnswerDetail: "N-gram sadece kısıtlı bir kelime penceresine (örn: trigramda 3 kelime) baktığı için global bağlamı ve anlamı kaybeder. Dilbilgisel anlamsızlık local kelime ek uyumsuzluğuyla oluşur. Sözdizimsel anlamsızlık, cümledeki uzun vadeli özne-yüklem uyumu ve yapısal bütünlüğün kaybolmasıyla, cümlenin yarım kalmasıyla ortaya çıkar. Edimbilimsel (pragmatik) anlamsızlık ise cümle gramer olarak mükemmel olsa da, dünya bilgisi ve bağlamsal amaç açısından tamamen çelişkili ve mantıksız (örn: 'uçan masalar çay içti') olmasıyla belirir."
  },
  {
    id: "ch2_sa_5",
    index: 5,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 2,
    questionText: "Soru 5 - Model performansı (Model Performance) ile model etkinliği (Model Effectiveness) arasındaki farkı N-gram dil modeli değerlendirmesi bağlamında açıklayınız.",
    correctAnswer: "Model performansı, modelin test verisindeki kelimeleri ne derece doğru tahmin ettiğini ölçen içsel nicel değerlerdir (örn: Perplexity derecesi). Model etkinliği (effectiveness) ise modelin entegre edildiği asıl dışsal görevdeki (örn: konuşma tanımadaki kelime doğruluğu, arama motorunun hızı ve doğruluğu) insan odaklı başarısı ve sisteme sunduğu gerçek faydadır. Matematiksel başarı (performans) her zaman gerçek dünya başarısını (etkinliği) garanti etmeyebilir.",
    expectedAnswerDetail: "Model performansı, modelin test verisindeki kelimeleri ne derece doğru tahmin ettiğini ölçen içsel nicel değerlerdir (örn: Perplexity derecesi). Model etkinliği (effectiveness) ise modelin entegre edildiği asıl dışsal görevdeki (örn: konuşma tanımadaki kelime doğruluğu, arama motorunun hızı ve doğruluğu) insan odaklı başarısı ve sisteme sunduğu gerçek faydadır. Matematiksel başarı (performans) her zaman gerçek dünya başarısını (etkinliği) garanti etmeyebilir."
  },
  {
    id: "ch2_sa_6",
    index: 6,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 2,
    questionText: "Soru 6 - Yüksek frekans (Frequency) değerlerine sahip bigram kombinasyonlarının (Bigram Combinations) her zaman daha anlamlı veya daha etkili metin üretimi sağlayacağını söylemek neden doğru değildir?",
    correctAnswer: "Çünkü dilde en yüksek frekansa sahip bigramlar genellikle 'of the', 'in the', 'and a' gibi yapısal bağlaç ve edat kombinasyonlarıdır (stop-words). Bu diziler yapısal olarak çok sık geçse de tek başlarına anlamsal taşıyıcılıkları düşüktür. Ayrıca bir dizinin sık geçmesi, onun her anlamsal bağlamda üretilmesinin doğru olacağı anlamına gelmez. Uzun vadeli bağlam kontrolü olmadan salt lokal frekansa güvenmek anlamsız ve tekrarlı metinler üretir.",
    expectedAnswerDetail: "Çünkü dilde en yüksek frekansa sahip bigramlar genellikle 'of the', 'in the', 'and a' gibi yapısal bağlaç ve edat kombinasyonlarıdır (stop-words). Bu diziler yapısal olarak çok sık geçse de tek başlarına anlamsal taşıyıcılıkları düşüktür. Ayrıca bir dizinin sık geçmesi, onun her anlamsal bağlamda üretilmesinin doğru olacağı anlamına gelmez. Uzun vadeli bağlam kontrolü olmadan salt lokal frekansa güvenmek anlamsız ve tekrarlı metinler üretir."
  },
  {
    id: "ch2_sa_7",
    index: 7,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 2,
    questionText: "Soru 7 - Sayım (Count), frekans tablosu (Frequency Table), model performansı (Model Performance) ve model etkinliği (Model Effectiveness) kavramlarını kullanarak bir N-gram dil modelinin sınav düzeyinde nasıl değerlendirilebileceğini açıklayınız.",
    correctAnswer: "Değerlendirmede önce derlemden ham 'sayımlar' çekilir ve 'frekans tablosu' oluşturulur. Sınav düzeyinde, bu sıklık tablosuna dayanan modelin test kümesindeki tahmin gücü 'model performansı' (Perplexity değeri) ile objektif ölçülür. Son olarak, bu dil modelinin klavye kelime tahmini veya makine çevirisi gibi pratik bir senaryoda kullanıcıya sağladığı gerçek fayda ve iyileştirme gücü 'model etkinliği' ile sorgulanarak çift yönlü değerlendirme tamamlanır.",
    expectedAnswerDetail: "Değerlendirmede önce derlemden ham 'sayımlar' çekilir ve 'frekans tablosu' oluşturulur. Sınav düzeyinde, bu sıklık tablosuna dayanan modelin test kümesindeki tahmin gücü 'model performansı' (Perplexity değeri) ile objektif ölçülür. Son olarak, bu dil modelinin klavye kelime tahmini veya makine çevirisi gibi pratik bir senaryoda kullanıcıya sağladığı gerçek fayda ve iyileştirme gücü 'model etkinliği' ile sorgulanarak çift yönlü değerlendirme tamamlanır."
  }
];
