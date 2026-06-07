import { Question, QuestionType } from "../../types";

export const chapter1Questions: Question[] = [
  // TRUE_FALSE (1 to 20)
  {
    id: "ch1_tf_1",
    index: 1,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "NLP (Natural Language Processing), metinde yalnızca bilgisayar programlama ile sınırlı bir alan olarak değil; dilbilim, hesaplamalı dilbilim, istatistiksel mühendislik, yapay zekâ ve makine öğrenmesi gibi alanlarla kesişen disiplinler arası bir teknoloji alanı olarak sunulmaktadır.",
    correctAnswer: "D",
    expectedAnswerDetail: "NLP disiplinler arası bir alandır; dilbilim, bilgisayar mühendisliği ve yapay zeka ortaklığına dayanır."
  },
  {
    id: "ch1_tf_2",
    index: 2,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Metne göre AI (Artificial Intelligence), NLP (Natural Language Processing) ile ilişkisizdir; çünkü doğal dilin anlaşılması yalnızca klasik dilbilgisi kurallarına bağlıdır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "NLP, Yapay Zeka (AI)'nın en önemli ve merkezsel dallarından biridir."
  },
  {
    id: "ch1_tf_3",
    index: 3,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "AI (Artificial Intelligence) Tutor 2.0 örneği, yalnızca temel komutlara cevap veren geleneksel sohbet robotlarından farklı olarak, doğal dilde bilgi temelli yanıtlar üretmeyi amaçlayan bir chatbot örneği olarak verilmiştir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Eğitim chatbotu veya akıllı öğretmen asistanları bilgi temelli ve dinamik yanıtlar sunmayı hedefler."
  },
  {
    id: "ch1_tf_4",
    index: 4,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "HCI (Human Computer Interaction), metinde doğal dil kullanımını dışlayan ve yalnızca klavye, fare veya ekran düğmeleriyle yapılan etkileşim türü olarak tanımlanmıştır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Doğal dil ve konuşma arayüzleri, modern HCI (İnsan-Bilgisayar Etkileşimi) alanının en kritik bileşenlerindendir."
  },
  {
    id: "ch1_tf_5",
    index: 5,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Dünya bilgisi, selamlaşma ve genel konuşmalar gibi basit el sıkışma diyaloglarını kapsar; ancak işlevsel bir chatbot oluşturmak için ortak bilgi ve sağduyu gerektirdiğinden geliştirilmesi zor bir görevdir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Dünya bilgisi (world knowledge) ve sağduyu (common sense) dil modellerinde modellenmesi en zor alanlardandır."
  },
  {
    id: "ch1_tf_6",
    index: 6,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Alan bilgisi, belirli bir konuya ait teknik uzmanlıktan çok, kullanıcının günlük selamlaşmalarına ve genel sohbetlerine verilen karşılıkları ifade eder.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Alan bilgisi (domain knowledge) tam tersine belirli bir teknik dalda (tıp, hukuk vb.) uzmanlık bilgisidir."
  },
  {
    id: "ch1_tf_7",
    index: 7,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Metinde, chatbotun belirli bir kitaptan öğrendiği alan bilgisinin bir bilgi ağacı veya ontoloji grafiği biçiminde düzenlenebileceği belirtilmektedir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Bilgi ağaçları ve ontolojiler uzmanlık (alan) bilgisini yapılandırılmış biçimde saklamaya yarar."
  },
  {
    id: "ch1_tf_8",
    index: 8,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Ontoloji grafiği, metinde yalnızca bir görsel çizim türü olarak kullanılmış; bilgi ve kavram ilişkilerini düzenleme işleviyle ilişkilendirilmemiştir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Ontoloji grafiği görsel çizim değil; bilgi, kavramlar ve bunların ilişkilerini hiyerarşik düzenleyen semantik bir yapıdır."
  },
  {
    id: "ch1_tf_9",
    index: 9,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Hesaplamalı dilbilim, metinde NLP (Natural Language Processing) ile ilişkili disiplinlerden biri olarak verilmiş ve dil modelleriyle bağlantılı biçimde ele alınmıştır.",
    correctAnswer: "D",
    expectedAnswerDetail: "NLP dilbilimsel süreçleri hesaplamalı modellerle ele alır."
  },
  {
    id: "ch1_tf_10",
    index: 10,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "İstatistiksel mühendislik, Chapter 1 içinde NLP (Natural Language Processing) ile ilişkili disiplinlerden biri olarak hiç anılmamıştır; yalnızca sonraki uygulama bölümlerinde geçmektedir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Birinci sorunun hemen başında istatistiksel mühendislik disiplinler arası NLP kesişimlerinde sayılmıştır."
  },
  {
    id: "ch1_tf_11",
    index: 11,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Metne göre makine öğrenmesi, modern NLP (Natural Language Processing) gelişmelerinde etkisini yitirmiş ve yalnızca eski kural tabanlı sistemlerin başka bir adı olarak kullanılmıştır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Makine öğrenmesi modern NLP'nin temel motorudur, etkisi katlanarak artmıştır."
  },
  {
    id: "ch1_tf_12",
    index: 12,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "AI (Artificial Intelligence) Tutor örneğinde veri madenciliği, büyük veri kümelerinde örüntü keşfetme süreci olarak ve makine öğrenmesi, istatistik ile veritabanı sistemlerinin kesişiminde açıklanmıştır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Makine öğrenmesi veri madenciliği ile istatistik/veritabanlarının kesiştiği yerde örüntü tanımayı sağlar."
  },
  {
    id: "ch1_tf_13",
    index: 13,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Ses işleme, metinde NLP (Natural Language Processing) ile kesişen alanlardan biri olarak anılır ve doğal dilin konuşma boyutuyla ilişkilidir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Ses işleme (speech processing) konuşulan dili tanıma ve sentezlemede temel NLP kollarındandır."
  },
  {
    id: "ch1_tf_14",
    index: 14,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Ses sentezi, metinde temel olarak metinlerden anahtar kelime çıkarma ve belge sınıflandırma görevi şeklinde tanımlanmıştır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Ses sentezi (text-to-speech) yazılı metnin sese dökülmesidir; sınıflandırma değildir."
  },
  {
    id: "ch1_tf_15",
    index: 15,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Turing Testi’nde bir insan yargıç, belirli bir konuşma sürecinde aldığı yanıtlara göre karşısındaki varlığın insan mı yoksa makine mi olduğuna karar vermeye çalışır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Turing testi zekayı diyalogsal taklit becerisiyle ölçme üzerine kuruludur."
  },
  {
    id: "ch1_tf_16",
    index: 16,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Metne göre makine zekâsının değerlendirilmesinde Turing Testi’nin temel ölçütü, sistemin kaynak kodunun insanlar tarafından incelenmesidir.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Kaynak kodun incelenmesi değil; sadece çıktı kalitesi ve insan gibi davranıp davranamayacağı esastır."
  },
  {
    id: "ch1_tf_17",
    index: 17,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Yazılı dil, metinde insan veya doğal dil bilgisini işleme, saklama ve sonraki kuşaklara aktarma işleviyle açıklanmıştır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Yazı, bilginin nesiller boyu kalıcı şekilde aktarılmasında temel araçtır."
  },
  {
    id: "ch1_tf_18",
    index: 18,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Sözlü dil, metinde öncelikle insan bilgisini gelecek kuşaklara kalıcı biçimde aktaran yazılı arşivleme sistemi olarak açıklanmıştır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Sözlü dil kalıcı yazılı arşivleme yapamaz, geçicidir; kalıcılığı sağlayan yazılı dildir."
  },
  {
    id: "ch1_tf_19",
    index: 19,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Ontoloji, metinde anlam ve bilgi gibi felsefi sorunlarla ilişkilendirilmiş; ayrıca insan dili ontoloji modelleri bağlamında NLP (Natural Language Processing) ile bağlantılandırılmıştır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Ontoloji felsefedeki 'varlık bilimi' kökeninden gelmekte olup NLP'de bilgi modelleme için uyarlanmıştır."
  },
  {
    id: "ch1_tf_20",
    index: 20,
    type: QuestionType.TRUE_FALSE,
    chapterId: 1,
    questionText: "Epistemoloji, Chapter 1’de konuşma tanıma için kullanılan bir spektrogram analizi yöntemi olarak tanımlanmıştır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Epistemoloji bilgi felsefesidir; spektrogram analizi ise ses dalgalarının grafik analizidir."
  },

  // FILL_BLANK (1 to 30)
  {
    id: "ch1_fill_1",
    index: 1,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "İnsan yazılı ve sözlü dilinin işlevsel çözümlemesini fonetik, fonoloji, morfoloji, sözdizim, anlambilim ve edimbilim gibi katmanlar üzerinden ele alan genel kavram __________ olarak adlandırılır.",
    correctAnswer: "Dilbilim",
    expectedAnswerDetail: "Dilbilim (veya İngilizcesiyle Linguistics), dilin katmanlarını sistemli olarak inceler."
  },
  {
    id: "ch1_fill_2",
    index: 2,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Konuşma seslerinin fiziksel üretimi ve algılanmasıyla ilgilenen; seslerin nasıl çıkarıldığını inceleyen dilbilim düzeyi __________ olarak adlandırılır.",
    correctAnswer: "Fonetik",
    expectedAnswerDetail: "Fonetik (Ses Bilgisi), konuşma seslerinin artikülasyonu ve fiziksel özellikleriyle ilgilenir."
  },
  {
    id: "ch1_fill_3",
    index: 3,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Bir dildeki seslerin nasıl düzenlendiğini, hangi ses birimlerinin anlam farkı yaratabildiğini inceleyen dilbilim düzeyi __________ olarak ifade edilir.",
    correctAnswer: "Fonoloji",
    expectedAnswerDetail: "Fonoloji (Ses Bilimi), seslerin dildeki dizge ve işlevsel örüntülerini araştırır."
  },
  {
    id: "ch1_fill_4",
    index: 4,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Kelimelerin biçimsel yapısını ve en küçük anlamlı ya da işlevsel dil birimlerini inceleyen düzey __________ olarak adlandırılır.",
    correctAnswer: "Morfoloji",
    expectedAnswerDetail: "Morfoloji (Biçim Bilgisi) kökler, ekler ve kelime yapısı üzerinde odaklanır."
  },
  {
    id: "ch1_fill_5",
    index: 5,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Kelimelerin cümle içinde nasıl düzenlendiğini, cümle örüntülerini ve kelime sırasından doğan yapısal ilişkileri inceleyen alan __________ olarak bilinir.",
    correctAnswer: "Sözdizim",
    expectedAnswerDetail: "Sözdizim (Sentaks) cümle düzeyindeki gramer ve öbek kurallarını yönetir."
  },
  {
    id: "ch1_fill_6",
    index: 6,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Kelime, ifade, cümle ve söylem düzeyinde anlamın nasıl oluştuğunu inceleyen ileri dil yapısı düzeyi __________ olarak adlandırılır.",
    correctAnswer: "Anlambilim",
    expectedAnswerDetail: "Anlambilim (Semantik) kelime ve ifadelerin doğrudan anlamlarını kapsar."
  },
  {
    id: "ch1_fill_7",
    index: 7,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Dilin gerçek kullanım bağlamında, konuşanın niyeti ve ifadenin etkisiyle birlikte yorumlanmasını inceleyen alan __________ olarak tanımlanır.",
    correctAnswer: "Edimbilim",
    expectedAnswerDetail: "Edimbilim (Pragmatik) kelimelerin bağlamsal ve niyet odaklı kullanımını inceler."
  },
  {
    id: "ch1_fill_8",
    index: 8,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Cümlelerin ötesine geçen, bağlam ve cümleler arası anlam ilişkilerini kapsayan dil kullanımı düzeyi __________ kavramıyla ifade edilir.",
    correctAnswer: "Söylem",
    expectedAnswerDetail: "Söylem (Discourse) birden fazla cümle arasındaki bağ ve tutarlılığı ele alır."
  },
  {
    id: "ch1_fill_9",
    index: 9,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Kelime dağarcığını, kelime biçimlerinden türemiş biçimlere uzanan yapıları ve söz varlığını inceleyen çalışma alan __________ olarak adlandırılır.",
    correctAnswer: "Sözlüksel Analiz",
    expectedAnswerDetail: "Sözlüksel düzey (lexicon) dildeki tüm kelime varlığını ve sözcük morfolojilerini temsil eder."
  },
  {
    id: "ch1_fill_10",
    index: 10,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Bir ifadenin, cümlenin ya da kelimenin birden fazla biçimde yorumlanabilmesi NLP (Natural Language Processing) bağlamında __________ olarak adlandırılır.",
    correctAnswer: "Belirsizlik",
    expectedAnswerDetail: "Belirsizlik (Ambiguity), doğal dillerin çözülmesi en zor olan doğasından kaynaklanır."
  },
  {
    id: "ch1_fill_11",
    index: 11,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Bir kelimenin anlamının bağlama göre değişmesi sonucunda ortaya çıkan belirsizlik türü __________ olarak adlandırılır.",
    correctAnswer: "Sözcüksel Belirsizlik",
    expectedAnswerDetail: "Kelimenin hangi anlama geldiğinin bağlamdan seçilmesi gerekir (WSD - Word Sense Disambiguation)."
  },
  {
    id: "ch1_fill_12",
    index: 12,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Bir cümlenin farklı sözdizimsel yapılara ayrıştırılabilmesi sonucunda ortaya çıkan belirsizlik türü __________ olarak bilinir.",
    correctAnswer: "Sözdizimsel Belirsizlik",
    expectedAnswerDetail: "Diğer bir adıyla Yapısal Belirsizlik (Structural Ambiguity), cümlenin farklı parse ağaçlarına sahip olmasıdır."
  },
  {
    id: "ch1_fill_13",
    index: 13,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Bir cümledeki kelime veya ifadelerin anlamlarının yanlış ya da farklı biçimde yorumlanabilmesi __________ olarak adlandırılır.",
    correctAnswer: "Anlamsal Belirsizlik",
    expectedAnswerDetail: "Anlamsal belirsizlik (Semantic Ambiguity), anlam eşleşmesindeki belirsizliktir."
  },
  {
    id: "ch1_fill_14",
    index: 14,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Bağlam yeterince açık olmadığında, örneğin “I like that too” ifadesinde “that” öğesinin neye gönderme yaptığının belirsiz kalması __________ örneğidir.",
    correctAnswer: "Referans Belirsizliği",
    expectedAnswerDetail: "Veya Edimbilimsel (Pragmatik) Belirsizlik olarak adlandırılır. Göndergenin net olmaması durumudur."
  },
  {
    id: "ch1_fill_15",
    index: 15,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Bir doğal dildeki metni ya da ifadeyi başka bir doğal dile bilgisayar aracılığıyla dönüştürmeyi amaçlayan erken NLP (Natural Language Processing) uygulaması __________ olarak adlandırılır.",
    correctAnswer: "Makine Çevirisi",
    expectedAnswerDetail: "Makine Çevirisi (Machine Translation - MT) en eski NLP hedeflerindendir."
  },
  {
    id: "ch1_fill_16",
    index: 16,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Önceden tanımlanmış kurallara göre çalışan ve erken dönem dil işleme yaklaşımlarında sık kullanılan sistem türü __________ olarak ifade edilir.",
    correctAnswer: "Kural Tabanlı Sistem",
    expectedAnswerDetail: "Kuralları insanların elle kodladığı kural tabanlı (rule-based) sistemlerdir."
  },
  {
    id: "ch1_fill_17",
    index: 17,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Dil işleme problemedi üzerine olasılıksal hesaplamalara dayanan yöntemler metinde __________ olarak adlandırılır.",
    correctAnswer: "İstatistiksel Yöntemler",
    expectedAnswerDetail: "Derlemlerdeki olasılık dağılımlarına ve sıklıklara dayanan istatistiksel (statistical) modellerdir."
  },
  {
    id: "ch1_fill_18",
    index: 18,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Noam Chomsky’nin dilbilim alanındaki çalışmalarıyla ilişkilendirilen ve insan dilinin temel yapısını açıklamaya çalışan bilimsel yaklaşım __________ olarak bilinir.",
    correctAnswer: "Üretken Dilbilgisi",
    expectedAnswerDetail: "Üretken Dilbilgisi yaklaşımı (Generative Grammar), zihnimizdeki doğuştan gelen kuralları modeller."
  },
  {
    id: "ch1_fill_19",
    index: 19,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "NLP (Natural Language Processing) tarihinde anlam temsillerini şekillendirmek için bilginin yapay zekâ sistemlerinde düzenlenmesi ve kullanılabilir hale getirilmesi __________ ile ilişkilendirilmiştir.",
    correctAnswer: "Bilgi Temsili",
    expectedAnswerDetail: "Bilgi Temsili (Knowledge Representation - KR), AI modellerinde bilginin semantik saklanmasıdır."
  },
  {
    id: "ch1_fill_20",
    index: 20,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Yapay zekâ ajanlarının bilgi ve anlam temsili için kullanılan, metinde knowledge engineering kapsamında anılan semantik yapı __________ olarak adlandırılır.",
    correctAnswer: "Ontoloji",
    expectedAnswerDetail: "Ontolojiler (Ontologies), kavramların ve sınıfların semantik ve hiyerarşik ilişkilerini tanımlar."
  },
  {
    id: "ch1_fill_21",
    index: 21,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "BASEBALL sistemi, insan-bilgisayar etkileşimi için geliştirilen Q&A (Question and Answering) tabanlı bir __________ örneği olarak sunulur.",
    correctAnswer: "Soru Yanıtlama Sistemi",
    expectedAnswerDetail: "Soru Yanıtlama (Question Answering) alanında geliştirilen ilk bilgisayarlı kapalı-alan sistemlerindendir."
  },
  {
    id: "ch1_fill_22",
    index: 22,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Kullanıcının doğal dilde sorduğu sorulara bilgisayarın uygun yanıt üretmesini amaçlayan bilişsel yapı __________ olarak adlandırılır.",
    correctAnswer: "Soru Yanıtlama",
    expectedAnswerDetail: "Kullanıcı girdisini analiz edip bilgi tabanından cevap üreten Soru Yanıtlama sistemidir."
  },
  {
    id: "ch1_fill_23",
    index: 23,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Marvin Minsky’nin geliştirdiği sistemde, sorular ve yanıtlar arasında bilgiye dayalı yorum üretmek için kullanılan yapı __________ olarak ifade edilir.",
    correctAnswer: "Çerçeve",
    expectedAnswerDetail: "Minsky'nin önerdiği 'Çerçeve' (Frame) kuramı, insan ve bilgisayar belleğinde olayları nesneler/özelliklerle saklar."
  },
  {
    id: "ch1_fill_24",
    index: 24,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "William A. Woods tarafından 1970 yılında doğal dil girdisini temsil etmek için önerilen kavramsal yapı __________ olarak adlandırılır.",
    correctAnswer: "Artırılmış Geçiş Ağları",
    expectedAnswerDetail: "Veya ATN (Augmented Transition Networks) olarak adlandırılan yapı dilbilgisel ve semantik ayrıştırmada kullanılmıştır."
  },
  {
    id: "ch1_fill_25",
    index: 25,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "NLP (Natural Language Processing) araştırmalarının 1970ler ve 1980ler döneminde yöneldiği, bilginin bilgisayar tarafından işlenebilir biçimde modellenmesini ifade eden alan __________ olarak adlandırılır.",
    correctAnswer: "Anlam Temsili",
    expectedAnswerDetail: "Anlam Temsili (Meaning Representation) çalışmaları bilginin mantıksal gösterimleridir."
  },
  {
    id: "ch1_fill_26",
    index: 26,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Grammatical logic döneminde NLP (Natural Language Processing) araştırmalarının bilgi temsili ve akıl yürütme ile birlikte yöneldiği mantıksal yapı __________ olarak ifade edilir.",
    correctAnswer: "Birinci Derece Yüklem Mantığı",
    expectedAnswerDetail: "FOPC (First-Order Predicate Calculus) semantik doğrulamada kullanılan en eski matematiksel/mantıksal formattır."
  },
  {
    id: "ch1_fill_27",
    index: 27,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Söylem ve bağlamın anlam temsiliyle ilişkilendirilen, 1970ler ve 1980ler dönemindeki önemli dilbilimsel yaklaşımlardan biri __________ olarak adlandırılır.",
    correctAnswer: "Söylem Analizi",
    expectedAnswerDetail: "Cümleler arası ilişkileri inceleyen Söylem (Discourse) analizidir."
  },
  {
    id: "ch1_fill_28",
    index: 28,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Cümleleri yapısal olarak çözümleyip dilbilgisel parçalarına ayırmak için kullanılan bilgisayar aracı __________ olarak bilinir.",
    correctAnswer: "Ayrıştırıcı",
    expectedAnswerDetail: "Veya İngilizcesiyle Parser adlandırılan araç, kurallara göre sözdizim ağacı üretir."
  },
  {
    id: "ch1_fill_29",
    index: 29,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Büyük metin koleksiyonları üzerinden dilin yapısını, örüntülerini ve kullanım biçimlerini ampirik inceleyen temel yaklaşım __________ olarak adlandırılır.",
    correctAnswer: "Derlem Dilbilimi",
    expectedAnswerDetail: "Derlem Dilbilimi (Corpus Linguistics) geniş veri yığınları üzerinden gerçek dildeki istatistikleri inceler."
  },
  {
    id: "ch1_fill_30",
    index: 30,
    type: QuestionType.FILL_BLANK,
    chapterId: 1,
    questionText: "Derin öğrenme mimarilerinin temel model ailesi olarak, NLP (Natural Language Processing) alanında son yirmi yıldaki ilerlemeleri hızlandıran yapı __________ olarak adlandırılır.",
    correctAnswer: "Yapay Sinir Ağları",
    expectedAnswerDetail: "Veya Sinir Ağları (Neural Networks) derin öğrenmenin temel taşlarıdır."
  },

  // MULTIPLE_CHOICE (1 to 30)
  {
    id: "ch1_mc_1",
    index: 1,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "RNN (Tekrarlayan Sinir Ağı) modellerinin, bölümde anlatılan doğal dil işleme gelişim çizgisinde öne çıkmasının temel nedeni aşağıdakilerden hangisidir?",
    options: [
      "A) Yalnızca önceden yazılmış kural listeleriyle çalışmaları",
      "B) Metinleri hiçbir veri kullanmadan doğrudan ontoloji grafiğine dönüştürmeleri",
      "C) Sıralı verileri işlerken geçmiş bilgiyi gizli durum aracılığıyla koruyabilmeleri",
      "D) Bütün sözdizim ayrıştırıcılarını gereksiz hale getirmeleri",
      "E) Sadece konuşma sentezi üretmek için kullanılmaları"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "RNN'lerin gücü, sıralı verilerde (metin vb.) geçmiş adımlardaki bilgileri gizli durum (hidden state) ile sonraki adımlara taşıyabilmesidir."
  },
  {
    id: "ch1_mc_2",
    index: 2,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "LSTM (Uzun Kısa Süreli Bellek Ağı) modellerinin temel geliştirilme gerekçesi aşağıdakilerden hangisidir?",
    options: [
      "A) Uzun dizilerde bağlamsal bilginin daha uzun süre korunmasını sağlamak",
      "B) Konuşma seslerini yalnızca frekans tablolarına dönüştürmek",
      "C) Makine çevirisinde doğallık ve doğruluk dengesini bütünüyle ortadan kaldırmak",
      "D) Her doğal dil girdisini tek kelimelik belirteçlere indirmek",
      "E) Bilgi tabanındaki tüm yanıtları rastgele seçmek"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "LSTM'ler, standart RNN'lerdeki kaybolan gradyan problemi (vanishing gradient) nedeniyle oluşan uzun vadeli bağımlılıkları korumada yetersizliği çözmek, bağlam bilgisini uzun diziler boyunca saklamak için özel kapı yapıları ile tasarlanmıştır."
  },
  {
    id: "ch1_mc_3",
    index: 3,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Transformer mimarisinin bölümde “asıl kırılma” olarak sunulmasının en uygun açıklaması aşağıdakilerden hangisidir?",
    options: [
      "A) Yalnızca konuşma tanıma için fonetik kurallar üretmesi",
      "B) Dilbilimsel belirsizliği tamamen ortadan kaldırması",
      "C) Sadece küçük veri kümeleriyle çalışacak şekilde tasarlanması",
      "D) Sıralı işlemeyi öz dikkat temelli paralel işlemeyle değiştirerek büyük ölçekli metin işlemeyi kolaylaştırması",
      "E) Tüm bilgi erişimi sistemlerini soru yanıtlama sistemlerine dönüştürmesi"
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Transformer, sıralı (adım adım) işlemi ortadan kaldırıp tüm kelimeleri aynı anda paralel işleyerek büyük ölçeklenebilirlik sağlar."
  },
  {
    id: "ch1_mc_4",
    index: 4,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Öz dikkat mekanizmasının Transformer mimarisi içindeki işlevi aşağıdakilerden hangisidir?",
    options: [
      "A) Cümledeki tüm kelimeleri alfabetik sıraya dizmek",
      "B) Cümledeki kelimelerin birbirlerine göre önemini ağırlıklandırmak",
      "C) Konuşma sinyalini yalnızca ses yüksekliğine göre sınıflandırmak",
      "D) Bilgi tabanındaki cevapları elle sıralamak",
      "E) Anlamsal analiz yerine yalnızca sözcük sayımı yapmak"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Öz dikkat (self-attention) mekanizması, cümledeki her kelimenin cümledeki diğer tüm kelimelerle olan semantik bağlama göre önem derecesini (ağırlık) dinamik olarak öğrenir."
  },
  {
    id: "ch1_mc_5",
    index: 5,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "LLM (Büyük Dil Modeli) kavramı bölümde en çok hangi gelişmeyle ilişkilendirilir?",
    options: [
      "A) Sadece kural tabanlı çeviri tablolarının geliştirilmesiyle",
      "B) Fonetik ve fonoloji düzeylerinin tamamen dışlanmasıyla",
      "C) Tek bir alan uzmanı sisteminin elle kodlanmasıyla",
      "D) Sözdizim hatalarının kullanıcı tarafından düzeltilmesiyle",
      "E) Transformer mimarisinin büyük miktarda metni ölçeklenebilir biçimde işleyebilmesiyle"
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Büyük Dil Modelleri (LLM), donanım ve Transformer yapısının paralel işlem yetenekleri sayesinde milyarlarca parametreli devasa veri kümelerinde eğitilip ölçeklenmiştir."
  },
  {
    id: "ch1_mc_6",
    index: 6,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "BERT (Transformer'lardan Çift Yönlü Kodlayıcı Temsilleri) modelinin bölümde vurgulanan temel özelliği aşağıdakilerden hangisidir?",
    options: [
      "A) Bağlamı iki yönden aynı anda okuyarak doğal dil anlama görevlerinde güçlü sonuçlar üretmesi",
      "B) Sadece tek yönlü metin üretimi için tasarlanmış olması",
      "C) Konuşma seslerini doğrudan spektrograma dönüştürmesi",
      "D) Bilgi erişimi sistemlerinde belge saklamayı yasaklaması",
      "E) Doğal dil üretimini kural tabanlı sistemlerle sınırlaması"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "BERT, çift yönlü (bidirectional) yapısı sayesinde bir kelimenin hem öncesindeki hem de sonrasındaki kelimeleri aynı anda hesaba katarak güçlü bir dil anlama (NLU) sağlar."
  },
  {
    id: "ch1_mc_7",
    index: 7,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "GPT (Üretken Önceden Eğitilmiş Transformer) model ailesi bölümde hangi özellik üzerinden anlatılır?",
    options: [
      "A) Yalnızca sözlükbilimsel kök bulma işlemi yapması",
      "B) İnsan konuşmasını tamamen fonoloji düzeyinde incelemesi",
      "C) Önceden eğitilmesiş üretken modeller olarak metin üretme ve dil görevlerinde ölçeklenme göstermesi",
      "D) Sadece bilgi çıkarımı sistemlerinde belge biçimlendirmesi yapması",
      "E) Hiçbir bağlam bilgisi kullanmadan rastgele cevap üretmesi"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "GPT, tek yönlü (autoregressive) üretken dil modelleme üzerine ön eğitim alıp, sıfır veya az örnekleme ile dil görevlerinde devasa bir ölçeklenme yeteneği göstermiştir."
  },
  {
    id: "ch1_mc_8",
    index: 8,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Sıfır örnekli öğrenme (Zero-shot learning) kavramı için en uygun açıklama aşağıdakilerden hangisidir?",
    options: [
      "A) Bir sistemin her görev için binlerce elle etiketlenmiş örneğe zorunlu olarak ihtiyaç duyması",
      "B) Sistemin yalnızca fonetik sesleri analiz etmesi",
      "C) Bir modelin sadece aynı cümleyi tekrar etmesi",
      "D) Bilgi tabanından yanıt seçmenin kurallarla yapılması",
      "E) Modelin açıkça eğitilmediği bir görevi örnek verilmeden gerçekleştirebilmesi"
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Sıfır örnekli öğrenme, modelin bir görevi yerine getirirken o göreve özel hiçbir girdi-çıktı örneği görmeden sadece talimat (prompt) ile görevi yapabilmesidir."
  },
  {
    id: "ch1_mc_9",
    index: 9,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Az örnekli öğrenme (Few-shot learning) kavramı aşağıdakilerden hangisiyle en iyi açıklanır?",
    options: [
      "A) Modelin tüm bilgiyi yalnızca sabit kural dosyalarından alması",
      "B) Modelin çok az örnekle (1-5 örnek gibi) yeni bir görevi yerine getirebilmesi",
      "C) Modelin yalnızca ses sentezi yapması",
      "D) Modelin sözdizimsel çözümlemeyi tamamen kaldırması",
      "E) Modelin sadece bilgi erişimi belgelerini listelemesi"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Az örnekli öğrenmede modele yapması gereken işe dair birkaç örnek sunulur (In-context learning)."
  },
  {
    id: "ch1_mc_10",
    index: 10,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Diyalogsal yapay zekâ kavramı, bölümdeki ChatGPT ve benzeri sistemler bağlamında en çok hangi işleve karşılık gelir?",
    options: [
      "A) Sadece veri tabanı dosyalarını sıkıştırma işlevine",
      "B) Cümleleri yalnızca kelime uzunluğuna göre sıralama işlevine",
      "C) Konuşma tanımayı tamamen devre dışı bırakma işlevine",
      "D) Kullanıcıyla doğal dilde etkileşim kurma ve yanıt üretme işlevine",
      "E) Yalnızca dilbilgisi hatalarını elle düzeltme işlevine"
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Diyalogsal AI sohbet robotları, kullanıcılardan gelen sorulara doğal ve sürdürülebilir bir diyalog penceresinde yanıt üretmeyi hedefler."
  },
  {
    id: "ch1_mc_11",
    index: 11,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "NLU (Doğal Dil Anlama) bölümde hangi süreç olarak tanımlanır?",
    options: [
      "A) Bilgisayarın yalnızca yazı tipi biçimlendirmesi yapması",
      "B) Metin belgelerini alfabetik sırada saklama süreci",
      "C) Bilgi tabanındaki cevapların rastgele seçilmesi",
      "D) Kullanıcı yanıtlarının sadece sesli okunması",
      "E) Konuşulan dili tanıma ve anlama süreci"
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "NLU, düz metin veya ses formundaki girdi dilini bilgisayarın içsel anlam temsillerine ve semantik formata dönüştürerek anlama sürecidir."
  },
  {
    id: "ch1_mc_12",
    index: 12,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "KAI (Bilgi Edinimi ve Çıkarım) bileşeninin doğal dil işleme sistemindeki rolü aşağıdakilerden hangisidir?",
    options: [
      "A) Girdiyi yalnızca ses dalgası olarak saklamak",
      "B) NLU (Doğal Dil Anlama) sonrası uygun yanıtı üretmek için bilgi edinimi ve çıkarım yapmak",
      "C) Cümledeki tüm bağlam bilgisini silmek",
      "D) Sözdizim hatalarını bilinçli olarak artırmak",
      "E) Metni yalnızca görüntü dosyasına çevirmek"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "KAI, NLU tarafından anlamlandırılmış sorguları alır, bilgi tabanı üzerinden mantıksal akıl yürütme (inference) ve çıkarım yaparak uygun bilgi yapısı oluşturur."
  },
  {
    id: "ch1_mc_13",
    index: 13,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "NLG (Doğal Dil Üretimi) bileşeni bölümde hangi görevle ilişkilendirilir?",
    options: [
      "A) Yanıt, cevap ve geri bildirimi doğal dilde üretmek",
      "B) Ses sinyalindeki frekansları yalnızca grafikleştirmek",
      "C) Belge arşivlerini kullanıcıya soru sormadan sıralamak",
      "D) Morfolojik çözümlemeyi devre dışı bırakmak",
      "E) Tüm konuşmaları anlamsız belirteçlere bölmek"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "NLG, içsel semantik veya mantıksal anlam temsillerini insanların okuyup okuyabileceği doğal, akıcı bir dil dizisine dönüştürür."
  },
  {
    id: "ch1_mc_14",
    index: 14,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Konuşma tanıma aşamasının NLU (Doğal Dil Anlama) içindeki yeri ve işlevi için en doğru ifade hangisidir?",
    options: [
      "A) Son aşamadır ve yalnızca bilgi tabanından cevap seçer",
      "B) Sadece duygu sınıflandırması yapar",
      "C) Yalnızca metin belgelerini depolar",
      "D) İlk aşamadır ve konuşulan dili fonetik, fonolojik ve morfolojik düzeylerde işler",
      "E) Sözdizim ayrıştırıcılarının yerine geçen kural tablosudur"
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Ses biçimindeki dilin işlenmesinde konuşma tanıma (speech recognition / ASR) ses dalgalarını kelimelere dökerek en başta yer alır."
  },
  {
    id: "ch1_mc_15",
    index: 15,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "İfade ya da sözce (Utterance) kavramı, bölümdeki konuşma tanıma bağlamında aşağıdakilerden hangisine karşılık gelir?",
    options: [
      "A) Bilgi tabanındaki sabit yanıt listesine",
      "B) Ses dosyasının depolandığı klasöre",
      "C) Kullanıcının söylediği ya da sisteme verdiği dilsel girdiye",
      "D) Transformer mimarisinin parametre sayısına",
      "E) Duygu etiketlerinin renk koduna"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Sözce (Utterance), bir konuşmacının tek bir konuşma sırasındaki kesintisiz konuşma ürünü ya da dil girdisidir."
  },
  {
    id: "ch1_mc_16",
    index: 16,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Belirteç (Token) kavramı için en uygun açıklama aşağıdakilerden hangisidir?",
    options: [
      "A) Sadece bir yapay zekâ sisteminin adı",
      "B) Metnin ya da konuşmanın kelime, cümle veya parça düzeyinde ayrılmış birimi",
      "C) Yalnızca görüntü işleme modelinin çıktısı",
      "D) Bilgi erişimi sistemlerinde kullanılan dosya uzantısı",
      "E) Doğal dil üretiminde kullanılan ses kartı"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Token, dil modellerinin işleyebileceği en küçük anlamlı alt birim veya sözcüktür."
  },
  {
    id: "ch1_mc_17",
    index: 17,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Spektrogram analizi, konuşma tanıma modellerinde hangi amaçla kullanılır?",
    options: [
      "A) Soru yanıt sistemlerinde cevap anahtarını gizlemek için",
      "B) Cümleleri anlamsal olarak yanlış hale getirmek için",
      "C) Metin belgelerini elle indekslemek için",
      "D) BERT modelini tek yönlü yapmak için",
      "E) Konuşma sesindeki farklı frekans özelliklerini çıkarmak için"
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Spektrogram, ses dalgasındaki frekansların zaman içerisindeki genlik (yoğunluk) değişimlerini gösteren 2 boyutlu bir görsel temsildir ve ses işlemede temel girdilerdendir."
  },
  {
    id: "ch1_mc_18",
    index: 18,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Sözdizim analizi (Parsing), NLU (Doğal Dil Anlama) sürecinde hangi iki temel amaca hizmet eder?",
    options: [
      "A) Metni görüntüye çevirmek ve yazı tipini büyütmek",
      "B) Ses yüksekliğini ölçmek ve hoparlör çıkışı üretmek",
      "C) Duygu sınıfı atamak ve bilgi tabanını silmek",
      "D) Cümlenin sözdizimsel doğruluğunu denetlemek ve kelimeler arası yapısal ilişkileri çözümlemek",
      "E) Sadece kelime köklerini alfabetik sıraya dizmek"
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Sözdizim (Syntax) analizi, hem cümlenin dilbilgisel kurallara uyup uymadığını kontrol eder hem de öbek yapılarını ve kelimeler arası bağımlılık ağacını çıkarır."
  },
  {
    id: "ch1_mc_19",
    index: 19,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Sözdizim ayrıştırıcısının “oranges to the boys” gibi bir ifadeyi reddetmesi hangi gerekçeyle açıklanır?",
    options: [
      "A) İfadenin sözdizimsel hata içermesiyle",
      "B) İfadenin çok uzun bir paragraf olmasıyla",
      "C) İfadenin duygu sınıfının olumlu olmasıyla",
      "D) İfadenin bilgi tabanında çok fazla yanıt üretmesiyle",
      "E) İfadenin Transformer mimarisine ait olmasıyla"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Gramere uymayan, kelime sıralaması ve öbek yapısı bozuk diziler parser tarafından reddedilir."
  },
  {
    id: "ch1_mc_20",
    index: 20,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Anlamsal analiz (Semantic analysis), NLU (Doğal Dil Anlama) içinde hangi görevi üstlenir?",
    options: [
      "A) Konuşma sinyalinin frekansını görselleştirmek",
      "B) Yalnızca kelime sayısını hesaplamak",
      "C) Cümle veya sözcenin doğru anlamını çıkarmak ve anlamsız ifadeleri ayırt etmek",
      "D) Bilgi erişimi sistemindeki belge sırasını rastgele değiştirmek",
      "E) Doğal dil üretimini tamamen durdurmak"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Anlamsal analiz, bağlamdan bağımsız olarak semantik kurallar doğrultusunda kelimelerin gerçek dünyada karşılık bulduğu mantıksal anlamı çözümler."
  },
  {
    id: "ch1_mc_21",
    index: 21,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Anlamsal çözümleyicinin “hot snowflakes” (sıcak kar taneleri) gibi bir ifadeyi reddetmesi neyi gösterir?",
    options: [
      "A) İfadenin yalnızca yazım yanlışı içerdiğini",
      "B) İfadenin bilgi erişimi açısından çok başarılı olduğunu",
      "C) İfadenin fonetik olarak çözümlenemediğini",
      "D) Sözdizimsel olarak mümkün olsa da anlamsal açıdan tutarsız olabileceğini",
      "E) İfadenin mutlaka doğru bir makine çevirisi olduğunu"
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "'Kaynayan buz', 'sıcak kar tanesi' gibi kalıplar dilbilgisel olarak (özne-sıfat uyumu) mükemmel olsa da, dünya bilgisi ve anlamsal mantık (selectional restriction) kurallarına göre birbiriyle çelişir ve semantik hata olarak elenir."
  },
  {
    id: "ch1_mc_22",
    index: 22,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Edimbilimsel analiz (Pragmatic analysis), bölümde verilen “will you crack open the door? I’m getting hot.” örneğinde neden gereklidir?",
    options: [
      "A) “Crack” kelimesinin bağlamda “kırmak” değil “hafifçe açmak” anlamında yorumlanması gerektiği için",
      "B) Cümlenin hiçbir kelime içermediği için",
      "C) Cümlenin sadece belge saklama işlemi olduğu için",
      "D) Konuşma tanımanın bu aşamada tamamen devre dışı kalması gerektiği için",
      "E) Sistemin yanıt vermeden yalnızca veriyi silmesi gerektiği için"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Pragmatikte asıl amaç kelimelerin sözlük anlamının ötesinde, konuşmacının niyetini (kapıyı hafifçe aralamak) ve sosyal bağlamı kavramaktır."
  },
  {
    id: "ch1_mc_23",
    index: 23,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Bağlamsal bilgi, NLU (Doğal Dil Anlama) sistematik diyagramındaki işlevi bakımından hangi aşamanın yorumunu özellikle destekler?",
    options: [
      "A) Yalnızca yazı tipi seçimini",
      "B) Sadece ses dosyasının sıkıştırılmasını",
      "C) Edimbilimsel analiz aşamasını",
      "D) Bilgi tabanının fiziksel depolanmasını",
      "E) Belge sayfa numaralandırmasını"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Pragmatik (edimbilim), bağlam bilgisine (kim, nerede, kime, ne amaçla söylüyor) doğrudan muhtaçtır."
  },
  {
    id: "ch1_mc_24",
    index: 24,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Hedef anlam temsili, NLU (Doğal Dil Anlama) sürecinde en doğru biçimde nasıl konumlandırılır?",
    options: [
      "A) Sadece ham ses dalgasının başlangıç biçimi olarak",
      "B) Bilgi tabanında rastgele saklanan ilk belge olarak",
      "C) Sözdizim hatalarını artırmak için kullanılan ara komut olarak",
      "D) Duygu etiketlerini renklendiren grafik olarak",
      "E) Konuşma girdisinin analizlerden sonra ulaştırıldığı anlam çıktısı olarak"
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "NLU sürecinin tamamlayıcı nihai hedefi, girdiyi bilgisayarın mantıksal çıkarım yapabileceği biçimsel bir anlam temsiline (FOPC vb.) dönüştürmektir."
  },
  {
    id: "ch1_mc_25",
    index: 25,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "IE (Bilgi Çıkarımı) uygulamasının temel amacı aşağıdakilerden hangisidir?",
    options: [
      "A) Kullanıcıya herhangi bir belge göstermeden yalnızca ses üretmek",
      "B) Metinlerden, sözcelerden veya çoklu ortam içeriklerinden anahtar bilgileri otomatik olarak çıkarmak",
      "C) Bütün doğal dil girdilerini anlamsız hale getirmek",
      "D) Sözdizim ayrıştırıcısını devre dışı bırakmak",
      "E) Cümlelerdeki tüm bağlam bilgisini yok saymak"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Bilgi Çıkarımı (Information Extraction), yapılandırılmamış düz metinlerden varlıkları (kişi, tarih, para vb.) ve ilişkileri bularak yapılandırılmış tablolara/veritabanlarına kaydetme işlemidir."
  },
  {
    id: "ch1_mc_26",
    index: 26,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "IR (Bilgi Erişimi) uygulamasının bölümdeki tanımına en uygun seçenek hangisidir?",
    options: [
      "A) Kullanıcının sesini insan sesine yakın biçimde yeniden üretmek",
      "B) Anlamsal olarak yanlış ifadeleri reddetmek",
      "C) Belgelerden, kaynak depolarından ve bilgi tabanlarından ilgili bilgiyi organize etmek, depolamak, değerlendirmek ve getirmek",
      "D) Sadece sıfır örnekli öğrenme ile yeni görev yapmak",
      "E) Cümleleri fonolojik kurallara göre seslendirmek"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Bilgi Erişimi (Information Retrieval), arama motorlarının temelidir; milyonlarca doküman arasından sorguya en uygun olanları sıralayıp getirme sürecidir."
  },
  {
    id: "ch1_mc_27",
    index: 27,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Duygu analizi uygulaması bölümde hangi veri ve amaçla ilişkilendirilir?",
    options: [
      "A) Yalnızca matematiksel kanıtların sembolik doğruluğunu denetlemekle",
      "B) Sadece konuşmadaki frekans çizgilerini ayırmakla",
      "C) Bilgi tabanındaki tüm cevapları elle yazmakla",
      "D) Sözdizimsel hataları kullanıcıya gizlemekle",
      "E) Sosyal medya, forum ve çevrim içi platformlardaki ürün, kişi ve fikirlerle ilgili kullanıcı tutumlarını analiz etmekle"
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Duygu Analizi (Sentiment Analysis) yorumlar ve incelemeler üzerinden öznel kullanıcı tutumu, his ve fikirleri etiketler."
  },
  {
    id: "ch1_mc_28",
    index: 28,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Duygu sınıflandırması kavramı için en uygun açıklama aşağıdakilerden hangisidir?",
    options: [
      "A) Ses dosyalarını yalnızca uzunluklarına göre sıralama",
      "B) Mesaj, yorum ve konuşmalara duygu etiketleri (Olumlu/Olumsuz/Nötr) atama",
      "C) Transformer mimarisini tek bir kurala indirgeme",
      "D) Bilgi tabanını tamamen silme",
      "E) Belirteçleri yalnızca görsel piksele dönüştürme"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Metin girdilerini duygu kutbuna göre (olumlu, olumsuz, nötr veya neşeli, kızgın vb.) sınırlandırmaktır."
  },
  {
    id: "ch1_mc_29",
    index: 29,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Derin ağlar, bölümde doğal dil işleme uygulamaları açısından hangi işlevle ilişkilendirilir?",
    options: [
      "A) Sadece elle yazılmış dilbilgisi kurallarını saklamakla",
      "B) Sözcüksel belirsizliği insan müdahalesiyle düzeltmekle",
      "C) Metindeki tüm kelimeleri rastgele silmekle",
      "D) Büyük miktarda veriyi analiz etme ve modern yapay zekâ teknikleriyle dil görevlerini destekleme kapasitesiyle",
      "E) Bilgi erişimi sistemlerinde hiçbir belge kullanmamakla"
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Derin sinir ağları (Deep Neural Networks), devasa ölçekteki verilerden karmaşık öznitelikleri mühendislik yapmadan doğrudan öğrenerek dil işleme kalitesini artırır."
  },
  {
    id: "ch1_mc_30",
    index: 30,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 1,
    questionText: "Bilgi tabanı (Knowledge Base), Q&A (Soru Yanıtlama) chatbot süreci içinde hangi amaçla kullanılır?",
    options: [
      "A) Sorgu anlamı üretildikten sonra en uygun cevap veya yanıtı aramak için",
      "B) Konuşma sinyalini yalnızca gürültüye dönüştürmek için",
      "C) Tüm cümleleri sözdizimsel olarak hatalı yapmak için",
      "D) Duygu sınıflandırmasını tamamen engellemek için",
      "E) Kullanıcının girdisini hiçbir analiz yapmadan silmek için"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Anlaşılmış kullanıcı sorgusunun yanıtlanabilmesi için arka plandaki olgusal ve sisteme özel gerçeklerin tutulduğu yapılandırılmış bilgi deposudur."
  },

  // SHORT_ANSWER (1 to 7)
  {
    id: "ch1_sa_1",
    index: 1,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 1,
    questionText: "Soru 1 - Soru-yanıt sohbet robotlarında kural tabanlı çıkarımın rolünü açıklayınız. Bu yaklaşımın güçlü ve sınırlı yönlerini tartışınız.",
    correctAnswer: "Kural tabanlı çıkarım, girdiyi anladıktan sonra 'if-then-else' şablonları ile önceden tasarlanmış hazır yanıt üretir. Güçlü yönü; yüksek düzeyde kontrol edilebilir olması, hata payının olmaması, denetlenebilir ve açıklanabilir olmasıdır. Sınırlı yönü ise doğal dilin esnek yapısına, eş anlamlılıklara ve bağlam değişikliklerine uyum sağlayamaması, esnek olmaması ve ölçeklenememesidir.",
    expectedAnswerDetail: "Kural tabanlı çıkarım, girdiyi anladıktan sonra 'if-then-else' şablonları ile önceden tasarlanmış hazır yanıt üretir. Güçlü yönü; yüksek düzeyde kontrol edilebilir olması, hata payının olmaması, denetlenebilir ve açıklanabilir olmasıdır. Sınırlı yönü ise doğal dilin esnek yapısına, eş anlamlılıklara ve bağlam değişikliklerine uyum sağlayamaması, esnek olmaması ve ölçeklenememesidir."
  },
  {
    id: "ch1_sa_2",
    index: 2,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 1,
    questionText: "Soru 2 - İstatistiksel sistemlerin DDİ (Doğal Dil İşleme) uygulamalarında yanıt seçimine nasıl katkı sağladığını açıklayınız. Kural tabanlı çıkarımdan hangi yönüyle ayrıldığını belirtiniz.",
    correctAnswer: "İstatistiksel sistemler, yanıt seçimini katı if-else kuralları yerine geçmiş derlem verilerinden öğrenilen olasılıksal dağılımlara dayandırır. Benzer soru kalıpları ve sözcük eşleşmelerini istatistiksel benzerlik ölçütleriyle kıyaslayarak en olası doğru yanıtı sunar. Bu yönüyle kural tabanlı çıkarımdan ayrılır; çünkü kural tabanında esneklik sıfırken istatistiksel sistemde olasılıksal esneklik vardır, veriden öğrenme gerçekleşir.",
    expectedAnswerDetail: "İstatistiksel sistemler, yanıt seçimini katı if-else kuralları yerine geçmiş derlem verilerinden öğrenilen olasılıksal dağılımlara dayandırır. Benzer soru kalıpları ve sözcük eşleşmelerini istatistiksel benzerlik ölçütleriyle kıyaslayarak en olası doğru yanıtı sunar. Bu yönüyle kural tabanlı çıkarımdan ayrılır; çünkü kural tabanında esneklik sıfırken istatistiksel sistemde olasılıksal esneklik vardır, veriden öğrenme gerçekleşir."
  },
  {
    id: "ch1_sa_3",
    index: 3,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 1,
    questionText: "Soru 3 - Derin ağ tabanlı sistemlerin DDİ (Doğal Dil İşleme) uygulamalarında neden önemli hâle geldiğini açıklayınız. Yanıt üretimi ve duygu analizi bağlamında değerlendiriniz.",
    correctAnswer: "Derin ağlar, dildeki kelimelerin ve ifadelerin çok katmanlı, soyut ve semantik temsillerini (vektör eşleşmelerini) insan kural tasarımına ihtiyaç duymadan otomatik olarak öğrenebilir. Duygu analizinde kelime dizilimlerindeki gizli mecazi ifadeleri ve bağlamı çok başarılı kavrar. Yanıt üretecinde ise geleneksel modellerin karşılaştığı kısıtlılıkları aşarak akıcı, doğal ve bağlama tam oturan yanıtlar üretmeyi mümkün kılmıştır.",
    expectedAnswerDetail: "Derin ağlar, dildeki kelimelerin ve ifadelerin çok katmanlı, soyut ve semantik temsillerini (vektör eşleşmelerini) insan kural tasarımına ihtiyaç duymadan otomatik olarak öğrenebilir. Duygu analizinde kelime dizilimlerindeki gizli mecazi ifadeleri ve bağlamı çok başarılı kavrar. Yanıt üretecinde ise geleneksel modellerin karşılaştığı kısıtlılıkları aşarak akıcı, doğal ve bağlama tam oturan yanıtlar üretmeyi mümkün kılmıştır."
  },
  {
    id: "ch1_sa_4",
    index: 4,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 1,
    questionText: "Soru 4 - Soru-yanıt sohbet robotlarında tersine mühendislik kavramını açıklayınız. Bu kavramı yanıtın kullanıcıya doğal dil veya ses biçiminde sunulmasıyla ilişkilendiriniz.",
    correctAnswer: "Sohbet robotlarında tersine mühendislik, arka plandaki soyut semantik ve bilgi tabanı temsillerinden (kavramlar, kodlar vb.) yola çıkarak bunu kullanıcının anlayabileceği akıcı bir insan cümlesine (Doğal Dil Üretimi) veya sese (Ses Sentezi) çevirme aşamasıdır. DDA (Doğal Dil Anlama - girdiden anlama gitme)'nın tam tersi yönünde, anlamdan dizeye gitme sürecidir.",
    expectedAnswerDetail: "Sohbet robotlarında tersine mühendislik, arka plandaki soyut semantik ve bilgi tabanı temsillerinden (kavramlar, kodlar vb.) yola çıkarak bunu kullanıcının anlayabileceği akıcı bir insan cümlesine (Doğal Dil Üretimi) veya sese (Ses Sentezi) çevirme aşamasıdır. DDA (Doğal Dil Anlama - girdiden anlama gitme)'nın tam tersi yönünde, anlamdan dizeye gitme sürecidir."
  },
  {
    id: "ch1_sa_5",
    index: 5,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 1,
    questionText: "Soru 5 - Doğal ses üretiminin DDÜ (Doğal Dil Üretimi) bileşeni içindeki yerini açıklayınız. İnsan-makine diyaloğu açısından neden önemli olduğunu tartışınız.",
    expectedAnswerDetail: "Doğal ses üretimi, DDÜ aşamasının en son katmanı olan çıktı sürecidir. Robotik telaffuzların ötesinde insan kulağına doğal, akıcı gelen, vurgu, tonlama, duraklama ve bağlamsal telaffuz özellikleri içeren ses çıktısı üretilmesidir. İnsan-makine etkileşiminde güven, empati ve kullanım kolaylığı yaratarak özellikle asistanlarda, eğitim ve sağlık projelerinde devasa katkı sunar.",
    correctAnswer: "Doğal ses üretimi, DDÜ aşamasının en son katmanı olan çıktı sürecidir. Robotik telaffuzların ötesinde insan kulağına doğal, akıcı gelen, vurgu, tonlama, duraklama ve bağlamsal telaffuz özellikleri içeren ses çıktısı üretilmesidir. İnsan-makine etkileşiminde güven, empati ve kullanım kolaylığı yaratarak özellikle asistanlarda, eğitim ve sağlık projelerinde devasa katkı sunar."
  },
  {
    id: "ch1_sa_6",
    index: 6,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 1,
    questionText: "Soru 6 - Makine çevirisinde doğallık/akıcılık kavramını açıklayınız. Akıcılığın tek başına neden yeterli bir başarı ölçütü olmadığını tartışınız.",
    expectedAnswerDetail: "Doğallık ve akıcılık (fluency), çevrilen cümlenin hedef dildeki gramer ve dil kullanım kurallarına ne kadar uygun olduğu, o dili anadil olarak konuşan biri için ne kadar akıcı olduğudur. Ancak tek başına yeterli değildir; çünkü bir çeviri son derece akıcı, kulağa harika gelen bir cümle olabilirken, kaynak metindeki gerçek anlamı tamamen yanlış aktarmış (doğruluk/yeterlilik eksikliği) veya uydurmuş olabilir. Başarılı çeviri için akıcılık ve doğruluk dengelenmelidir.",
    correctAnswer: "Doğallık ve akıcılık (fluency), çevrilen cümlenin hedef dildeki gramer ve dil kullanım kurallarına ne kadar uygun olduğu, o dili anadil olarak konuşan biri için ne kadar akıcı olduğudur. Ancak tek başına yeterli değildir; çünkü bir çeviri son derece akıcı, kulağa harika gelen bir cümle olabilirken, kaynak metindeki gerçek anlamı tamamen yanlış aktarmış (doğruluk/yeterlilik eksikliği) veya uydurmuş olabilir. Başarılı çeviri için akıcılık ve doğruluk dengelenmelidir."
  },
  {
    id: "ch1_sa_7",
    index: 7,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 1,
    questionText: "Soru 7 - Makine çevirisinde yeterlilik/doğruluk kavramını açıklayınız. Doğruluk ile doğallık/akıcılık arasındaki dengeyi değerlendiriniz.",
    expectedAnswerDetail: "Yeterlilik veya doğruluk (adequacy), kaynak metindeki tüm anlamsal bilginin, niyetin ve vurgunun hedef dile eksiksiz bir biçimde aktarılmasıdır. Sadece doğruluğa odaklanıldığında çeviri çok kelimesi kelimesine, mekanik ve yapay (doğallıktan uzak) kalabilirken; sadece akıcılığa odaklanıldığında anlam kayması yaşanabilir. Bu yüzden modern çeviri sistemleri bu iki kutbu dengede tutarak hem doğru hem akıcı bir çıktı üretmeyi hedefler.",
    correctAnswer: "Yeterlilik veya doğruluk (adequacy), kaynak metindeki tüm anlamsal bilginin, niyetin ve vurgunun hedef dile eksiksiz bir biçimde aktarılmasıdır. Sadece doğruluğa odaklanıldığında çeviri çok kelimesi kelimesine, mekanik ve yapay (doğallıktan uzak) kalabilirken; sadece akıcılığa odaklanıldığında anlam kayması yaşanabilir. Bu yüzden modern çeviri sistemleri bu iki kutbu dengede tutarak hem doğru hem akıcı bir çıktı üretmeyi hedefler."
  }
];
