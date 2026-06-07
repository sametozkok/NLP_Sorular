import { Question, QuestionType } from "../../types";

export const chapter3Questions: Question[] = [
  // TRUE_FALSE (1 to 40)
  {
    id: "ch3_tf_1",
    index: 1,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Sözcük türü (Part-of-Speech), benzer dilbilgisel davranış ve özellikler gösteren kelimelerin ait olduğu kategori olarak ele alınır.",
    correctAnswer: "D",
    expectedAnswerDetail: "İsimler, fiiller, sıfatlar birer sözcük türüdür."
  },
  {
    id: "ch3_tf_2",
    index: 2,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "POS (Sözcük Türü) Tagging, metindeki her kelimeye etiket vermek yerine bütün belgeye tek bir duygu etiketi atama işlemidir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Bütün belgeye duygu etiketlemek sentiment analizdir; POS tagging her kelimeye tek tek etiket atar."
  },
  {
    id: "ch3_tf_3",
    index: 3,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "NLP bağlamında sözcük türü etiketleme, kelimelerin cümle içindeki işlevlerini kategorize etmek için kullanılır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Kelimelerin hangi dilbilgisel sınıfa ait olduğunu bulur."
  },
  {
    id: "ch3_tf_4",
    index: 4,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "NLU içinde sözcük türü bilgisi, sözdizimsel ve anlamsal çözümlemeyle hiçbir ilişki kurmadan bağımsız biçimde kullanılır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Sözcük türü bilgisi, sonraki aşamalar olan parsing ve semantik analizin temel taşı ve girdisidir."
  },
  {
    id: "ch3_tf_5",
    index: 5,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Sözcük türü etiketleme, bir metin, derlem, cümle veya sözce içindeki kelimeleri bağlama göre etiketlemeyi gerektirir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Kelimenin cümledeki konumu etiketi belirler (örn: 'book' isim de olabilir fiil de)."
  },
  {
    id: "ch3_tf_6",
    index: 6,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Sözcük türü etiketleme, kelime (word) düzeyindeki bir işlem değildir; yalnızca paragraf veya doküman düzeyinde anlam çıkarımı yapar.",
    correctAnswer: "Y",
    expectedAnswerDetail: "POS tagging tam aksine tam bir sözcük/kelime (token) düzeyinde etiket atama işlemidir."
  },
  {
    id: "ch3_tf_7",
    index: 7,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "NLP açısından etiketleme, kelimelere veya belirteçlere (tokens) otomatik açıklama ya da sınıf atama işlemi olarak görülebilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Otomatik sınıflandırma ve açıklama (annotation) işlemidir."
  },
  {
    id: "ch3_tf_8",
    index: 8,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Kelime sınıfı (word class), dilbilgisel kullanım ve görevlerden bağımsız olarak yalnızca konuşmacının niyetini gösteren bir kavramdır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Kelime sınıfları dilbilgisel ve morfolojik rollere (isim, fiil, edat vb.) sıkı sıkıya bağlıdır."
  },
  {
    id: "ch3_tf_9",
    index: 9,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Etiket kümeleri, sözcük türünün yanında durum ve zaman gibi dilbilgisel kategorileri (grammatical categories) de gösterebilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Örn: Penn Treebank etiket seti VBD (fiil geçmiş zaman), VBG (fiil şimdiki zaman) durumlarını gösterir."
  },
  {
    id: "ch3_tf_10",
    index: 10,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "İsim (noun), bölümde temel olarak eylem bildiren ve zaman çekimiyle tanımlanan sözcük türü olarak açıklanır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Eylem bildiren fiildir (verb); isim ise varlık, yer ve kavramları adlandırır."
  },
  {
    id: "ch3_tf_11",
    index: 11,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Fiil (verb), İngilizcedeki temel sözcük türleri arasında yer alır ve zaman, kişi veya çekim özellikleriyle biçim değiştirebilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Fiiller çekimli dil öğeleridir."
  },
  {
    id: "ch3_tf_12",
    index: 12,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Sıfat (adjective), bölümde esas olarak isimlerin yerine geçen ve kişi ya da nesne adlarının yerine kullanılan sözcük türü olarak tanımlanır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "İsimlerin yerine geçen zamirdir (pronoun); sıfat ise isimleri niteler veya belirtir."
  },
  {
    id: "ch3_tf_13",
    index: 13,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Zarf (adverb), İngilizcede dokuz temel sözcük türü arasında sayılan kategorilerden biridir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Zarflar eylemleri, sıfatları veya diğer zarfları niteler."
  },
  {
    id: "ch3_tf_14",
    index: 14,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Zamir (pronoun), kelime, öbek veya cümleleri birbirine bağlayan temel bağlama unsuru olarak açıklanır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Kelimeleri bağlayan bağlaçtır (conjunction); zamir ise ismin yerine geçen sözcüktür."
  },
  {
    id: "ch3_tf_15",
    index: 15,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Bağlaç (conjunction), İngilizcede temel sözcük türlerinden biridir ve dilsel birimleri birbirine bağlama işleviyle kullanılır.",
    correctAnswer: "D",
    expectedAnswerDetail: "'and', 'but', 'or' Conjunction örnekleridir."
  },
  {
    id: "ch3_tf_16",
    index: 16,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Edat / ilgeç (preposition), bölümde kişi, yer, nesne veya kavram adlandıran ana sözcük türü olarak tanıtılır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Bu adlandırma isimlerin görevidir; edatlar ise kelimeler arası yön ve mekansal ilişkileri kurar (on, in, under)."
  },
  {
    id: "ch3_tf_17",
    index: 17,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Ünlem (interjection), bazı dilbilimciler tarafından ana sözcük türleri dışında ayrı bir kategori gibi ele alınsa da bölümde dokuz temel sözcük türü listesinde yer alır.",
    correctAnswer: "D",
    expectedAnswerDetail: "'wow', 'oh' gibi interjection'lar listeye dahildir."
  },
  {
    id: "ch3_tf_18",
    index: 18,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Artikel / tanımlık (article), bölümde İngilizcedeki temel fiil alt türlerinden biri olarak sunulur.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Artikel ('a', 'the') belirleyicidir (determiner), fiil alt türü değildir."
  },
  {
    id: "ch3_tf_19",
    index: 19,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Belirleyici (determiner), bölümde artikel / tanımlık ile birlikte İngilizcedeki sözcük türlerinden biri olarak ele alınır.",
    correctAnswer: "D",
    expectedAnswerDetail: "İsmin nicelik ve belirliliğini belirtir."
  },
  {
    id: "ch3_tf_20",
    index: 20,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Çekim (inflection), kelimenin taban biçimine eklenen unsurlar aracılığıyla kişi, sayı veya zaman gibi dilbilgisel anlamlar taşımasını sağlar.",
    correctAnswer: "D",
    expectedAnswerDetail: "Çekim ekleri kelime sınıfını değiştirmeden dilbilgisel uyum kurar."
  },
  {
    id: "ch3_tf_21",
    index: 21,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Biçimbilimsel çözümleme (morphological analysis), sözcük türlerini belirlemede kelimenin biçimsel özellikleri ve çekim yapılarıyla hiçbir bağlantı kurmaz.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Tam tersine, morfoloji kelimenin aldığı eklerden POS etiket tahmini yapmada en önemli ipucudur."
  },
  {
    id: "ch3_tf_22",
    index: 22,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Sözdizimsel çözümleme (syntactic analysis), bölümde cümledeki kelimelerin yapısal ilişkilerinden çok yalnızca ses frekanslarını inceleyen işlem olarak sunulur.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Ses frekanslarını incelemek ses işlemedir; sözdizimsel analiz (parsing) yapısal hiyerarşiyi (grameri) inceler."
  },
  {
    id: "ch3_tf_23",
    index: 23,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Anlamsal çözümleme (semantic analysis), bir kelimenin sözcük türünün cümlenin genel anlamına göre değişebileceğini göstermede önemlidir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Semantik analiz kelimenin işlevsel anlamını saptar."
  },
  {
    id: "ch3_tf_24",
    index: 24,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Edimbilimsel çözümleme (pragmatic analysis), kelimenin cümle içindeki kullanım bağlamıyla ilişkili yorumları dikkate almadan yalnızca harf sayısını hesaplar.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Harf sayma basit bir text operasyonudur; pragmatik analiz sosyal bağlamı ve niyeti çözümler."
  },
  {
    id: "ch3_tf_25",
    index: 25,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Konuşma tanıma (speech recognition), doğal dil anlama bileşenleri arasında, konuşulan girdinin sonraki dilsel analizlere hazırlanmasıyla ilişkilidir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Sesi metne çevirerek sonraki aşamalara girdi sağlar."
  },
  {
    id: "ch3_tf_26",
    index: 26,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Sözdizimsel yapı (syntactic structure), kelimelerin cümlede birbirleriyle nasıl yapısal ilişki kurduğunu ifade etmek yerine yalnızca sözlük anlamını gösterir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Sözdizim yapısı hiyerarşik ilişkileri/ağaçları belirler; sözlük anlamını gösteren semantiktir."
  },
  {
    id: "ch3_tf_27",
    index: 27,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Anlamsal anlam (semantic meaning), “book” ve “green” gibi kelimelerin farklı bağlamlarda farklı sözcük türü işlevleri kazanmasını açıklamada kullanılır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Farklı cümlelerdeki rol geçişlerinin tespitidir."
  },
  {
    id: "ch3_tf_28",
    index: 28,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Hesaplamalı dilbilim (computational linguistics), yazılı veya sözlü dili bilimsel ve hesaplamalı açıdan anlamaya çalışan bir alan değildir; yalnızca edebî yorumla ilgilenir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Hesaplamalı dilbilim, dili bilgisayarlı algoritmik yaklaşımlarla inceleyen bilimsel mühendislik dalıdır."
  },
  {
    id: "ch3_tf_29",
    index: 29,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Dil modeli (language model), hesaplamalı dilbilimde dilin yapısal ve dağılımsal özelliklerini modelleme hedefiyle ilişkilendirilebilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "İstatistiki ve dağılımsal dil yapılarını modüller."
  },
  {
    id: "ch3_tf_30",
    index: 30,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Dilbilgisi tabanlı sistem (grammar-based system), etiketleme kararlarında dilbilgisel kuralları kullanmak yerine tamamen rastgele etiket seçimini zorunlu kılar.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Grammar tabanlı sistemler katı kurallardan destek alır, rastgele seçim yapmaz."
  },
  {
    id: "ch3_tf_31",
    index: 31,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Ayrıştırma (parsing), cümlenin yapısal bileşenlerini çözümlemeyle ilgilidir ve sözcük türü etiketleri bu süreçte yararlı ön bilgi sağlayabilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Kelimelerin türleri (POS tag'leri) bilinirse cümle parçalama çok daha hatasız yürür."
  },
  {
    id: "ch3_tf_32",
    index: 32,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Sözlükçe (lexicon), kelimelerle ilgili biçimsel, türsel veya anlamsal bilgilerin tutulabileceği dilsel kaynak olmak yerine yalnızca modelin hata oranı tablosudur.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Lexicon kelimelerin rollerini ve bilgilerini tutan yapılandırılmış morfolojik sözlüktür."
  },
  {
    id: "ch3_tf_33",
    index: 33,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Etiket (tag), etiketleme sürecinde bir kelimenin sözcük türünü veya ilgili dilsel sınıfını temsil eden işaret olarak kullanılabilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Etiketler (örn. NN, VB) her token'a basılan kimliklerdir."
  },
  {
    id: "ch3_tf_34",
    index: 34,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Sözcük türü etiketi, POS tag, yalnızca bütün paragraflara atanır ve tek tek kelimelere ya da belirteçlere atanmaz.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Tam aksine, POS tag her kelimeye tek tek atanır."
  },
  {
    id: "ch3_tf_35",
    index: 35,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Etiket kümesi (tagset), sözcük türü etiketlerinin ve bazen zaman ya da durum gibi dilbilgisel kategorilerin düzenli listesidir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Örn: C7 Tagset veya Penn Treebank Tagset."
  },
  {
    id: "ch3_tf_36",
    index: 36,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Demet (tuple), sözcük türü etiketleme bağlamında kelime-etiket çiftlerini temsil edebilecek bir yapıdır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Örn: (cat, NN) bir demet / tuple yapısıdır."
  },
  {
    id: "ch3_tf_37",
    index: 37,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Kelime etiket çifti (word-tag pair), bir kelime ile ona atanmış sözcük türü etiketinin birlikte gösterilmesidir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Format: word/tag şeklindedir (örn. book/NN)."
  },
  {
    id: "ch3_tf_38",
    index: 38,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "PENN Treebank, sözcük türü etiketleme bağlamında kullanılan etiketli derlemler ve etiket kümeleriyle ilişkili değildir; yalnızca görsel sınıflandırma veri kümesidir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "PENN Treebank dünyadaki en meşhur İngilizce POS etiketli korpus ve etiket kümesidir (tagset)."
  },
  {
    id: "ch3_tf_39",
    index: 39,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "TreeTagger aracı (TreeTagger tool), İngilizce derlemler üzerinde etiketleme bağlamında anılan araçlardan biridir.",
    correctAnswer: "D",
    expectedAnswerDetail: "TreeTagger karar ağacı olasılıkları tabanlı çalışan ünlü bir POS tagger aracıdır."
  },
  {
    id: "ch3_tf_40",
    index: 40,
    type: QuestionType.TRUE_FALSE,
    chapterId: 3,
    questionText: "Derlem (corpus), sözcük türü etiketleme çalışmalarında kullanılan metin koleksiyonunu ifade etmek yerine yalnızca tek bir izole kelimeden oluşur.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Derlem milyonlarca kelime içeren geniş bağlamsal metin yığınıdır."
  },

  // FILL_BLANK (1 to 40)
  {
    id: "ch3_fill_1",
    index: 1,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "PENN Treebank içindeki haber metni örneklerinde kullanılan ve özellikle finans / gazete diliyle ilişkilendirilen derlem __________ olarak adlandırılır.",
    correctAnswer: "Wall Street Journal",
    expectedAnswerDetail: "Açılımı Wall Street Journal (WSJ) derlemidir."
  },
  {
    id: "ch3_fill_2",
    index: 2,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "Bir cümledeki kelimelere soldan sağa sırayla etiket atanmasını ve her etiket kararının dizisel bağlam içinde ele alınmasını sağlayan yaklaşım __________ olarak bilinir.",
    correctAnswer: "Dizisel Modelleme",
    expectedAnswerDetail: "Sequence Labeling / Sequence Tagging veya Gizli Markov Modelleri de denebilir."
  },
  {
    id: "ch3_fill_3",
    index: 3,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "Dil modelleme işlemi kelimeler yerine harf veya karakter birimleri üzerinden yürütülüyorsa bu yaklaşım __________ olarak adlandırılır.",
    correctAnswer: "Karakter Tabanlı",
    expectedAnswerDetail: "Karakter tabanlı dil modellemesi (Character-based LM) denir."
  },
  {
    id: "ch3_fill_4",
    index: 4,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "Dil modelleme işlemi karakterler yerine kelime birimleri üzerinden yapıldığında kullanılan yaklaşım __________ olarak adlandırılır.",
    correctAnswer: "Kelime Tabanlı",
    expectedAnswerDetail: "Word-based language modeling'dir."
  },
  {
    id: "ch3_fill_5",
    index: 5,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "PENN Treebank etiket kümesinde 'and', 'but' ve 'or' gibi bağlaçları göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "CC",
    expectedAnswerDetail: "Açılımı Coordinating Conjunction şeklindedir."
  },
  {
    id: "ch3_fill_6",
    index: 6,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "PENN Treebank etiket kümesinde sayısal ifadeleri veya miktar bildiren temel sayı kullanımlarını göstermek için __________ kullanılır.",
    correctAnswer: "CD",
    expectedAnswerDetail: "Cardinal Number (örn: 'one', '3') CD ile etiketlenir."
  },
  {
    id: "ch3_fill_7",
    index: 7,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "İngilizcede 'a', 'an' ve 'the' gibi isimlerin belirlilik ya da belirsizlik durumunu gösteren sözcükler için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "DT",
    expectedAnswerDetail: "Determiner (Belirleyici) DT etiketi alır."
  },
  {
    id: "ch3_fill_8",
    index: 8,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'There is' veya 'there are' gibi yapılarda varoluşsal kullanım taşıyan 'there' sözcüğünü göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "EX",
    expectedAnswerDetail: "Existential There için EX etiketi basılır."
  },
  {
    id: "ch3_fill_9",
    index: 9,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "İngilizce metin içinde başka bir dile ait kelimelerin işaretlenmesinde kullanılan PENN Treebank etiketi __________ olarak adlandırılır.",
    correctAnswer: "FW",
    expectedAnswerDetail: "Foreign Word yani Yabancı Kelime için FW basılır."
  },
  {
    id: "ch3_fill_10",
    index: 10,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'in', 'of', 'by' ve 'because' gibi edat ya da yan bağlaç işlevi taşıyan kelimeler için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "IN",
    expectedAnswerDetail: "Preposition veya Subordinating Conjunction için IN basılır."
  },
  {
    id: "ch3_fill_11",
    index: 11,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "Temel niteleme işlevi gören, karşılaştırma veya üstünlük bildirmeyen sıfatlar için kullanılan PENN Treebank etiketi __________ olarak adlandırılır.",
    correctAnswer: "JJ",
    expectedAnswerDetail: "Adjective (Sıfat) JJ ile etiketlenir."
  },
  {
    id: "ch3_fill_12",
    index: 12,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'bigger' veya 'smarter' gibi karşılaştırma anlamı taşıyan sıfatlar için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "JJR",
    expectedAnswerDetail: "Adjective, Comparative için JJR kullanılır."
  },
  {
    id: "ch3_fill_13",
    index: 13,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'biggest' veya 'most useful' gibi üstünlük bildiren sıfat yapılarını işaretlemek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "JJS",
    expectedAnswerDetail: "Adjective, Superlative için JJS basılır."
  },
  {
    id: "ch3_fill_14",
    index: 14,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "Numaralı veya maddeli listelerde kullanılan işaretleri göstermek için PENN Treebank etiket kümesinde __________ kullanılır.",
    correctAnswer: "LS",
    expectedAnswerDetail: "List item marker kodu LS'dir."
  },
  {
    id: "ch3_fill_15",
    index: 15,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'can', 'could', 'should' ve 'will' gibi kiplik bildiren yardımcı fiiller için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "MD",
    expectedAnswerDetail: "Modal Verb (Kiplik/Tarz yardımcı fiili) MD etiketini alır."
  },
  {
    id: "ch3_fill_16",
    index: 16,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "Tekil isimleri ya da sayılamayan kitle isimlerini göstermek için kullanılan PENN Treebank etiketi __________ olarak adlandırılır.",
    correctAnswer: "NN",
    expectedAnswerDetail: "Noun, Singular or Mass kodu NN'dir."
  },
  {
    id: "ch3_fill_17",
    index: 17,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "Birden fazla varlığı ifade eden çoğul isimleri göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "NNS",
    expectedAnswerDetail: "Noun, Plural için NNS basılır."
  },
  {
    id: "ch3_fill_18",
    index: 18,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'London', 'Google' veya 'Alice' gibi tekil özel isimleri göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "NNP",
    expectedAnswerDetail: "Proper Noun, Singular için NNP basılır."
  },
  {
    id: "ch3_fill_19",
    index: 19,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "Birden fazla özel adı veya çoğul özel isim kullanımını göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "NNPS",
    expectedAnswerDetail: "Proper Noun, Plural için NNPS kullanılır."
  },
  {
    id: "ch3_fill_20",
    index: 20,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "İsimden önce gelerek onu daha genel bir belirleyiciyle sınırlandıran 'all' veya 'both' gibi yapılarda kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "PDT",
    expectedAnswerDetail: "Predeterminer kodu PDT'dir."
  },
  {
    id: "ch3_fill_21",
    index: 21,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "İngilizcede 'student’s' örneğinde olduğu gibi iyelik bildiren son ekin etiketlenmesinde kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "POS",
    expectedAnswerDetail: "Possessive Ending için POS kullanılır."
  },
  {
    id: "ch3_fill_22",
    index: 22,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'I', 'he', 'she', 'it' ve 'they' gibi kişi zamirlerini göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "PRP",
    expectedAnswerDetail: "Personal Pronoun etiketi PRP'dir."
  },
  {
    id: "ch3_fill_23",
    index: 23,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'my', 'his', 'her' ve 'your' gibi iyelik bildiren zamirleri göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "PRP$",
    expectedAnswerDetail: "Possessive Pronoun etiketi PRP$ şeklindedir."
  },
  {
    id: "ch3_fill_24",
    index: 24,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'quickly', 'however' veya 'here' gibi fiilleri, sıfatları ya da cümleyi niteleyen zarflar için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "RB",
    expectedAnswerDetail: "Adverb (Zarf) RB ile gösterilir."
  },
  {
    id: "ch3_fill_25",
    index: 25,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'better' gibi karşılaştırmalı zarf kullanımlarını göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "RBR",
    expectedAnswerDetail: "Adverb, Comparative için RBR yazılır."
  },
  {
    id: "ch3_fill_26",
    index: 26,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'best' gibi üstünlük bildiren zarf kullanımlarını göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "RBS",
    expectedAnswerDetail: "Adverb, Superlative kodu RBS'dir."
  },
  {
    id: "ch3_fill_27",
    index: 27,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'give up' örneğindeki 'up' gibi fiille birlikte özel anlam oluşturan parçacıkları göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "RP",
    expectedAnswerDetail: "Particle (Parçacık) etiketi RP'dir."
  },
  {
    id: "ch3_fill_28",
    index: 28,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "Matematiksel işaretler veya özel karakterler gibi sembolleri göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "SYM",
    expectedAnswerDetail: "Symbol etiketi SYM'dir."
  },
  {
    id: "ch3_fill_29",
    index: 29,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "İngilizcede mastar yapısında kullanılan 'to' kelimesini göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "TO",
    expectedAnswerDetail: "Mastar 'to' özel olarak TO etiketini alır."
  },
  {
    id: "ch3_fill_30",
    index: 30,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'oh', 'oops' veya 'wow' gibi duygu, tepki ya da seslenme bildiren ifadeleri göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "UH",
    expectedAnswerDetail: "Interjection kodu UH şeklindedir."
  },
  {
    id: "ch3_fill_31",
    index: 31,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "Fiilin yalın veya temel biçimini göstermek için kullanılan PENN Treebank etiketi __________ olarak adlandırılır.",
    correctAnswer: "VB",
    expectedAnswerDetail: "Verb, base form VB'dir."
  },
  {
    id: "ch3_fill_32",
    index: 32,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "Fiilin geçmiş zaman biçimini göstermek için kullanılan PENN Treebank etiketi __________ olarak adlandırılır.",
    correctAnswer: "VBD",
    expectedAnswerDetail: "Verb, past tense VBD'dir."
  },
  {
    id: "ch3_fill_33",
    index: 33,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'running' veya 'drinking' gibi ulaç ya da -ing biçimli fiilleri göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "VBG",
    expectedAnswerDetail: "Verb, gerund or present participle VBG'dir."
  },
  {
    id: "ch3_fill_34",
    index: 34,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'written' veya 'drunk' gibi geçmiş ortaç biçimlerini göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "VBN",
    expectedAnswerDetail: "Verb, past participle VBN'dir."
  },
  {
    id: "ch3_fill_35",
    index: 35,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "Üçüncü tekil kişi dışındaki öznelerle kullanılan şimdiki zaman fiil biçimleri için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "VBP",
    expectedAnswerDetail: "Verb, non-3rd person singular present VBP'dir."
  },
  {
    id: "ch3_fill_36",
    index: 36,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "Üçüncü tekil kişi özneyle kullanılan şimdiki zaman fiil biçimleri için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "VBZ",
    expectedAnswerDetail: "Verb, 3rd person singular present VBZ'dir."
  },
  {
    id: "ch3_fill_37",
    index: 37,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'which' ve 'that' gibi wh yapılı belirleyicileri göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "WDT",
    expectedAnswerDetail: "Wh-determiner kodu WDT'dir."
  },
  {
    id: "ch3_fill_38",
    index: 38,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'who' ve 'what' gibi wh yapılı zamirleri göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "WP",
    expectedAnswerDetail: "Wh-pronoun kodu WP'dir."
  },
  {
    id: "ch3_fill_39",
    index: 39,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'whose' gibi iyelik bildiren wh zamirlerini göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "WP$",
    expectedAnswerDetail: "Possessive wh-pronoun kodu WP$ şeklindedir."
  },
  {
    id: "ch3_fill_40",
    index: 40,
    type: QuestionType.FILL_BLANK,
    chapterId: 3,
    questionText: "'where', 'when' ve 'how' gibi wh yapılı zarfları göstermek için kullanılan etiket __________ olarak adlandırılır.",
    correctAnswer: "WRB",
    expectedAnswerDetail: "Wh-adverb kodu WRB'dir."
  },

  // MULTIPLE_CHOICE (1 to 40)
  {
    id: "ch3_mc_1",
    index: 1,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Brown Derlemi (Brown Corpus), Chapter 3 bağlamında en doğru biçimde nasıl tanımlanır?",
    options: [
      "A) İngilizce için düzenli biçimde hazırlanmış erken dönem önemli derlemlerden biridir ve sözcük türü etiketleme çalışmalarında sıklıkla kullanılır.",
      "B) Yalnızca konuşma tanıma sistemleri için tasarlanmış, ses sinyali frekanslarını içeren bir veri kümesidir.",
      "C) Sadece makine çevirisinde kullanılan iki dilli paralel cümlelerden oluşan bir derlemdir.",
      "D) Yalnızca C7 Etiket Kümesi (C7 Tagset) ile aynı anlamda kullanılan bir etiket listesidir.",
      "E) Brill Etiketleyicisi (Brill's Tagger) tarafından üretilen dönüşüm kurallarının adıdır."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Brown Derlemi POS etiketlemenin doğduğu tarihi korpuslardandır."
  },
  {
    id: "ch3_mc_2",
    index: 2,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Brown Derlemi Etiket Kümesi (Brown Corpus Tagset) için aşağıdakilerden hangisi doğrudur?",
    options: [
      "A) Yalnızca makine çevirisi çıktılarının akıcılığını puanlamak için kullanılan bir değerlendirme metriğidir.",
      "B) Brown Derlemi (Brown Corpus) üzerinde kelimelerin sözcük türlerini göstermek için kullanılan etiket kümesidir.",
      "C) Gizli Markov Modeli (Hidden Markov Model) yerine geçen bir derin öğrenme mimarisidir.",
      "D) Sadece optik karakter tanıma sonuçlarını görsel olarak doğrulayan bir tablo biçimidir.",
      "E) Dönüşüm Tabanlı Öğrenme (Transformation-Based Learning) sürecinde kullanılan durdurma ölçütünün adıdır."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Kelimelerin bağlamsal türlerini belirten etiket kodlarıdır."
  },
  {
    id: "ch3_mc_3",
    index: 3,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "CLAWS Chapter 3'te hangi bağlamda ele alınır?",
    options: [
      "A) N-gram dil modelinde cümle başlangıç işaretini belirleyen özel bir sembol olarak ele alınır.",
      "B) Yalnızca adların çoğul biçimlerini tespit eden morfolojik bir ek listesi olarak ele alınır.",
      "C) İngilizce derlemler için kullanılan başarılı bir sözcük türü etiketleme sistemi (POS Tagger) olarak ele alınır.",
      "D) Doğal Dil Üretimi (Natural Language Generation) için ses sentezleyen bir donanım bileşeni olarak ele alınır.",
      "E) Karışıklık Matrisi (Confusion Matrix) içindeki hataları otomatik olarak silen bir metin düzenleyici olarak ele alınır."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "CLAWS, Lancaster Üniversitesince tasarlanmış otomatik etiketleme motorudur."
  },
  {
    id: "ch3_mc_4",
    index: 4,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "C7 Etiket Kümesi (C7 Tagset) ile ilgili en uygun ifade hangisidir?",
    options: [
      "A) Sadece tekil özel isimleri gösteren tek bir etiketten oluşur.",
      "B) Brown Derlemi (Brown Corpus) içindeki örneklerin tamamını küçük harfe dönüştüren normalizasyon işlemidir.",
      "C) Brill Dönüşümleri (Brill's Transformations) için kullanılan rastgele sayı üreticisidir.",
      "D) CLAWS (Bileşen Olabilirliği Otomatik Kelime Etiketleme Sistemi) sürüm 7 ile ilişkili ayrıntılı ve genişletilmiş bir etiket kümesidir.",
      "E) Sesli Diyalog Sistemi içinde mikrofon gürültüsünü ölçen akustik metriktir."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "CLAWS modelinin 7. versiyonundaki etiket standartlarını içerir."
  },
  {
    id: "ch3_mc_5",
    index: 5,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Gizli Markov Modeli (Hidden Markov Model, HMM) Chapter 3'te hangi işlevle ilişkilendirilir?",
    options: [
      "A) Yalnızca kelimeleri alfabetik sıraya dizen sözlük oluşturma yöntemiyle ilişkilendirilir.",
      "B) Sadece insan çevirmenlerin çeviri tercihlerini nitel olarak sınıflandırmasıyla ilişkilendirilir.",
      "C) Metnin satır aralıklarını düzenleyen biçimlendirme algoritmasıyla ilişkilendirilir.",
      "D) Optik Karakter Tanıma (Optical Character Recognition) sonuçlarını resim dosyasına dönüştürme yöntemiyle ilişkilendirilir.",
      "E) Olasılık temelli sözcük türü etiketleme ve en uygun etiket dizisi seçimiyle (Viterbi vb.) ilişkilendirilir."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "HMM'lerde kelimeler gözlenen durumlar, POS etiketleri ise gizli durumlardır."
  },
  {
    id: "ch3_mc_6",
    index: 6,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Belirsiz Sözcük Türü Etiketi (Ambiguous POS Tag) kavramı neyi ifade eder?",
    options: [
      "A) Bir kelimenin bağlama göre birden fazla sözcük türü etiketi alabilmesini ifade eder.",
      "B) Bir etiketleyicinin her kelimeye daima aynı tek etiketi hatasız atamasını ifade eder.",
      "C) Bir derlemde bütün özel isimlerin silinmesini ifade eder.",
      "D) Bir cümledeki her kelimenin yalnızca fiil olarak kabul edilmesini ifade eder.",
      "E) Bir etiket kümesinin hiçbir alt kategori içermemesini ifade eder."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Örn: 'back' -> İsim, Fiil, Sıfat veya Zarf olabilir, bu durum belirsizliktir."
  },
  {
    id: "ch3_mc_7",
    index: 7,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Bilgi Kullanarak Sözcük Türü Etiketleme (POS Tagging Using Knowledge) yaklaşımında temel vurgu nedir?",
    options: [
      "A) Kelimelerin anlamına bakmadan yalnızca yazı tipi büyüklüğüne göre etiketlenmesidir.",
      "B) Etiketleme kararlarında dilbilgisel, sözlüksel veya alan bilgisinden kuralsal olarak yararlanılmasıdır.",
      "C) Etiketleme sürecinde tüm bağlam bilgisinin özellikle devre dışı bırakılmasıdır.",
      "D) Her kelimenin otomatik olarak Bilinmeyen Kelime Belirteci (<UNK>) yapılmasıdır.",
      "E) Karışıklık Matrisi (Confusion Matrix) değerlerinin sınav puanına dönüştürülmesidir."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Sistemlerin eldeki dil kuralları ve sözlükçe hiyerarşilerinden faydalanarak çıkarım yapmasıdır."
  },
  {
    id: "ch3_mc_8",
    index: 8,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Kural Tabanlı Sözcük Türü Etiketleme (Rule-Based POS Tagging) için en doğru açıklama hangisidir?",
    options: [
      "A) Kelimeleri yalnızca rastgele etiketleyen ve hiçbir dilbilgisel bilgi kullanmayan yaklaşımdır.",
      "B) Etiketleme başarısını yalnızca ses dalgalarının frekansına göre ölçen yaklaşımdır.",
      "C) Önceden tanımlanmış dilbilgisel ve bağlamsal kurallara göre el yordamıyla etiket atama yaklaşımıdır.",
      "D) Bir derlemdeki tüm isimleri otomatik olarak silmeyi amaçlayan yaklaşımdır.",
      "E) Sadece Dönüşüm Tabanlı Öğrenme (Transformation-Based Learning) sonrası oluşan hata tablosudur."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Elle yazılmış iki aşamalı (sözlükçe + kural ağacı) sistemlerdir."
  },
  {
    id: "ch3_mc_9",
    index: 9,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Stokastik Sözcük Türü Etiketleme (Stochastic POS Tagging) hangi ilkeye dayanır?",
    options: [
      "A) Her kelime için yalnızca öğretmenin elle seçtiği etikete dayanır.",
      "B) Cümledeki bütün kelimeleri önce resme, sonra sese dönüştürmeye dayanır.",
      "C) Sadece noktalama işaretlerini etiketleyip kelimeleri dışarıda bırakmaya dayanır.",
      "D) Kelime ve etiket frekanslarına dayalı olasılık temelli etiket seçimine (HMM, MaxEnt vb.) dayanır.",
      "E) Hiçbir derlem verisi kullanmadan yalnızca sezgisel açıklama yazmaya dayanır."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "En olası diziyi bulmak için geçiş ve emisyon olasılık tablosundan yararlanır."
  },
  {
    id: "ch3_mc_10",
    index: 10,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Hibrit Sözcük Türü Etiketleme (Hybrid POS Tagging) Chapter 3'te nasıl açıklanır?",
    options: [
      "A) Sadece Brown Derlemi (Brown Corpus) içindeki kelimeleri sayan frekans tablosudur.",
      "B) Yalnızca optik görüntüleri metne dönüştüren görsel tanıma tekniğidir.",
      "C) Cümledeki tüm kelimeleri anlamsal olarak yok sayan bir ayrıştırma türüdür.",
      "D) Sadece zarf ve edat ayrımını tamamen ortadan kaldıran etiket listesidir.",
      "E) Kural tabanlı ve olasılıksal (stokastik) yaklaşımların birlikte kullanıldığı melez etiketleme yaklaşımıdır."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Örn: Brill Tagger hem olasılıkları hem de kural bazlı değişimleri kullanır."
  },
  {
    id: "ch3_mc_11",
    index: 11,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Dönüşüm Tabanlı Etiketleme (Transformation-Based Tagging) için en uygun ifade hangisidir?",
    options: [
      "A) Başlangıçta verilen etiketlerin bağlamsal dönüşüm kurallarıyla aşamalı olarak iyileştirilmesine dayanan yaklaşımdır.",
      "B) Etiketleme sürecinde bütün bağlam kurallarını ortadan kaldıran yaklaşımdır.",
      "C) Sadece kelimelerin yazı rengini değiştiren biçimsel bir metin düzenleme işlemidir.",
      "D) Bir derlemdeki tüm etiketleri alfabetik olarak sıralayan pasif bir raporlama aracıdır.",
      "E) Yalnızca konuşma seslerini hecelere ayıran fonetik bir işlem olarak tanımlanır."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Başlangıçtaki en olası atamayı sonradan kurallar ile törpüler."
  },
  {
    id: "ch3_mc_12",
    index: 12,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Dönüşüm Tabanlı Öğrenme (Transformation-Based Learning, TBL) Brill yaklaşımında neyi ifade eder?",
    options: [
      "A) Cümledeki kelimeleri yalnızca hece uzunluklarına göre puanlayan bir ses tanıma yöntemini ifade eder.",
      "B) İlk etiketleri hataları azaltacak dönüşüm kurallarıyla aşamalı olarak iyileştiren makine öğrenme yaklaşımını ifade eder.",
      "C) Tüm kelimelere aynı anda rastgele isim etiketi veren basit bir sözlük işlemini ifade eder.",
      "D) Karışıklık Matrisi (Confusion Matrix) değerlerini grafik dosyasına dönüştürmeyi ifade eder.",
      "E) Etiketleme algoritmasının hiç eğitilmeden sabit cevap anahtarı üretmesini ifade eder."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Hataları düzeltmek suretiyle kuralları veriden akıllıca öğrenir."
  },
  {
    id: "ch3_mc_13",
    index: 13,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Brill Etiketleyicisi (Brill's Tagger) hangi özelliğiyle öne çıkar?",
    options: [
      "A) Yalnızca iki dilli makine çevirisi çıktılarının akıcılığını ölçen bir sistemdir.",
      "B) Sadece Brown Derlemi (Brown Corpus) içindeki kelimeleri silmek için kullanılan bir araçtır.",
      "C) Stokastik ilk etiketlemeyi kural tabanlı dönüşümlerle düzelten hibrit bir sözcük türü etiketleyicisidir.",
      "D) Cümlelerdeki bütün fiilleri özel isime çeviren tek adımlı bir kuraldır.",
      "E) Sesli Diyalog Sistemi içinde gürültü giderme filtresi olarak kullanılır."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Dilbilgisindeki kuralları matematiksel sıklıklarla harmanlar."
  },
  {
    id: "ch3_mc_14",
    index: 14,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Brill Dönüşümleri (Brill's Transformations) ne için kullanılır?",
    options: [
      "A) Sadece cümleleri başka bir doğal dile çevirmek için kullanılır.",
      "B) Kelime sıklıklarını görmezden gelerek tüm etiketleri sabitlemek için kullanılır.",
      "C) Optik Karakter Tanıma çıktılarının görüntü çözünürlüğünü artırmak için kullanılır.",
      "D) Yanlış veya eksik etiketleri bağlama dayalı dönüşüm kurallarıyla değiştirmek ve düzeltmek için kullanılır.",
      "E) Etiketleme başarısını düşürmek amacıyla doğru etiketleri rastgele bozmak için kullanılır."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Etiket hatalarını azaltmada iteratif dönüşüm adımlarıdır."
  },
  {
    id: "ch3_mc_15",
    index: 15,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Başlangıç Etiketi Atama (Initial Tag Assignment) Brill yaklaşımında hangi aşamayı anlatır?",
    options: [
      "A) Etiketleme tamamlandıktan sonra bütün etiketlerin belgeden silinmesini anlatır.",
      "B) Karışıklık Matrisi (Confusion Matrix) üzerinde yanlış etiketlerin renklendirilmesini anlatır.",
      "C) Sözcük türü etiketlerinin yalnızca insan gözüyle yeniden yazılmasını anlatır.",
      "D) C7 Etiket Kümesi (C7 Tagset) içindeki tüm etiketlerin tek etikete dönüştürülmesini anlatır.",
      "E) Kelimeye (öğrenim öncesinde) en olası unigram / sözlükçe etiketinin verilmesi aşamasını anlatır."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Brill tagger ilk hamlede bağlama bakmadan her kelimeye unigram olasılığı en yüksek etiketi (örn: 'race' -> NN) basar."
  },
  {
    id: "ch3_mc_16",
    index: 16,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Dönüşüm Kuralı (Transformation Rule) için Chapter 3 bağlamında en uygun örnek hangi seçenekte verilmiştir?",
    options: [
      "A) Belirli bir bağlam oluştuğunda (örn: önceki kelime 'to' ise) bir etiketi (NN) başka bir etikete (VB) dönüştüren kuraldır.",
      "B) Tüm cümleleri alfabetik sıraya koyan sayfalama kuralıdır.",
      "C) Bütün kelimeleri otomatik olarak Bilinmeyen Kelime Belirteci (<UNK>) yapan kuraldır.",
      "D) Derlemdeki sözcük sayısını grafik biçimine dönüştüren biçim kuralıdır.",
      "E) Sadece sesli harfleri çıkararak kelime kökü bulan fonetik kuraldır."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Çözümleme aşamasında bağlama bakarak hata onarımı yapmayı sağlayan kurallardır."
  },
  {
    id: "ch3_mc_17",
    index: 17,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Etiketleme Kuralı (Tagging Rule) neyi belirler?",
    options: [
      "A) Bir PDF dosyasının kaç sayfa olacağını belirler.",
      "B) Bir kelimeye hangi koşulda hangi sözcük türü etiketinin atanacağını belirler.",
      "C) Ses dalgasının hangi frekansta kaydedileceğini belirler.",
      "D) Derlemdeki tüm özel isimlerin kaldırılıp kaldırılmayacağını belirler.",
      "E) Makine çevirisinde hangi yazı tipinin kullanılacağını belirler."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Sözcük sınıflandırmasını yöneten morfolojik ve sentaktik kurallardır."
  },
  {
    id: "ch3_mc_18",
    index: 18,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Etiket Frekansı (Tag Frequency) hangi bilgiyi verir?",
    options: [
      "A) Bir kelimenin kaç farklı dile çevrildiğini verir.",
      "B) Sesli diyalog sistemindeki mikrofon sayısını verir.",
      "C) Bir etiketin (veya kelime-etiket çiftinin) derlem içinde görülme sıklığını verir.",
      "D) Bir belgenin kaç resim içerdiğini verir.",
      "E) Bir cümlenin noktalama işaretlerinin rengini verir."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Hangi POS etiketlerinin dilde ne kadar yoğun kullanıldığı bilgisidir."
  },
  {
    id: "ch3_mc_19",
    index: 19,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Olasılık Tabanlı Etiket Tahmini (Probability-Based Tag Prediction) nasıl işler?",
    options: [
      "A) Her kelimenin sırasıyla alfabetik olarak yeniden adlandırılmasıyla işler.",
      "B) Bütün etiketlerin bilinçli olarak yanlış atanmasıyla işler.",
      "C) Cümlelerin yalnızca Türkçe karşılıklarına göre biçimlendirilmesiyle işler.",
      "D) Kelime ve bağlam için olasılıksal en yüksek değere sahip etiket dizisinin seçilmesiyle işler.",
      "E) Tüm derlemin görsel bir resim dosyasına çevrilmesiyle işler."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Olasılık dağılımları ve geçiş çarpanlarıyla en uygun dizilimi (Viterbi vb.) saptar."
  },
  {
    id: "ch3_mc_20",
    index: 20,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Dünya Alanı (World Domain) kavramı Brill modeli bağlamında neyi ifade eder?",
    options: [
      "A) Sadece tıp terimlerinin bulunduğu dar bir uzmanlık sözlüğünü ifade eder.",
      "B) Yalnızca OCR görüntü ön işleme adımını ifade eder.",
      "C) Bütün kelimeleri fiil olarak kabul eden yapay bir etiket kümesini ifade eder.",
      "D) Etiketleme algoritmasının çalışmadığı durumlarda kullanılan boş sayfayı ifade eder.",
      "E) Herhangi bir kısıt olmadan, genel dil kullanımı ve günlük bilgiye dayalı etiketleme bağlamını ifade eder."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Genel alan (gündelik dil, haberler vb.) üst başlığıdır."
  },
  {
    id: "ch3_mc_21",
    index: 21,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Bilgi Alanı (Knowledge Domain) için en doğru ifade hangisidir?",
    options: [
      "A) Belirli bir uzmanlık alanına (tıp, hukuk, havacılık) ait terim, kural ve bağlam bilgisini içeren etiketleme alanıdır.",
      "B) Hiçbir özel terim içermeyen tamamen rastgele kelimeler listesidir.",
      "C) Yalnızca ses frekanslarının tutulduğu akustik veri alanıdır.",
      "D) Etiketleme hatalarının özellikle saklandığı karışıklık dışı tablodur.",
      "E) Sadece cümlelerin punto değerlerini gösteren biçimsel alandır."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Belirli bir sanayi veya bilim dalına ait restrict edilmiş dil terminolojisidir."
  },
  {
    id: "ch3_mc_22",
    index: 22,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Tıp Bilgi Alanı (Medical Knowledge Domain) Chapter 3'te neden önemlidir?",
    options: [
      "A) Sadece Brown Derlemi (Brown Corpus) içindeki edebi metinleri temsil ettiği için önemlidir.",
      "B) Uzmanlık alanlarının kendilerine özgü terminoloji, jargon ve bağlamsal etiketleme kuralları gerektirebileceğini gösteren en iyi örneklerden biridir.",
      "C) C7 Etiket Kümesi (C7 Tagset) içindeki tüm etiketleri gereksiz kıldığı için önemlidir.",
      "D) Bütün sözcük türü etiketlerinin tıbbi görüntüye çevrilmesini sağladığı için önemlidir.",
      "E) Etiketleme algoritmasının doğruluk oranını her zaman sıfıra indirdiği için önemlidir."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Genel etiketleyicilerin tıp derlemlerinde özel terimlerden dolayı (örn: 'culture' -> laboratuvar kültürü sıfat/isim) başarısız olabileceğini kanıtlar."
  },
  {
    id: "ch3_mc_23",
    index: 23,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Sözcük Türü Etiketleyici Değerlendirmesi kapsamında hangi üç unsur özellikle vurgulanır?",
    options: [
      "A) Yalnızca kelime sayısını artırma, yazı tipini değiştirme ve sayfa rengi seçme.",
      "B) Sadece makine çevirisi üretme, ses sentezleme ve görsel çizme.",
      "C) Algoritma yeterliliğini değerlendirme, hatanın kaynağını belirleme ve hatayı onarma.",
      "D) Tüm etiketleri silme, derlemi küçültme ve modeli kapatma.",
      "E) Cümleleri alfabetik sıralama, noktalama ekleme ve satır aralığı düzenleme."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "POS tagger'ların test edilmesindeki temel kontrol adımlarıdır."
  },
  {
    id: "ch3_mc_24",
    index: 24,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Algoritma Yeterliliği (Algorithm Adequacy) neyi sorgular?",
    options: [
      "A) Derlemdeki tüm kelimelerin aynı uzunlukta olup olmadığını sorgular.",
      "B) Bir metnin sadece güzel yazı tipiyle yazılıp yazılmadığını sorgular.",
      "C) Etiketlerin dilbilgisel görevlerinden bağımsız olarak rastgele seçilip seçilmediğini sorgular.",
      "D) Etiketleme algoritmasının görev için ne ölçüde uygun, esnek ve yeterli olduğunu sorgular.",
      "E) Sadece ses dosyasının yüksek çözünürlüklü olup olmadığını sorgular."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Modelin tasarımsal kapasite yeterliliğidir."
  },
  {
    id: "ch3_mc_25",
    index: 25,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Hata Kaynağı (Error Origin) kavramı neyi ifade eder?",
    options: [
      "A) Bir kelimenin hangi yazı tipinde basıldığını ifade eder.",
      "B) Cümlenin kaç karakter içerdiğini ifade eder.",
      "C) Derlemde kaç paragraf bulunduğunu ifade eder.",
      "D) Sadece makine çevirisinin hedef dilini ifade eder.",
      "E) Etiketleme hatalarının hangi sınıf, sözlükçe yetersizliği, bağlam veya model kararından kaynaklandığını ifade eder."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Hatanın sözlükçe noksanlığından mı yoksa algoritma dizilim yanlışından mı çıktığını bulmaktır."
  },
  {
    id: "ch3_mc_26",
    index: 26,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Hata Onarma (Error Repair) hangi sürece karşılık gelir?",
    options: [
      "A) Etiketleme hatalarını belirleyip kurallarla veya ek veriyle düzeltme sürecine karşılık gelir.",
      "B) Metindeki tüm kelimeleri silip boş belge oluşturma sürecine karşılık gelir.",
      "C) Etiketleme sonuçlarını özellikle bozan rastgeleleştirme sürecine karşılık gelir.",
      "D) Cümleleri sadece uzunluklarına göre numaralandırma sürecine karşılık gelir.",
      "E) Karışıklık Matrisi (Confusion Matrix) üretmeden değerlendirmeyi bitirme sürecine karşılık gelir."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Hatalı kelime etiketlerinin tespit edilip düzeltilmesidir."
  },
  {
    id: "ch3_mc_27",
    index: 27,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Karışıklık Matrisi (Confusion Matrix) neyi gösterir?",
    options: [
      "A) Bir metindeki kelimelerin alfabetik sıra numarasını gösterir.",
      "B) Hangi etiketlerin (örn: NN) hangi başka etiketlerle (JJ vb.) karıştırıldığını matris hücrelerinde gösterir.",
      "C) Yalnızca Brown Derlemi içindeki sayfa başlıklarını gösterir.",
      "D) Bir ses dosyasındaki frekans dalgalarının çizimini gösterir.",
      "E) Tüm doğru etiketleri saklayıp yanlış etiketleri gizleyen bir tabloyu gösterir."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Değerlendirmede en önemli hata analiz grafiğidir."
  },
  {
    id: "ch3_mc_28",
    index: 28,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Yanlış Etiketleme (Mis-Tagging) ne anlama gelir?",
    options: [
      "A) Bir kelimenin doğru etiketiyle birlikte açıklanması anlamına gelir.",
      "B) Bir derlemdeki tüm etiketlerin başarıyla doğrulanması anlamına gelir.",
      "C) Bir kelimeye yanlış sözcük türü etiketi (örn: fiil yerine sıfat) atanması anlamına gelir.",
      "D) Etiketleyicinin her kelimeyi kusursuz biçimde sınıflandırması anlamına gelir.",
      "E) Bir cümlenin yalnızca anlam bakımından incelenip etiketlenmemesi anlamına gelir."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Tag çelişkisi ve yanlış sınıflandırmayı ifade eder."
  },
  {
    id: "ch3_mc_29",
    index: 29,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "İsim ve Özel İsim Ayrımı (Noun vs. Proper Noun) neden zor bir problemdir?",
    options: [
      "A) Çünkü isimler hiçbir zaman etiketlenmez ve derlemden otomatik olarak çıkarılır.",
      "B) Çünkü özel isimler daima fiil olarak kabul edilir.",
      "C) Çünkü bu ayrım yalnızca sesli diyalog sistemlerinde kullanılır ve yazılı metne uygulanamaz.",
      "D) NN (Tekil İsim) ve NNP (Tekil Özel İsim) gibi etiketlerin bağlama, büyük harf durumuna göre karışabilmesi nedeniyle zorlanır.",
      "E) Çünkü Brown Derlemi özel isim içermeyen tek derlemdir."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Özellikle cümle başı büyük harf kullanımı ('Brown' -> renk mi soyad mı?) ayrımı zorlaştırır."
  },
  {
    id: "ch3_mc_30",
    index: 30,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Zarf ve Edat Ayrımı (Adverb vs. Preposition) hangi etiket karışmalarıyla ilişkilidir?",
    options: [
      "A) Yalnızca NN ve NNP ayrımıyla ilişkilidir.",
      "B) Sadece C7 Etiket Kümesi içindeki sayı etiketlerinin silinmesiyle ilişkilidir.",
      "C) Bütün fiillerin geçmiş zamana dönüştürülmesiyle ilişkilidir.",
      "D) Karışıklık Matrisi kullanılmadan ses dosyası kesme işlemiyle ilişkilidir.",
      "E) RB (Zarf), RP (Parçacık) ve IN (Edat / Yan Bağlaç) gibi etiketlerin ayrılmasıyla ve birbiriyle karışmasıyla ilişkilidir."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Örn: İngilizcedeki phrasal verb'lerin ('up', 'down') edat/zarf sınırları çok yakındır."
  },
  {
    id: "ch3_mc_31",
    index: 31,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Fiil ve Sıfat Ayrımı (Verb vs. Adjective) bağlamında hangi ifade doğrudur?",
    options: [
      "A) VB (Fiil Temel Biçim), VBN (Fiil Geçmiş Ortaç) ve JJ (Sıfat) gibi etiketler bazı bağlamlarda karışabilir.",
      "B) Fiiller ve sıfatlar her zaman aynı etiketle gösterildiği için hiçbir ayrım gerekmez.",
      "C) Bu ayrım sadece makine çevirisinde hedef dil seçmek için kullanılır.",
      "D) VB daima özel isim anlamına gelir.",
      "E) JJ etiketi yalnızca noktalama işaretlerini gösterir."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Örn: 'an interesting book' -> 'interesting' sıfat mıdır (JJ) yoksa gerund mu (VBG)?"
  },
  {
    id: "ch3_mc_32",
    index: 32,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Kısmi Ayrıştırma (Partial Parsing) Chapter 3 bağlamında nasıl anlaşılmalıdır?",
    options: [
      "A) Bir cümlenin tüm anlamının tamamen göz ardı edilmesidir.",
      "B) Cümlenin tamamı yerine belirli yapısal parçalarının (örn: sadece isim öbeklerinin) ayrıştırılmasıdır.",
      "C) Bir derlemdeki bütün cümlelerin ses dosyasına dönüştürülmesidir.",
      "D) Etiketleme algoritmasının hiç çalıştırılmamasıdır.",
      "E) Kelime etiketlerinin rastgele silinmesidir."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Cümleyi tam hiyerarşik ağaç yapmak yerine öbek sınırlarını (chunking / düz ayrıştırma) bulma taktiğidir."
  },
  {
    id: "ch3_mc_33",
    index: 33,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Edilgen Yapı Belirleme (Passive Identification) hangi tür etiket ayrımıyla yakından ilişkilidir?",
    options: [
      "A) Yalnızca artikel sayısını hesaplama gereksinimiyle ilişkilidir.",
      "B) Sadece Brown Derlemi sayfa numaralarını bulma gereksinimiyle ilişkilidir.",
      "C) Geçmiş ortaç biçimlerinin (VBN) fiil veya sıfat işlevini ayırt etme gereksinimiyle ilişkilidir.",
      "D) Bütün özel isimleri büyük harfe çevirme gereksinimiyle ilişkildir.",
      "E) Sesli Diaylog Sistemi mikrofon ayarını değiştirme gereksinimiyle ilişkilidir."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "VBN ('was written') yapilarının edilgen olup olmadığının saptanmasıdır."
  },
  {
    id: "ch3_mc_34",
    index: 34,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "İsim Öbeği Kenarı (Noun Phrase Edge) kavramı neyi anlatır?",
    options: [
      "A) Bir ses dosyasının başlangıç ve bitiş frekansını anlatır.",
      "B) C7 Etiket Kümesi içindeki tüm etiketlerin silindiği noktayı anlatır.",
      "C) Metnin yalnızca görsel kenar boşluklarını anlatır.",
      "D) Kısmi ayrıştırmada isim öbeklerinin (NP) sınırlarını (başlangıç ve bitiş sınırını) belirlemek için kullanılan yapısal bilgiyi anlatır.",
      "E) Etiketleyici doğruluğunu otomatik olarak yüzde yüz yapan sabit değeri anlatır."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "NP'lerin bittiği ve başladığı sınır çizgilerini (brackets) çizer."
  },
  {
    id: "ch3_mc_35",
    index: 35,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Etiketleyici Doğruluğu (Tagger Accuracy) neyi ölçer?",
    options: [
      "A) Bir metnin kaç farklı yazı tipi içerdiğini ölçer.",
      "B) Bir derlemde kaç sayfa bulunduğunu ölçer.",
      "C) Bir kelimenin kaç heceye ayrıldığını daima hatasız ölçer.",
      "D) Bir ses kaydının yalnızca desibel değerini ölçer.",
      "E) Bir sözcük türü etiketleyicisinin doğru etiket atama oranını (yüzdesini) ölçer."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Doğru etiketlenen kelimelerin toplam kelime sayısına oranıdır (genelde %95-%97 civarıdır)."
  },
  {
    id: "ch3_mc_36",
    index: 36,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Başarım Ölçümü (Performance Measurement) için en uygun açıklama hangisidir?",
    options: [
      "A) Etiketleme algoritmasının ne kadar başarılı çalıştığını değerlendirme sürecidir.",
      "B) Yalnızca bir belgenin sayfa rengini seçme sürecidir.",
      "C) Cümlelerin çeviri belleğine elle kopyalanmasıdır.",
      "D) Tüm kelimelerin noktalama işaretine dönüştürülmesidir.",
      "E) Hata kaynaklarını saklayıp değerlendirme yapmamaktır."
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Doğruluk, kesinlik, recall ve F-score ile tagger başarımını sayısallaştırmaktır."
  },
  {
    id: "ch3_mc_37",
    index: 37,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Uygulama Senaryosu (Application Scenario) neden önemlidir?",
    options: [
      "A) Her uygulama senaryosunda aynı doğruluk oranı otomatik olarak yeterli olduğu için önemlidir.",
      "B) Etiketleme başarısının yeterli kabul edilip edilmeyeceği kullanım bağlamına (örn. arama vs tıp) ve ihtiyaçlarına göre değişebildiği için önemlidir.",
      "C) Sadece yazı tipi seçimini belirlediği için önemlidir.",
      "D) Sözcük türü etiketlemeyi tamamen gereksiz kıldığı için önemlidir.",
      "E) Karışıklık Matrisi (Confusion Matrix) içindeki değerleri rastgeleleştirdiği için önemlidir."
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Çünkü ticari ve yaşamsal hedefler etikatleyicinin tolere edebileceği kritik hataları belirler."
  },
  {
    id: "ch3_mc_38",
    index: 38,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Optik Karakter Tanıma Sistemi (OCR) Chapter 3'te hangi amaçla örneklenebilir?",
    options: [
      "A) Brill Dönüşümleri için zorunlu olan tek derlem olduğu için örneklenebilir.",
      "B) C7 Etiket Kümesi içindeki etiketleri otomatik olarak yok ettiği için örneklenebilir.",
      "C) Başarım beklentilerinin uygulama bağlamına ve senaryoya göre değişebileceğini göstermek (örneğin OCR hatalarının POS tag gücüyle azaltılması) için örneklenebilir.",
      "D) Tüm sözcük türü etiketlerini yalnızca resim boyutuna göre atadığı için örneklenebilir.",
      "E) Karışıklık Matrisi (Confusion Matrix) kullanmadan her zaman kusursuz sonuç verdiği için örneklenebilir."
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "OCR çıktılarında POS tag'leri ('f' ve 't' harf karışması gibi) kelime türü uyumlarına bakarak düzeltilebilir."
  },
  {
    id: "ch3_mc_39",
    index: 39,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Sesli Diyalog Sistemi (Voice Dialogue System) Chapter 3'te hangi değerlendirme fikrini destekler?",
    options: [
      "A) Sözcük türü etiketlemenin yalnızca yazılı sınavlarda kullanılabileceğini destekler.",
      "B) Etiketleyici doğruluğunun her zaman yüzde yüz olması gerektiğini destekler.",
      "C) Tüm etiketleme hatalarının anlamsāz olduğunu ve incelenmemesi gerektiğini destekler.",
      "D) Gürültü ve telaffuz gibi etkenler nedeniyle başarım ölçütünün uygulama koşullarına göre yorumlanması gerektiğini destekler.",
      "E) Kural tabanlı etiketlemenin hiçbir bağlam bilgisi kullanmaması gerektiğini destekler."
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Konuşma girdisindeki gürültüler etiketleme performansını düşürebilir ve toleransı değiştirir."
  },
  {
    id: "ch3_mc_40",
    index: 40,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 3,
    questionText: "Etiketleme Algoritması (Tagging Algorithm) için en kapsamlı tanım hangisidir?",
    options: [
      "A) Sadece belge kenar boşluklarını ayarlayan sayfa düzeni aracıdır.",
      "B) Yalnızca ses dosyasını büyüten ve metinle ilgilenmeyen donanım sürecidir.",
      "C) Derlemdeki tüm kelimeleri silerek etiketleme problemini ortadan kaldıran işlemdir.",
      "D) Etiketleme hatalarını bilerek artırmak için kullanılan rastgele seçim aracıdır.",
      "E) Kelimelere uygun sözcük türü etiketlerini atayan ve başarısı bağlam, veri ve değerlendirme ölçütleriyle incelenen algoritmadır."
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Dil işleme hattındaki tüm otomatik POS tagger yazılımlarıdır."
  },

  // SHORT_ANSWER (1 to 10)
  {
    id: "ch3_sa_1",
    index: 1,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 3,
    questionText: "Soru 1. POS (Sözcük Türü; Part-of-Speech) kavramını açıklayınız. İngilizcedeki temel sözcük sınıflarını ve çekim bilgisinin POS analizindeki önemini tartışınız.",
    correctAnswer: "POS, kelimelerin cümle içi dilbilgisel rollerine (isim, fiil, sıfat vb.) göre kategorize edilmesidir. İngilizcede isim, fiil, sıfat, zarf, zamir, bağlaç, edat, artikel/belirleyici ve ünlem olmak üzere temel sınıflar vardır. Çekim ekleri (örneğin çoğul '-s' veya geçmiş zaman '-ed') kelimenin türünü saptamada biçimbilimsel (morphological) devasa ipuçları vererek etiketleyicinin başarısını doğrudan katlar.",
    expectedAnswerDetail: "POS, kelimelerin cümle içi dilbilgisel rollerine (isim, fiil, sıfat vb.) göre kategorize edilmesidir. İngilizcede isim, fiil, sıfat, zarf, zamir, bağlaç, edat, artikel/belirleyici ve ünlem olmak üzere temel sınıflar vardır. Çekim ekleri (örneğin çoğul '-s' veya geçmiş zaman '-ed') kelimenin türünü saptamada biçimbilimsel (morphological) devasa ipuçları vererek etiketleyicinin başarısını doğrudan katlar."
  },
  {
    id: "ch3_sa_2",
    index: 2,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 3,
    questionText: "Soru 2. POS tagging işlemini dilbilimsel açıdan ve NLP (Doğal Dil İşleme) açısından karşılaştırınız.",
    correctAnswer: "Dilbilimsel olarak POS tagging, dildeki kelimelerin morfosentaktik yapısını çözmek ve dilbilgisel kuralları araştırmak/açıklamak için insan eliyle yapılan bilimsel bir tasniftir. NLP'de ise bu işlem girdi metnine algoritmayla (istatistiksel, kural tabanlı veya derin öğrenmeyle) otomatik olarak etiket basma sürecidir. NLP'de ana amaç sonraki aşamalar (çeviri, parsing, anlama) için temiz ve yapısal bir ön veri sağlamaktır.",
    expectedAnswerDetail: "Dilbilimsel olarak POS tagging, dildeki kelimelerin morfosentaktik yapısını çözmek ve dilbilgisel kuralları araştırmak/açıklamak için insan eliyle yapılan bilimsel bir tasniftir. NLP'de ise bu işlem girdi metnine algoritmayla (istatistiksel, kural tabanlı veya derin öğrenmeyle) otomatik olarak etiket basma sürecidir. NLP'de ana amaç sonraki aşamalar (çeviri, parsing, anlama) için temiz ve yapısal bir ön veri sağlamaktır."
  },
  {
    id: "ch3_sa_3",
    index: 3,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 3,
    questionText: "Soru 3. POS etiketlerinin NLU (Doğal Dil Anlama) sürecindeki yerini açıklayınız.",
    correctAnswer: "NLU'da bir metnin ne anlama geldiğini kavramak için kelimelerin ilişkilerini kurmak gerekir. POS etiketleri bu hiyerarşik yapılandırmada bir köprüdür. Kelimenin isim mi fiil mi olduğunu bilmeden (örn: 'book' -> kitap mı, rezervasyon yapmak mı?) bir parser doğru sözdizim ağacı kuramaz ve semantik analizci de kelimelerin ilişkilerini, eylemleri ve nesneleri doğru çözemez.",
    expectedAnswerDetail: "NLU'da bir metnin ne anlama geldiğini kavramak için kelimelerin ilişkilerini kurmak gerekir. POS etiketleri bu hiyerarşik yapılandırmada bir köprüdür. Kelimenin isim mi fiil mi olduğunu bilmeden (örn: 'book' -> kitap mı, rezervasyon yapmak mı?) bir parser doğru sözdizim ağacı kuramaz ve semantik analizci de kelimelerin ilişkilerini, eylemleri ve nesneleri doğru çözemez."
  },
  {
    id: "ch3_sa_4",
    index: 4,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 3,
    questionText: "Soru 4. PENN Treebank etiket kümesinin POS etiketlemede neden önemli olduğunu örneklerle açıklayınız.",
    correctAnswer: "PENN Treebank, standartlaştırılmış, çok detaylı bir etiket seti (tagset) kurarak araştırmacılar arası ortak bir dil ve veri seti sağlamıştır. Sadece 'isim' demek yerine NN (tekil), NNS (çoğul), NNP (tekil özel), NNPS (çoğul özel) ayrımları yaparak; veya fiil için VB, VBD, VBG ayrımı getirerek modellerin daha hassas kararlar vermesini ve kuralların daha net yazılmasını (örn: PDT, PRP$) sağlamıştır.",
    expectedAnswerDetail: "PENN Treebank, standartlaştırılmış, çok detaylı bir etiket seti (tagset) kurarak araştırmacılar arası ortak bir dil ve veri seti sağlamıştır. Sadece 'isim' demek yerine NN (tekil), NNS (çoğul), NNP (tekil özel), NNPS (çoğul özel) ayrımları yaparak; veya fiil için VB, VBD, VBG ayrımı getirerek modellerin daha hassas kararlar vermesini ve kuralların daha net yazılmasını (örn: PDT, PRP$) sağlamıştır."
  },
  {
    id: "ch3_sa_5",
    index: 5,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 3,
    questionText: "Soru 5. POS (Sözcük Türü) belirsizliği nedir? Aynı kelimenin farklı bağlamlarda farklı etiket alabilmesini örnekleyerek açıklayınız.",
    correctAnswer: "Belirsizlik (Ambiguity), bir kelimenin yazılışının aynı olmasına rağmen cümledeki konumuna ve bağlamına göre tamamen farklı etiketler alabilmesidir. Örneğin: 'I want to book (VB) a flight' cümlesinde 'book' bir fiildir. Ancak 'I read a book (NN)' cümlesinde aynı kelime isimdir. Benzer şeklide 'run' kelimesi de koşmak (VB) veya koşu (NN) olabilir.",
    expectedAnswerDetail: "Belirsizlik (Ambiguity), bir kelimenin yazılışının aynı olmasına rağmen cümledeki konumuna ve bağlamına göre tamamen farklı etiketler alabilmesidir. Örneğin: 'I want to book (VB) a flight' cümlesinde 'book' bir fiildir. Ancak 'I read a book (NN)' cümlesinde aynı kelime isimdir. Benzer şeklide 'run' kelimesi de koşmak (VB) veya koşu (NN) olabilir."
  },
  {
    id: "ch3_sa_6",
    index: 6,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 3,
    questionText: "Soru 6. Kural tabanlı POS tagging yaklaşımının çalışma mantığını, güçlü ve sınırlı yönleriyle açıklayınız.",
    correctAnswer: "Çalışma mantığı genelde iki adımlıdır: 1) Sözlükçe tabanlı olarak kelimenin alabileceği tüm olası etiketler listelenir. 2) Elle yazılmış bağlamsal arındırma kuralları (örn: 'bir artikelden sonra geliyorsa isim seç') uygulanarak belirsizlikler giderilir. Güçlü yönü; son derece açıklanabilir olması ve kuralı yazan uzmanın kontrolünde olmasıdır. Sınırlı yönü ise; kuralları yazmanın emek-yoğun olması ve dildeki binlerce istisnayı el yordamıyla kotarmanın imkansızlığıdır.",
    expectedAnswerDetail: "Çalışma mantığı genelde iki adımlıdır: 1) Sözlükçe tabanlı olarak kelimenin alabileceği tüm olası etiketler listelenir. 2) Elle yazılmış bağlamsal arındırma kuralları (örn: 'bir artikelden sonra geliyorsa isim seç') uygulanarak belirsizlikler giderilir. Güçlü yönü; son derece açıklanabilir olması ve kuralı yazan uzmanın kontrolünde olmasıdır. Sınırlı yönü ise; kuralları yazmanın emek-yoğun olması ve dildeki binlerce istisnayı el yordamıyla kotarmanın imkansızlığıdır."
  },
  {
    id: "ch3_sa_7",
    index: 7,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 3,
    questionText: "Soru 7. Stokastik POS tagging yaklaşımı ile kural tabanlı yaklaşım arasındaki temel farkları açıklayınız.",
    correctAnswer: "Stokastik yaklaşım, kurallar yerine tamamen istatistik tabanlı olasılıklara (örn: HMM geçiş ve emisyon frekanslarına) dayanır. Etiket kararını derlemden öğrendiği kelime sıklıklarıyla verir. Kural tabanlı yaklaşım ise uzmanların elle yazdığı gramer koşullarına dayanır. Stokastik yöntemler sıfır kural çabasıyla büyük verilerde çok daha esnek ve yüksek genelleme başarısı gösterir fakat açıklanabilirlikleri düşüktür.",
    expectedAnswerDetail: "Stokastik yaklaşım, kurallar yerine tamamen istatistik tabanlı olasılıklara (örn: HMM geçiş ve emisyon frekanslarına) dayanır. Etiket kararını derlemden öğrendiği kelime sıklıklarıyla verir. Kural tabanlı yaklaşım ise uzmanların elle yazdığı gramer koşullarına dayanır. Stokastik yöntemler sıfır kural çabasıyla büyük verilerde çok daha esnek ve yüksek genelleme başarısı gösterir fakat açıklanabilirlikleri düşüktür."
  },
  {
    id: "ch3_sa_8",
    index: 8,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 3,
    questionText: "Soru 8. Brill etiketleyicisinin hibrit POS etiketleme yaklaşımı içindeki rolünü ve TBL (Dönüşüm Tabanlı Öğrenme) mantığını açıklayınız.",
    correctAnswer: "Brill etiketleyicisi hibrit bir yapıdır; stokastik hız ile kuralsal netliği birleştirir. Önce her kelimeye unigram olasılığına göre en olası etiketi atar (başlangıç ataması). Ardından, TBL mantığıyla otomatik olarak öğrenilmiş hata azaltıcı 'dönüşüm kurallarını' (örn: 'NN etiketi alan bir kelimeden önce TO varsa bu etiketi VB yap') sırayla işleterek etiket dizisini kademe kademe kusursuzlaştırır.",
    expectedAnswerDetail: "Brill etiketleyicisi hibrit bir yapıdır; stokastik hız ile kuralsal netliği birleştirir. Önce her kelimeye unigram olasılığına göre en olası etiketi atar (başlangıç ataması). Ardından, TBL mantığıyla otomatik olarak öğrenilmiş hata azaltıcı 'dönüşüm kurallarını' (örn: 'NN etiketi alan bir kelimeden önce TO varsa bu etiketi VB yap') sırayla işleterek etiket dizisini kademe kademe kusursuzlaştırır."
  },
  {
    id: "ch3_sa_9",
    index: 9,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 3,
    questionText: "Soru 9. POS etiketleyicilerinin değerlendirilmesinde karışıklık matrisi ve hata analizi neden önemlidir?",
    correctAnswer: "Sadece tek bir genel doğruluk oranına (örn: %96) bakmak yeterli değildir, çünkü sistemin nerede tökezlediğini göstermez. Karışıklık matrisi (Confusion matrix), hangi etiketlerin (örn: sıfat olan JJ) hangi etiketlerle (örn: isim olan NN) ne kadar karıştığını hücrelerle gösterir. Hata analizi ise bu matris temelinde algoritmanın dilbilgisel eksikliklerini saptamamızı, sözlükçeyi geliştirmemizi veya dönüşüm kuralları yazmamızı sağlar.",
    expectedAnswerDetail: "Sadece tek bir genel doğruluk oranına (örn: %96) bakmak yeterli değildir, çünkü sistemin nerede tökezlediğini göstermez. Karışıklık matrisi (Confusion matrix), hangi etiketlerin (örn: sıfat olan JJ) hangi etiketlerle (örn: isim olan NN) ne kadar karıştığını hücrelerle gösterir. Hata analizi ise bu matris temelinde algoritmanın dilbilgisel eksikliklerini saptamamızı, sözlükçeyi geliştirmemizi veya dönüşüm kuralları yazmamızı sağlar."
  },
  {
    id: "ch3_sa_10",
    index: 10,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 3,
    questionText: "Soru 10. Başarılı bir POS tagging algoritmasının yalnızca yüksek doğruluk oranıyla değerlendirilmemesi gerektiğini açıklayınız.",
    correctAnswer: "POS etiketleyicinin başarısı entegre olduğu uygulamanın ihtiyaç duyduğu kritik eşiklere bağlıdır. Örneğin, tıp bilgi alanında %95 doğruluk, çok hayati bir terimin (ilaç ismi) yanlış etiketlenmesinden dolayı büyük bir risk doğurabilirken; genel bir arama motorunda tolere edilebilir. Bu nedenle yeterlilik, hata onarımı, alan hassasiyeti (domain adaptability) ve karışıklık matrisleri başarım ölçütleriyle bir arada değerlendirilmelidir.",
    expectedAnswerDetail: "POS etiketleyicinin başarısı entegre olduğu uygulamanın ihtiyaç duyduğu kritik eşiklere bağlıdır. Örneğin, tıp bilgi alanında %95 doğruluk, çok hayati bir terimin (ilaç ismi) yanlış etiketlenmesinden dolayı büyük bir risk doğurabilirken; genel bir arama motorunda tolere edilebilir. Bu nedenle yeterlilik, hata onarımı, alan hassasiyeti (domain adaptability) ve karışıklık matrisleri başarım ölçütleriyle bir arada değerlendirilmelidir."
  }
];
