import { Question, QuestionType } from "../../types";

export const chapter10Questions: Question[] = [
  // TRUE_FALSE (1 to 10)
  {
    id: "ch10_tf_1",
    index: 1,
    type: QuestionType.TRUE_FALSE,
    chapterId: 10,
    questionText: "Büyük dil modellerinin (LLMs) temel amacı, muazzam büyüklükteki metin derlemlerinden yararlanarak bir dildeki kelime dizilimlerini olasılıksal yöntemlerle modellemek ve anlamlı içerikler üretmektir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Büyük dil modelleri olasılıksal n-gram ve derin öğrenme zincirleriyle sonraki kelimeleri tahmin ederek dil temsilleri öğrenir."
  },
  {
    id: "ch10_tf_2",
    index: 2,
    type: QuestionType.TRUE_FALSE,
    chapterId: 10,
    questionText: "Üretken yapay zeka (Generative AI) sistemleri, sadece mevcut verileri sınıflandırmakla sınırlı kalmayıp; metin, resim, ses veya kod gibi tamamen yeni ve özgün içerikler tasarlayıp üretebilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Üretken AI, adından da anlaşılacağı üzere yeni sentetik veriler ve yapıtlar üretme kabiliyetine odaklanır."
  },
  {
    id: "ch10_tf_3",
    index: 3,
    type: QuestionType.TRUE_FALSE,
    chapterId: 10,
    questionText: "Ölçekleme yasaları (Scaling Laws), bir dil modelinde parametre sayısı ve veri miktarı arttıkça modelin performansının ve akıl yürütme becerisinin logaritmik olarak düştüğünü savunan teoridir.",
    correctAnswer: "Y", // "performansının ve akıl yürütme becerisinin logaritmik olarak düştüğünü savunan" -> YANLIŞ. Ölçekleme arttıkça modelin performansı artar! O yüzden correctAnswer "Y"
    expectedAnswerDetail: "Ölçekleme yasaları, parametre, hesaplama gücü ve veri miktarı arttıkça modelin performansı ve anlama kapasitesinin istikrarlı biçimde yükseldiğini ifade eder."
  },
  {
    id: "ch10_tf_4",
    index: 4,
    type: QuestionType.TRUE_FALSE,
    chapterId: 10,
    questionText: "Sohbet robotları (Chatbots), kullanıcıyla doğal dilde karşılıklı etkileşim kurabilen, kullanıcı niyetini süzebilen ve bağlama uygun yanıtlar üretebilen diyalogsal sistemlerdir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Modern sohbet robotları, diyalog akışını ve bağlam hafızasını koruyarak kullanıcıyla akıcı iletişim yürütür."
  },
  {
    id: "ch10_tf_5",
    index: 5,
    type: QuestionType.TRUE_FALSE,
    chapterId: 10,
    questionText: "Halüsinasyon (Hallucination) problemi, bir dil modelinin elindeki gerçeklere dayanmayan, tamamen uydurma, yanlış veya mantıksız bilgileri son derece kendinden emin bir tonda üretmesi durumudur.",
    correctAnswer: "D",
    expectedAnswerDetail: "Halüsinasyon (uydurma), LLM modellerinin en kritik bilgi güvenilirliği ve doğruluk sorunlarından biridir."
  },
  {
    id: "ch10_tf_6",
    index: 6,
    type: QuestionType.TRUE_FALSE,
    chapterId: 10,
    questionText: "Önyargı (Bias) tespiti ve azaltma çalışmaları, yapay zeka modellerinin eğitim verisinden öğrenebilecekleri toplumsal, ırksal veya cinsiyetçi ayrımcılık örüntülerini engellemek için etik yapay zeka tasarımının entegre bir parçasıdır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Modeller, verilerdeki insan önyargılarını ve klişelerini öğrenebileceği için etik hizalama (alignment: RLHF vb.) süreçleri gereklidir."
  },
  {
    id: "ch10_tf_7",
    index: 7,
    type: QuestionType.TRUE_FALSE,
    chapterId: 10,
    questionText: "Büyük dil modellerinde parametre (Parameter), modelin eğitimi sırasında eldeki verilerden öğrenilen, nöronlar arasındaki bağlantı ağırlıkları ve katsayılarıdır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Ağırlıklar (weights) ve sapma (bias) değerleri, modelin anlamsal temsilleri sakladığı öğrenilmiş parametrelerdir."
  },
  {
    id: "ch10_tf_8",
    index: 8,
    type: QuestionType.TRUE_FALSE,
    chapterId: 10,
    questionText: "Büyük dil modellerinin geliştirilmesinde, internetten rastgele derlenen veriler üzerinde hiçbir gizlilik sızıntısı riski veya telif hakkı ihlali tartışması yaşanmamaktadır.",
    correctAnswer: "Y", // "hiçbir gizlilik sızıntısı riski veya telif hakkı ihlali tartışması yaşanmamaktadır" -> YANLIŞ. En büyük tartışmalardan biridir! O yüzden correctAnswer "Y"
    expectedAnswerDetail: "LLM eğitimlerinde telifli eserlerin izinsiz kullanımı, yazarların hakları ve halka açık verilerdeki kişisel verilerin sızması en büyük telif ve gizlilik tartışmasıdır."
  },
  {
    id: "ch10_tf_9",
    index: 9,
    type: QuestionType.TRUE_FALSE,
    chapterId: 10,
    questionText: "GPT model ailesi, BERT’ten farklı olarak Transformer kodlayıcı (Encoder) katmanına dayanır ve sadece metinleri etiketlemek için tasarlanmıştır.",
    correctAnswer: "Y", // "GPT ... kodlayıcı (Encoder) katmanına dayanır ve sadece metinleri etiketlemek için tasarlanmıştır." -> YANLIŞ. GPT Decoder tabanlıdır ve metin üretmek için tasarlanmıştır! O yüzden correctAnswer "Y"
    expectedAnswerDetail: "GPT, Transformer kod çözücü (Decoder) mimarisine dayanır ve yeni metinler üretmek (autoregressive generation) üzere tasarlanmış üretken bir modeldir."
  },
  {
    id: "ch10_tf_10",
    index: 10,
    type: QuestionType.TRUE_FALSE,
    chapterId: 10,
    questionText: "Diyalogsal yapay zeka sistemleri (Conversational AI), sadece statik ve kural tabanlı menüler aracılığıyla çalışmak zorunda olan, kullanıcının serbest doğal dil girdilerini kesinlikle işleyemeyen eski nesil yazılımlardır.",
    correctAnswer: "Y", // "kullanıcının serbest doğal dil girdilerini kesinlikle işleyemeyen eski nesil yazılımlardır." -> YANLIŞ. Modern Conversational AI serbest girdileri ve bağlamı ustalıkla işler. O yüzden correctAnswer "Y"
    expectedAnswerDetail: "Modern diyalogsal yapay zeka, kullanıcının serbestçe yazdığı veya söylediği her türlü doğal dil girdisini anlamsal olarak analiz edip akıcı yanıtlar üretebilen esnek sistemlerdir."
  },

  // FILL_BLANK (1 to 10)
  {
    id: "ch10_fill_1",
    index: 1,
    type: QuestionType.FILL_BLANK,
    chapterId: 10,
    questionText: "Dil anlama görevlerinde çift yönlü bağlam kullanan Transformer tabanlı model __________ olarak adlandırılır.",
    correctAnswer: "BERT",
    expectedAnswerDetail: "BERT (Bidirectional Encoder Representations from Transformers), çift yönlü bağlam özellikleri öğrenen temel NLU modelidir."
  },
  {
    id: "ch10_fill_2",
    index: 2,
    type: QuestionType.FILL_BLANK,
    chapterId: 10,
    questionText: "Metin üretimi ve dil görevleri için kullanılan üretken Transformer model ailesi __________ olarak adlandırılır.",
    correctAnswer: "GPT",
    expectedAnswerDetail: "GPT (Generative Pre-trained Transformer), sonraki kelimeyi oto-regresif olarak tahmin eden popüler üretken dil modelidir."
  },
  {
    id: "ch10_fill_3",
    index: 3,
    type: QuestionType.FILL_BLANK,
    chapterId: 10,
    questionText: "Diyalog tabanlı doğal dil etkileşimi için geliştirilmiş GPT tabanlı sohbet modeli __________ olarak adlandırılır.",
    correctAnswer: "ChatGPT",
    expectedAnswerDetail: "ChatGPT, OpenAI tarafından konuşma ve diyalog hissi vermek üzere hizalanıp özelleştirilmiş GPT modelidir."
  },
  {
    id: "ch10_fill_4",
    index: 4,
    type: QuestionType.FILL_BLANK,
    chapterId: 10,
    questionText: "Google DeepMind tarafından geliştirilen büyük ölçekli dil modeli ailesi __________ olarak adlandırılır.",
    correctAnswer: "Gemini",
    expectedAnswerDetail: "Gemini, çok modlu (multimodal - ses, resim, video, metin) akıl yürütme becerilerine sahip Google imzalı modern model ailesidir."
  },
  {
    id: "ch10_fill_5",
    index: 5,
    type: QuestionType.FILL_BLANK,
    chapterId: 10,
    questionText: "Meta tarafından geliştirilen büyük dil modeli ailesi __________ olarak adlandırılır.",
    correctAnswer: "LLaMA",
    expectedAnswerDetail: "LLaMA, açık araştırma ve geliştirme dünyasında geniş kabul gören, Meta'nın geliştirdiği güçlü açık kaynak tabanlı model ailesidir."
  },
  {
    id: "ch10_fill_6",
    index: 6,
    type: QuestionType.FILL_BLANK,
    chapterId: 10,
    questionText: "Anthropic tarafından geliştirilen konuşma ve üretken yapay zeka modeli __________ olarak adlandırılır.",
    correctAnswer: "Claude",
    expectedAnswerDetail: "Claude, Anthropic tarafından anayasal yapay zeka yasaları ve güvenlik felsefesiyle tasarlanmış başarılı üretken dil modelidir."
  },
  {
    id: "ch10_fill_7",
    index: 7,
    type: QuestionType.FILL_BLANK,
    chapterId: 10,
    questionText: "Baidu tarafından geliştirilen büyük dil modeli ailesi __________ olarak adlandırılır.",
    correctAnswer: "ERNIE",
    expectedAnswerDetail: "ERNIE (Enhanced Representation through Knowledge Integration), Baidu tarafından bilgi entegrasyonuyla eğitilen büyük dil modelidir."
  },
  {
    id: "ch10_fill_8",
    index: 8,
    type: QuestionType.FILL_BLANK,
    chapterId: 10,
    questionText: "Model boyutu, veri miktarı ve hesaplama kapasitesini artırarak performansı geliştirme süreci __________ olarak adlandırılır.",
    correctAnswer: "Ölçekleme",
    expectedAnswerDetail: "Ölçekleme (Scaling), modellerin boyutlarını ve eğitim hacimlerini büyüterek performansı logharitmik düzeyde yükseltmektir."
  },
  {
    id: "ch10_fill_9",
    index: 9,
    type: QuestionType.FILL_BLANK,
    chapterId: 10,
    questionText: "Modelin eğitim sırasında öğrendiği ağırlık veya katsayı __________ olarak adlandırılır.",
    correctAnswer: "Parametre",
    expectedAnswerDetail: "Parametreler (Parameters), modelin girdi-çıktı ilişkilerini kurguladığı, nöronlar arası bağlantıları simgeleyen sayısal ağırlık katsayılarıdır."
  },
  {
    id: "ch10_fill_10",
    index: 10,
    type: QuestionType.FILL_BLANK,
    chapterId: 10,
    questionText: "Dilbilgisi, sözdizim, bağlam ve anlam gibi tekrar eden dil yapıları __________ olarak adlandırılır.",
    correctAnswer: "Dil örüntüsü",
    expectedAnswerDetail: "Dil örüntüleri (Language Patterns), doğal dillerin taşıdığı tekrar eden yapısal, biçimsel ve anlamsal düzenlerdir."
  },

  // MULTIPLE_CHOICE (1 to 10)
  {
    id: "ch10_mc_1",
    index: 1,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 10,
    questionText: "Bir ifadenin anlamını belirleyen çevresel veya metin içi bilgi bütünüdür. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Bağlam (Context)",
      "B) Yazım hatası (Spelling mistake)",
      "C) Heceleme kuralı (Syllable rule)",
      "D) Ses dalga katsayısı (Phonetic Value)",
      "E) Noktalama filtresi (Punctuation filter)"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Bağlam (Context), bir kelime ya da ifadenin etrafında yer alan ve onun asıl anlamsal niyetini/manasını netleştiren çevre bilgileridir."
  },
  {
    id: "ch10_mc_2",
    index: 2,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 10,
    questionText: "Dilsel ifadelerin anlamını inceleyen alan ve modelleme düzeyidir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Heceleme hiyerarşisi (Syllable hierarchy)",
      "B) Anlambilim (Semantics)",
      "C) Biçimbilimsel ek yapısı (Morphology)",
      "D) Sonlu durum haritası (FSM Map)",
      "E) Sesbilim frekansı (Phonetics)"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Anlambilim (Semantics), dildeki kelimelerin, öbeklerin ve tümcelerin taşıdığı kavramsal manayı inceleyen araştırma alanıdır."
  },
  {
    id: "ch10_mc_3",
    index: 3,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 10,
    questionText: "Kelimelerin cümle içinde yapısal olarak düzenlenmesini ifade eder. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Sözlük listesi (Lexicon List)",
      "B) Ses frekans grafiği (Phonetics Chart)",
      "C) Sözdizim (Syntax)",
      "D) Niceleyici kapsam düzeyi (Quantifier Scope)",
      "E) Unigram olasılığı yardımı (Unigram Assistance)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Sözdizim (Syntax), dilde kelimelerin hangi kurallar ve hiyerarşik öbek düzenleri dahilinde bir araya gelerek cümle kurduğunu formüle eder."
  },
  {
    id: "ch10_mc_4",
    index: 4,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 10,
    questionText: "Modelin yeni metin veya medya çıktısı üretme görevidir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Kaybolan gradyan problemi (Vanishing gradient)",
      "B) Sözdizimsel analizi (Syntactic Parsing)",
      "C) Kelime unigram olasılığı (Unigram calculation)",
      "D) İçerik üretimi (Content Generation)",
      "E) FOPC mantıksal formülasyonu (FOPC Predicate)"
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "İçerik üretimi (Content Generation), üretken yapay zekanın en temel kabiliyeti olup, girdilere göre sıfırdan yeni, akıcı ve bağımsız sentetik çıktılar yazması veya çizmesidir."
  },
  {
    id: "ch10_mc_5",
    index: 5,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 10,
    questionText: "Üretken yapay zekanın hikaye, makale veya yaratıcı metin oluşturma uygulamasıdır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Morfolojik kök ayırma yöntemi (Stemming)",
      "B) Basit etiket haritalama (POS Mapping)",
      "C) Kelime anlamı belirleme testi (WSD)",
      "D) Sözdizim ağacı budama adımı (Tree Pruning)",
      "E) Yaratıcı yazma (Creative Writing)"
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Yaratıcı yazma (Creative Writing), LLM modellerinin kurgusal hikayeler, sanatsal şiirler veya senaryolar yazma gücünü simgeler."
  },
  {
    id: "ch10_mc_6",
    index: 6,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 10,
    questionText: "Bir dildeki içeriği başka bir dile aktarma görevidir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Dil çevirisi (Language Translation)",
      "B) FOPC mantıksal niceleyicisi (FOPC Logic)",
      "C) Yol tabanlı benzerlik (Path-Based Similarity)",
      "D) Sözlük tanımları örtüşmesi (Gloss Overlap)",
      "E) Kelime hece tablosu (Syllable Table)"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Dil çevirisi (Machine Translation), doğal dil metinlerini anlamsal ve yapısal özlerini koruyarak otomatik şekilde başka bir hedef dile dönüştürmektir."
  },
  {
    id: "ch10_mc_7",
    index: 7,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 10,
    questionText: "Kullanıcıyla doğal dilde karşılıklı iletişim kuran yapay zeka sistemleridir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Ses dalgası analizi kuralı (Audio Wave Analysis)",
      "B) Diyalogsal yapay zeka (Conversational AI (Diyalogsal Yapay Zeka; Conversational Artificial Intelligence))",
      "C) Kelime anlamı belirsizliği giderici (WSD)",
      "D) Olasılıksal CFG üretim aracı (PCFG Rules)",
      "E) Bilgi içeriği hesaplama yöntemi (Information Content)"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Diyalogsal yapay zeka, kullanıcılarla soru-cevap, emir ve sohbet akışlarını sürdürebilen, bağlama duyarlı interaktif yapay zeka platformudur."
  },
  {
    id: "ch10_mc_8",
    index: 8,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 10,
    questionText: "Kullanıcıyla diyalog kurmak için tasarlanmış yazılım aracıdır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Sohbet robotu (Chatbot)",
      "B) Sözlükçe tablosu (Lexicon Table)",
      "C) Cümle uzunluğu hiyerarşisi (Sentence Hierarchy)",
      "D) Niceleyici kapsam kurumu (Quantifier Scope)",
      "E) Yüklem argümanı tabanı (Predicate Database)"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Sohbet robotu (Chatbot), belirli bir platform üzerinden kullanıcılarla mesajlaşarak veya konuşarak bilgi aktaran interaktif yazılım arayüzüdür."
  },
  {
    id: "ch10_mc_9",
    index: 9,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 10,
    questionText: "Uzun metinlerin temel bilgilerini daha kısa metinlere dönüştürme görevidir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Hiyerarşik ayrıştırma ağaçları (Parsing Trees)",
      "B) Ses sentezi motoru (Speech Synthesis Engine)",
      "C) Kelime unigram olasılık analizi (Unigram calculation)",
      "D) Metin özetleme (Text Summarization)",
      "E) Birinci derece mantık niceleme (First-Order Logic)"
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Metin özetleme (Text Summarization), dökümanların ana fikirlerini bozmadan çok daha kısa, öz ve konsantre metin hallerini üretmektir."
  },
  {
    id: "ch10_mc_10",
    index: 10,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 10,
    questionText: "İçeriği seçme, düzenleme ve kullanıcı gereksinimine göre sunma sürecidir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Sözcük türü etiketleyici (POS Tagger)",
      "B) Durum rolleri belirleyicisi (Case Role Designation)",
      "C) Sözlük tanımları örtüşme sayımı (Gloss Overlap)",
      "D) Biçimbilimsel ek ayırma işlemi (Stemming)",
      "E) İçerik kürasyonu (Content Curation)"
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "İçerik kürasyonu (Content Curation), devasa bilgi havuzlarından en değerli ve kullanıcının ilgisine en uygun kaynakların seçilip düzenli bir akışla sunulması sürecidir."
  },

  // SHORT_ANSWER (1 to 10)
  {
    id: "ch10_sa_1",
    index: 1,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 10,
    questionText: "Büyük dil modelleri dil örüntülerini öğrenerek hangi temel NLP görevlerini gerçekleştirebilir?",
    correctAnswer: "Büyük dil modelleri (LLMs), milyarlarca kelimeden oluşan derlemlerdeki dil örüntülerini (sözdizimi, dilbilgisi kuralları, kelime anlamları ve bağlamsal ilişkiler) öğrenerek; metin üretme (content generation), dil çevirisi (translation), metin özetleme (summarization), duygu analizi (sentiment analysis), soru yanıtlama (question answering) ve eşgönderim çözümleme gibi hemen hemen tüm geleneksel ve modern doğal dil işleme görevlerini tek bir çatı altında yüksek başarıyla gerçekleştirebilir.",
    expectedAnswerDetail: "Büyük dil modelleri (LLMs), milyarlarca kelimeden oluşan derlemlerdeki dil örüntülerini (sözdizimi, dilbilgisi kuralları, kelime anlamları ve bağlamsal ilişkiler) öğrenerek; metin üretme (content generation), dil çevirisi (translation), metin özetleme (summarization), duygu analizi (sentiment analysis), soru yanıtlama (question answering) ve eşgönderim çözümleme gibi hemen hemen tüm geleneksel ve modern doğal dil işleme görevlerini tek bir çatı altında yüksek başarıyla gerçekleştirebilir."
  },
  {
    id: "ch10_sa_2",
    index: 2,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 10,
    questionText: "Üretken yapay zeka geleneksel sınıflandırma veya regresyon sistemlerinden nasıl ayrılır?",
    correctAnswer: "Geleneksel makine öğrenmesi ve yapay zeka sistemleri ayrımcı (discriminative) modellerdir; yani girdileri analiz eder ve onları belirli etiketlere (örn: spam/ham, olumlu/olumsuz) ayırır ya da sayısal çıkarımlar yapar. Üretken yapay zeka (Generative AI) ise, eldeki verilerin olasılık dağılımını öğrenerek girdilerden tamamen bağımsız, o verilerin niteliklerini taşıyan, daha önce hiç görülmemiş ve sıfırdan zengin yeni içerikler (metin, resim, kod vb.) türetir.",
    expectedAnswerDetail: "Geleneksel makine öğrenmesi ve yapay zeka sistemleri ayrımcı (discriminative) modellerdir; yani girdileri analiz eder ve onları belirli etiketlere (örn: spam/ham, olumlu/olumsuz) ayırır ya da sayısal çıkarımlar yapar. Üretken yapay zeka (Generative AI) ise, eldeki verilerin olasılık dağılımını öğrenerek girdilerden tamamen bağımsız, o verilerin niteliklerini taşıyan, daha önce hiç görülmemiş ve sıfırdan zengin yeni içerikler (metin, resim, kod vb.) türetir."
  },
  {
    id: "ch10_sa_3",
    index: 3,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 10,
    questionText: "Transformer mimarisi büyük dil modellerinin gelişimini nasıl hızlandırmıştır?",
    correctAnswer: "Transformer mimarisi, LSTM ve RNN'lerdeki gibi adımlı/sıralı döngüleri iptal ederek, tüm cümle ögelerini aynı anda paralel olarak işlemeyi başarmıştır. Bu sayede modeller donanım hızlandırıcıları (GPU/TPU) üzerinde çok daha performanslı ve verimli eğitilmeye başlamıştır. Ayrıca öz dikkat mekanizması uzun bağımlılıkların unutulmasını engellediği için, milyarlarca parametreye sahip devasa modellerin milyarlarca kelimeden oluşan kütüphaneler dolusu veriyle eğitilmesini mümkün kılarak LLM devrini başlatmıştır.",
    expectedAnswerDetail: "Transformer mimarisi, LSTM ve RNN'lerdeki gibi adımlı/sıralı döngüleri iptal ederek, tüm cümle ögelerini aynı anda paralel olarak işlemeyi başarmıştır. Bu sayede modeller donanım hızlandırıcıları (GPU/TPU) üzerinde çok daha performanslı ve verimli eğitilmeye başlamıştır. Ayrıca öz dikkat mekanizması uzun bağımlılıkların unutulmasını engellediği için, milyarlarca parametreye sahip devasa modellerin milyarlarca kelimeden oluşan kütüphaneler dolusu veriyle eğitilmesini mümkün kılarak LLM devrini başlatmıştır."
  },
  {
    id: "ch10_sa_4",
    index: 4,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 10,
    questionText: "BERT ve GPT modellerinin amaçları ve kullanım eğilimleri arasındaki farkları açıklayınız.",
    correctAnswer: "BERT, Transformer'ın sadece Encoder (kodlayıcı) kısmını kullanan ve çift yönlü (bidirectional) maskelenmiş dil eğitimi alan bir modeldir; temel amacı dil anlama (NLU) olup duygu analizi, etiketleme ve benzerlik ölçme gibi görevlerde çok başarılıdır. GPT ise Transformer'ın Decoder (kod çözücü) kısmını kullanır ve soldan sağa doğru tek yönlü sonraki kelime tahminiyle eğitilir; asıl amacı dil üretimi (NLG) ve yeni sentetik metinler yazmaktır.",
    expectedAnswerDetail: "BERT, Transformer'ın sadece Encoder (kodlayıcı) kısmını kullanan ve çift yönlü (bidirectional) maskelenmiş dil eğitimi alan bir modeldir; temel amacı dil anlama (NLU) olup duygu analizi, etiketleme ve benzerlik ölçme gibi görevlerde çok başarılıdır. GPT ise Transformer'ın Decoder (kod çözücü) kısmını kullanır ve soldan sağa doğru tek yönlü sonraki kelime tahminiyle eğitilir; asıl amacı dil üretimi (NLG) ve yeni sentetik metinler yazmaktır."
  },
  {
    id: "ch10_sa_5",
    index: 5,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 10,
    questionText: "Ön eğitimli modellerin geliştirme süresi ve hesaplama maliyeti açısından avantajlarını tartışınız.",
    correctAnswer: "Deasa bir yapay zeka modelini sıfırdan ön eğitmek (pre-training) aylar sürebilir ve milyonlarca liralık hesaplama (elektrik, sunucu, donanım) bütçesi gerektirir. Küçük ekiplerin ve firmaların bu maliyeti karşılaması mümkün değildir. Ön eğitimli (pre-trained) bir açık kaynak modeli kullanmak, bu dev maliyetten tamamen sıyrılmak demektir. Geliştiriciler bu hazır ve genel dil bilgisine sahip taban modelleri alıp kendi küçük veri kümeleriyle sadece dakikalar içinde ince ayar (fine-tuning) yaparak kendi uzmanlık alanlarına çok hızlı ve düşük maliyetle uygulayabilirler.",
    expectedAnswerDetail: "Deasa bir yapay zeka modelini sıfırdan ön eğitmek (pre-training) aylar sürebilir ve milyonlarca liralık hesaplama (elektrik, sunucu, donanım) bütçesi gerektirir. Küçük ekiplerin ve firmaların bu maliyeti karşılaması mümkün değildir. Ön eğitimli (pre-trained) bir açık kaynak modeli kullanmak, bu dev maliyetten tamamen sıyrılmak demektir. Geliştiriciler bu hazır ve genel dil bilgisine sahip taban modelleri alıp kendi küçük veri kümeleriyle sadece dakikalar içinde ince ayar (fine-tuning) yaparak kendi uzmanlık alanlarına çok hızlı ve düşük maliyetle uygulayabilirler."
  },
  {
    id: "ch10_sa_6",
    index: 6,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 10,
    questionText: "GenAI sistemlerinde içerik üretimi ile sorumluluk sorunları arasındaki ilişkiyi açıklayınız.",
    correctAnswer: "Üretken yapay zeka sistemleri sıfırdan insan benzeri içerikler ürettiği için üretilen eserlerin sorumluluğu, telif hakları, sahte haber (deepfake) üretimi, nefret söylemi ve hakaret içeren metinlerin yayılması gibi yasal ve ahlaki sorunları beraberinde getirir. Modelin ürettiği yasa dışı veya ayrımcı bir ifadenin asıl sorumlusunun model sağlayıcısı mı yoksa kullanıcı mı olduğu sorusu günümüz hukuk sistemlerini zorlamaktadır.",
    expectedAnswerDetail: "Üretken yapay zeka sistemleri sıfırdan insan benzeri içerikler ürettiği için üretilen eserlerin sorumluluğu, telif hakları, sahte haber (deepfake) üretimi, nefret söylemi ve hakaret içeren metinlerin yayılması gibi yasal ve ahlaki sorunları beraberinde getirir. Modelin ürettiği yasa dışı veya ayrımcı bir ifadenin asıl sorumlusunun model sağlayıcısı mı yoksa kullanıcı mı olduğu sorusu günümüz hukuk sistemlerini zorlamaktadır."
  },
  {
    id: "ch10_sa_7",
    index: 7,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 10,
    questionText: "Halüsinasyon ve yanlış bilgi üretimi büyük dil modeli uygulamalarında neden kritik bir risktir?",
    correctAnswer: "Büyük dil modelleri bir veri tabanı gibi gerçekleri saklamaz; sadece kelimelerin olasılıksal ardışıklığını hesaplar. Bu nedenle, elinde o bilgi olmasa da mantıklı görünen fakat tamamen uydurma olan yanlış gerçekleri (halüsinasyon) çok akıcı ve kendinden emin şekilde üretebilir. Tıp, hukuk, bankacılık ve mühendislik gibi hata kabul etmeyen kritik alanlarda kullanıldıklarında bu uydurma bilgiler hayati ve telafi edilemez zararlara, yanlış teşhislere veya yasal ihlallere zemin hazırlama riski taşır.",
    expectedAnswerDetail: "Büyük dil modelleri bir veri tabanı gibi gerçekleri saklamaz; sadece kelimelerin olasılıksal ardışıklığını hesaplar. Bu nedenle, elinde o bilgi olmasa da mantıklı görünen fakat tamamen uydurma olan yanlış gerçekleri (halüsinasyon) çok akıcı ve kendinden emin şekilde üretebilir. Tıp, hukuk, bankacılık ve mühendislik gibi hata kabul etmeyen kritik alanlarda kullanıldıklarında bu uydurma bilgiler hayati ve telafi edilemez zararlara, yanlış teşhislere veya yasal ihlallere zemin hazırlama riski taşır."
  },
  {
    id: "ch10_sa_8",
    index: 8,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 10,
    questionText: "Önyargı tespiti ve önyargı azaltma neden etik yapay zeka tasarımının parçasıdır?",
    correctAnswer: "Büyük dil modelleri internetteki devasa insan yazımı kütüphanelerle eğitilir. Bu internet kaynakları kaçınılmaz olarak cinsiyetçi, ırkçı, dini ayrımcılık içeren veya sosyoekonomik önyargılar barındıran insan önyargılarıyla doludur. Model bu verileri ezberlediğinde, günlük kullanımlarda önyargılı veya taraflı yanıtlar üreterek toplumsal eşitsizlikleri pekiştirebilir. Bu nedenle, modellerin RLHF veya kural tabanlı anayasal yöntemlerle hizalanması (alignment), önyargılardan arındırılması etik yapay zeka tasarımının ayrılmaz bir parçasıdır.",
    expectedAnswerDetail: "Büyük dil modelleri internetteki devasa insan yazımı kütüphanelerle eğitilir. Bu internet kaynakları kaçınılmaz olarak cinsiyetçi, ırkçı, dini ayrımcılık içeren veya sosyoekonomik önyargılar barındıran insan önyargılarıyla doludur. Model bu verileri ezberlediğinde, günlük kullanımlarda önyargılı veya taraflı yanıtlar üreterek toplumsal eşitsizlikleri pekiştirebilir. Bu nedenle, modellerin RLHF veya kural tabanlı anayasal yöntemlerle hizalanması (alignment), önyargılardan arındırılması etik yapay zeka tasarımının ayrılmaz bir parçasıdır."
  },
  {
    id: "ch10_sa_9",
    index: 9,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 10,
    questionText: "Gizlilik ve veri güvenliği LLM dağıtımında hangi nedenlerle önemlidir?",
    correctAnswer: "Kullanıcılar LLM sistemleriyle kurdukları diyaloglar sırasında şirket sırları, kişisel yazışmalar, medikal veriler veya kaynak kodları gibi kritik sır niteliğindeki bilgileri modele gönderebilmektedir. Geliştirici firmaların bu diyalogları tekrar eğitim verisi olarak kullanması, bu gizli bilgilerin diğer kullanıcıların karşısına çıkmasına yol açabilir. Ayrıca modelin eğitimi sırasında veri sızıntısıyla (membership inference attacks) kişisel veya telifli verilerin ifşa olma ihtimali, veri güvenliğini LLM sistemlerinin en önemli başlıklarından biri yapar.",
    expectedAnswerDetail: "Kullanıcılar LLM sistemleriyle kurdukları diyaloglar sırasında şirket sırları, kişisel yazışmalar, medikal veriler veya kaynak kodları gibi kritik sır niteliğindeki bilgileri modele gönderebilmektedir. Geliştirici firmaların bu diyalogları tekrar eğitim verisi olarak kullanması, bu gizli bilgilerin diğer kullanıcıların karşısına çıkmasına yol açabilir. Ayrıca modelin eğitimi sırasında veri sızıntısıyla (membership inference attacks) kişisel veya telifli verilerin ifşa olma ihtimali, veri güvenliğini LLM sistemlerinin en önemli başlıklarından biri yapar."
  },
  {
    id: "ch10_sa_10",
    index: 10,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 10,
    questionText: "Gelecek araştırmalarında LLM ve GenAI sistemlerinin hangi yönleri geliştirilmelidir?",
    correctAnswer: "Gelecekteki araştırmalar öncelikle halüsinasyonları ve uydurmaları en aza indiren güvenilirlik (truthfulness) mekanizmalarına (RAG, gerçek zamanlı bilgi entegrasyonu); modellerin akıl yürütme adımlarını şeffafça açıklayabildiği izlenebilirlik (interpretability) sistemlerine; eğitimlerindeki yüksek enerji ve donanım tüketimini düşüren enerji verimliliğine (green AI); ve daha küçük taşınabilir cihazlarda bile yüksek performansla çalışabilen veri dostu hafif modellere odaklanmalıdır.",
    expectedAnswerDetail: "Gelecekteki araştırmalar öncelikle halüsinasyonları ve uydurmaları en aza indiren güvenilirlik (truthfulness) mekanizmalarına (RAG, gerçek zamanlı bilgi entegrasyonu); modellerin akıl yürütme adımlarını şeffafça açıklayabildiği izlenebilirlik (interpretability) sistemlerine; eğitimlerindeki yüksek enerji ve donanım tüketimini düşüren enerji verimliliğine (green AI); ve daha küçük taşınabilir cihazlarda bile yüksek performansla çalışabilen veri dostu hafif modellere odaklanmalıdır."
  }
];
