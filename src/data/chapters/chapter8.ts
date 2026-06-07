import { Question, QuestionType } from "../../types";

export const chapter8Questions: Question[] = [
  // TRUE_FALSE (1 to 10)
  {
    id: "ch8_tf_1",
    index: 1,
    type: QuestionType.TRUE_FALSE,
    chapterId: 8,
    questionText: "Aktarım öğrenmesi (Transfer Learning), bir görevde veya veri kümesinde öğrenilen model ağırlıklarının ve bilginin, başka bir göreve veya veri kümesine transfer edilerek orada yeniden kullanılmasıdır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Aktarım öğrenmesi, sıfırdan eğitim yerine önceden öğrenilmiş dil temsil yetilerini hedef görevlere aktarır."
  },
  {
    id: "ch8_tf_2",
    index: 2,
    type: QuestionType.TRUE_FALSE,
    chapterId: 8,
    questionText: "Geleneksel makine öğrenmesi modelleri, yeni her görev için her zaman sıfırdan eğitim yapmayı gerektirmez; geçmişteki tüm görevlerin deneyimini otomatik olarak diğer görevlere yansıtır.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Geleneksel makine öğrenmesi modelleri her yeni görev için sıfırdan (from scratch) ayrı eğitim ve veri kümesi gerektirir."
  },
  {
    id: "ch8_tf_3",
    index: 3,
    type: QuestionType.TRUE_FALSE,
    chapterId: 8,
    questionText: "RNN (Tekrarlayan Sinir Ağları) modelleri, girdileri paralel olarak işleyebilme kabiliyetleri sayesinde uzun dizili metinleri Transformer’a kıyasla çok daha hızlı eğitebilir.",
    correctAnswer: "Y", // "RNN ..., uzun dizili metinleri Transformer'a kıyasla çok daha hızlı eğitebilir." -> YANLIŞ. RNN sıralı işlediği için yavaştır, parallelleşemez. O yüzden correctAnswer "Y"
    expectedAnswerDetail: "RNN girdileri adım adım (sıralı) işlediği için paralelleşemez ve eğitim süresi uzundur; Transformer ise paralel işleme gücüyle çok daha hızlıdır."
  },
  {
    id: "ch8_tf_4",
    index: 4,
    type: QuestionType.TRUE_FALSE,
    chapterId: 8,
    questionText: "LSTM (Uzun-Kısa Süreli Bellek), standart RNN modellerindeki kaybolan gradyan (vanishing gradient) problemini azaltmak için kapı (gate) mekanizmalarını ve hücre durumunu (cell state) kullanan bir mimaridir.",
    correctAnswer: "D",
    expectedAnswerDetail: "LSTM, kapılar sayesinde uzun vadeli bağımlılıkları korur ve gradyan akışını kolaylaştırır."
  },
  {
    id: "ch8_tf_5",
    index: 5,
    type: QuestionType.TRUE_FALSE,
    chapterId: 8,
    questionText: "Transformer mimarisinin temelini oluşturan öz dikkat (self-attention) mekanizması, bir cümledeki her kelimenin diğer tüm kelimelerle olan anlamsal ilişkisini aynı anda hesaplar.",
    correctAnswer: "D",
    expectedAnswerDetail: "Öz dikkat, kelimeler arasındaki mesafe ne olursa olsun doğrudan ilişkileri hiyerarşik ağırlık katsayılarıyla aynı anda modeller."
  },
  {
    id: "ch8_tf_6",
    index: 6,
    type: QuestionType.TRUE_FALSE,
    chapterId: 8,
    questionText: "BERT, Transformer mimarisindeki sadece decoder yapısını kullanan ve metinleri yalnızca soldan sağa doğru tek yönlü olarak işleyen üretken bir aile modelidir.",
    correctAnswer: "Y", // "BERT ... soldan sağa doğru tek yönlü ... decoder" -> YANLIŞ. BERT encoder tabanlı ve çift yönlüdür. correctAnswer "Y"
    expectedAnswerDetail: "BERT, Transformer encoder kısmını kullanır ve çift yönlü (bidirectional) maskelenmiş dil modelleme eğitimi alır; üretken decoder ailesinde değildir."
  },
  {
    id: "ch8_tf_7",
    index: 7,
    type: QuestionType.TRUE_FALSE,
    chapterId: 8,
    questionText: "Ön eğitim (Pre-training) aşamasında modeller, denetimsiz veya kendinden denetimli (self-supervised) yöntemlerle çok büyük metin derlemleri üzerinden genel dil kurallarını öğrenir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Ön eğitim, modelin etiketli olmayan devasa veri yığınları üzerinden dil bilgisi, dizilim ve anlamsal benzerlik kurallarını kavramasıdır."
  },
  {
    id: "ch8_tf_8",
    index: 8,
    type: QuestionType.TRUE_FALSE,
    chapterId: 8,
    questionText: "İnce ayar (Fine-tuning) aşaması, önceden eğitilmiş modelin, belirli bir hedef göreve (örn: duygu analizi, soru yanıtlama) ait daha küçük ve etiketli bir veri kümesiyle eğitilerek özelleştirilmesidir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Orijinal model ağırlıkları korunup son kısımlar belirli görev etiketleriyle güncellenerek ince ayar gerçekleştirilir."
  },
  {
    id: "ch8_tf_9",
    index: 9,
    type: QuestionType.TRUE_FALSE,
    chapterId: 8,
    questionText: "Çift yönlü LSTM (Bi-LSTM) yapısı, sıralı verileri yalnızca geriden ileriye işleme kısıtını tamamen ortadan kaldırarak hem ileri hem geri bağlam bilgilerini aynı anda birleştirir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Bi-LSTM, iki ayrı LSTM katmanıyla (biri ileri diğeri geri yönlü) cümleyi işleyerek iki bağlamı birleştirir."
  },
  {
    id: "ch8_tf_10",
    index: 10,
    type: QuestionType.TRUE_FALSE,
    chapterId: 8,
    questionText: "Çok başlı dikkat (multi-head attention) adımları, modelin yalnızca tek bir dikkat odağıyla sınırlı kalmasını sağlayarak hesaplama maliyetini düşürmek amacıyla sadece tek bir katmanda yürütülür.",
    correctAnswer: "Y", // "sadece tek bir dikkat odağıyla ... tek bir katmanda" -> YANLIŞ. Çok başlı dikkat farklı temsil alt uzaylarında paralel çalışır. correctAnswer "Y"
    expectedAnswerDetail: "Çok başlı dikkat, modelin farklı temsil alt uzaylarındaki (cinsiyet, zaman, nesne ilişkileri vb.) bilgileri aynı anda paralel olarak takip etmesini destekler."
  },

  // FILL_BLANK (1 to 10)
  {
    id: "ch8_fill_1",
    index: 1,
    type: QuestionType.FILL_BLANK,
    chapterId: 8,
    questionText: "Sıralı verileri işlerken geçmiş bilgileri korumak amacıyla bir döngü mekanizması kullanan, ancak uzun dizilerde gradyan patlaması veya gradyan kaybolması problemi yaşayan temel sinir ağı mimarisine __________ adı verilir.",
    correctAnswer: "RNN",
    expectedAnswerDetail: "RNN (Tekrarlayan Sinir Ağları; Recurrent Neural Networks) sıralı verileri adım adım işleyen temel döngü mimarisidir."
  },
  {
    id: "ch8_fill_2",
    index: 2,
    type: QuestionType.FILL_BLANK,
    chapterId: 8,
    questionText: "Yeni bir görev üzerinde eğitilecek bir modelin geçmişte geniş kapsamlı bir derlemden öğrendiği dilsel örüntüleri taşımasına __________ adı verilir.",
    correctAnswer: "Aktarım öğrenmesi",
    expectedAnswerDetail: "Aktarım öğrenmesi (Transfer Learning), bilginin görevler arasında yeniden kullanılabilmesini sağlayan ana felsefedir."
  },
  {
    id: "ch8_fill_3",
    index: 3,
    type: QuestionType.FILL_BLANK,
    chapterId: 8,
    questionText: "LSTM hücrelerinde, geçmişten gelen hücre odağı (cell state) bilgisinin ne kadarının sıfırlanıp unutulacağını formüle eden kapı yapısına __________ adı verilir.",
    correctAnswer: "Unutma kapısı",
    expectedAnswerDetail: "Unutma kapısı (Forget Gate), LSTM mimarisinde eski, gürültülü veya gereksiz bilgileri temizlemekle görevlidir."
  },
  {
    id: "ch8_fill_4",
    index: 4,
    type: QuestionType.FILL_BLANK,
    chapterId: 8,
    questionText: "LSTM hücrelerinde, dışarıdan gelen güncel girdinin hücre durumuna ne düzeyde yazılacağını ve kaydedileceğini kurallı olarak hesaplayan kapıya __________ adı verilir.",
    correctAnswer: "Giriş kapısı",
    expectedAnswerDetail: "Giriş kapısı (Input Gate), o andaki yeni girdinin bellek durumuna katkısını belirler."
  },
  {
    id: "ch8_fill_5",
    index: 5,
    type: QuestionType.FILL_BLANK,
    chapterId: 8,
    questionText: "LSTM mimarisini daha sadeleştirerek unutma ve giriş kapılarını birleştiren ve iki kapılı bir tekrarlı yapı kuran sinir ağı birimine __________ adı verilir.",
    correctAnswer: "GRU",
    expectedAnswerDetail: "GRU (Gated Recurrent Unit), LSTM'den daha az parametreyle çalışan kapılı tekrarlı birim modelidir."
  },
  {
    id: "ch8_fill_6",
    index: 6,
    type: QuestionType.FILL_BLANK,
    chapterId: 8,
    questionText: "Farklı kaynak veya hedef alanlar arasındaki kavramsal dengeleri kurarak öğrenme başarısını yükseltmeye yönelik aktarım öğrenmesi dalına __________ denir.",
    correctAnswer: "Domen uyarlama",
    expectedAnswerDetail: "Domen uyarlama (Domain Adaptation), kaynağın dağıtımı ile hedefin dağıtımı arasındaki farkları eşitleyerek performansı korur."
  },
  {
    id: "ch8_fill_7",
    index: 7,
    type: QuestionType.FILL_BLANK,
    chapterId: 8,
    questionText: "Vaswani vd. tarafından 2017 yılında sunulan, tekrarlı döngüsel katmanları tamamen iptal edip sadece öz dikkat adımlarına dayanan modern mimari __________ olarak adlandırılır.",
    correctAnswer: "Transformer",
    expectedAnswerDetail: "Transformer mimarisi, paralelleşme yeteneği içeren ve dikkat mekanizmalarına yaslanan en popüler derin öğrenme model ailesidir."
  },
  {
    id: "ch8_fill_8",
    index: 8,
    type: QuestionType.FILL_BLANK,
    chapterId: 8,
    questionText: "Transformer modelinde, girdideki kelimelerin cümle içindeki mutlak veya bağıl konum koordinatlarını modele bildiren vektörel kodlamaya __________ adı verilir.",
    correctAnswer: "Konumsal kodlama",
    expectedAnswerDetail: "Konumsal kodlama (Positional Encoding / Placement Embeddings), sıralı olmayan dikkate kelime sırasını öğretmek için kullanılır."
  },
  {
    id: "ch8_fill_9",
    index: 9,
    type: QuestionType.FILL_BLANK,
    chapterId: 8,
    questionText: "Bir kelimenin diğer bütün kelimelerle olan anlamsal ilişkisini Query, Key ve Value vektör çarpımları aracılığıyla hesaplayan yöntem __________ olarak bilinir.",
    correctAnswer: "Öz dikkat",
    expectedAnswerDetail: "Öz dikkat (Self-Attention), girdideki her elemanın diğer her elemanla ilişkisini ağırlıklı katsayı matrisine (Attention Map) dönüştürür."
  },
  {
    id: "ch8_fill_10",
    index: 10,
    type: QuestionType.FILL_BLANK,
    chapterId: 8,
    questionText: "Modelin büyük bir veriyle ön eğitim aldıktan sonra, eldeki özel görev etiketlerine göre ağırlıklarının çok küçük öğrenme oranlarıyla güncellenmesi adımına __________ denir.",
    correctAnswer: "İnce ayar",
    expectedAnswerDetail: "İnce ayar (Fine-Tuning), genel yetenekli ön eğitimli bir modeli belirli bir alt probleme (duygu analizi, etiketleme vb.) uyarlama eğitimidir."
  },

  // MULTIPLE_CHOICE (1 to 10)
  {
    id: "ch8_mc_1",
    index: 1,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 8,
    questionText: "Bilginin ne kadarının saklanacağını, unutulacağını veya aktarılacağını belirleyen yapı. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Kapı mekanizması (Gate Mechanism)",
      "B) Hece sayacı (Syllable Counter)",
      "C) Alfabetik düzenleyici (Alphabetical Organizer)",
      "D) Unigram dil katsayısı (Unigram Language Coefficient)",
      "E) Noktalama işareti filtresi (Punctuation Filter)"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Kapı mekanizması (Gate Mechanism) (LSTM ve GRU içindeki kapılar), bilginin hücre durumuna girişini, saklanışını ve çıkışını yönlendirir."
  },
  {
    id: "ch8_mc_2",
    index: 2,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 8,
    questionText: "LSTM içinde önceki bellek bilgisinin ne kadarının silineceğini kontrol eder. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Konumsal kodlama metodu (Positional Encoding)",
      "B) Unutma kapısı (Forget Gate)",
      "C) FOPC niceleyici sembolü (FOPC Quantifier)",
      "D) Sözlükçe haritalama kuralı (Lexicon Mapping Rule)",
      "E) Çok başlı dikkat katmanı (Multi-Head Attention)"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Unutma kapısı (Forget Gate), LSTM ağlarında geçmişten gelen bilgilerin bir kısmını hücre belleğinden (cell state) temizlemekle görevlidir."
  },
  {
    id: "ch8_mc_3",
    index: 3,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 8,
    questionText: "Yeni bilginin belleğe ne ölçüde yazılacağını belirler. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Söylem bölütü (Discourse Segment)",
      "B) Resnik benzerlik formülü (Resnik Similarity)",
      "C) Giriş kapısı (Input Gate)",
      "D) Ayrıştırma kuralları listesi (Parsing Rules List)",
      "E) Kelime hece tablosu (Syllable Table)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Giriş kapısı (Input/Write Gate), o andaki yeni dilsel girdinin ne kadarının hücre durumuna kaydedileceğini hesaplar."
  },
  {
    id: "ch8_mc_4",
    index: 4,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 8,
    questionText: "Bellek durumundan hangi bilginin çıktı olarak aktarılacağını belirler. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Kaybolan gradyan hatası (Vanishing Gradient)",
      "B) Isa ve AKO hiyerarşisi (Isa and AKO)",
      "C) Sözlük tanımları örtüşmesi (Gloss Overlap)",
      "D) Çıkış kapısı (Output Gate)",
      "E) Yukarıdan aşağıya ayrıştırma (Top-Down Parsing)"
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Çıkış kapısı (Output Gate), hücrede bulunan mevcut bellek durumunun bir sonraki adım çıktısı (hidden state) olarak aktarımını kontrol eder."
  },
  {
    id: "ch8_mc_5",
    index: 5,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 8,
    questionText: "LSTM’den daha sade kapı yapısıyla sıralı veri işleyen tekrarlayan modeldir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Sonlu durum dil modeli (Finite State Language Model)",
      "B) K-Nearest Neighbors tekniği (KNN Technique)",
      "C) K-Means kümeleme mimarisi (K-Means Clustering)",
      "D) Ayrıştırma ağacı arama algoritması (Tree Search Algorithm)",
      "E) GRU (Kapılı Tekrarlayan Birim; Gated Recurrent Unit)"
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "GRU (Gated Recurrent Unit), LSTM hücrelerinin sadeleşmiş halidir; sadece güncelleme (update) ve reset (sıfırlama) kapıları bulunur."
  },
  {
    id: "ch8_mc_6",
    index: 6,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 8,
    questionText: "Diziyi hem ileri hem geri yönde işleyerek bağlamı çift yönlü kullanır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) İki yönlü tekrarlayan sinir ağı (BRNN (İki Yönlü Tekrarlayan Sinir Ağı; Bidirectional Recurrent Neural Network))",
      "B) Basit unigram filtreleme yöntemi (Simple Unigram Filtering)",
      "C) FOPC birinci derece yüklem mantığı (FOPC Predicate Logic)",
      "D) Kural tabanlı ontoloji yapısı (Rule-Based Ontological Structure)",
      "E) Lesk sözlükçe örtüşme algoritması (Lesk Gloss Overlap)"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "BRNN veya Bi-LSTM modelleri, diziyi hem soldan sağa hem de sağdan sola işleyen çift bağımsız katmanı entegre ederek anlamsal temsili güçlendirir."
  },
  {
    id: "ch8_mc_7",
    index: 7,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 8,
    questionText: "Öz dikkat mekanizmasına dayalı, sıralı işlemi paralelleştiren modern dil modeli mimarisidir. This concept is referred to as __________.",
    options: [
      "A) Sonlu durum transdüseri (FST)",
      "B) Transformer (Transformer)",
      "C) Gizli Markov Modeli (HMM)",
      "D) Kural tabanlı sözdizim parsingi (Rule-Based Parsing)",
      "E) Karar ağacı sınıflandırıcısı (Decision Tree)"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Transformer mimarisi, tekrarlı döngülere (recurrency) bağımlılığı kaldırarak, cümlenin tamamındaki dikkat hiyerarşilerini paralel ve yüksek başarım oranıyla modeller."
  },
  {
    id: "ch8_mc_8",
    index: 8,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 8,
    questionText: "Encoder ve decoder yapılarıyla dikkat temelli metin temsili öğrenen mimaridir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Sözlük tanımları eşleme modeli (Gloss Overlap Model)",
      "B) FOPC sembolik formülasyonu (FOPC Predicate Matrix)",
      "C) Transformer mimarisi (Transformer Architecture)",
      "D) Klasik trigram olasılığı (Trigram Probability)",
      "E) Aşağıdan yukarıya ayrıştırma ağacı (Bottom-Up Trees)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Standart Transformer hiyerarşisi, bir girdi temsili öğrenen encoder kısmı ve bu temsil üzerinden yeni diziler üreten decoder kısmından (Encoder-Decoder Architecture) oluşur."
  },
  {
    id: "ch8_mc_9",
    index: 9,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 8,
    questionText: "Bir dizideki her öğenin diğer öğelerle ilişkisini ağırlıklandırarak hesaplayan mekanizmadır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Kaybolan gradyan problemi (Vanishing Gradient Error)",
      "B) Kelime heceleme katsayısı (Word Syllable Coordinate)",
      "C) Öz dikkat (Self-Attention)",
      "D) Sözcüklere etiket atama işlemi (Part-In POS Tagging)",
      "E) Yüklem ve niceleyici eşleme ilişkisi (Predicate Association)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Öz dikkat (Self-Attention), girdi elemanlarının her birinin, cümledeki diğer tüm elemanlara olan anlamsal bağımlılık ve ilgisini temsil eder."
  },
  {
    id: "ch8_mc_10",
    index: 10,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 8,
    questionText: "Farklı temsil alt uzaylarında birden fazla dikkat hesabını aynı anda yürüten mekanizmadır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Sözcük türü etiketleyici (POS Tagger)",
      "B) Kelime unigram olasılığı hesabı (Unigram Probability)",
      "C) Mantıksal çıkarım operatörü (Logical Inference Operator)",
      "D) Olasılıksal CFG üretim kuralı (PCFG Rule)",
      "E) Çok başlı dikkat (Multi-Head Attention)"
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Çok başlı dikkat (Multi-Head Attention), öz dikkati bağımsız temsil uzaylarında paralel 'başlıklar' (heads) aracılığıyla yürüten ve farklı ilişkisel özellikleri harmanlayan mekanizmadır."
  },

  // SHORT_ANSWER (1 to 10)
  {
    id: "ch8_sa_1",
    index: 1,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 8,
    questionText: "Aktarım öğrenmesi geleneksel makine öğrenmesinden hangi yönleriyle ayrılır?",
    correctAnswer: "Geleneksel makine öğrenmesi, her yeni görev ve veri kümesi için sıfırdan eğitim yapmayı gerektirir ve bu görevler arasında bilgi transferi sağlayamaz. Aktarım öğrenmesi ise, modelin önceden çok büyük bir veri kümesinde öğrendiği genel dil özelliklerini ve temsilleri muhafaza ederek, daha az veri içeren yeni hedef görevlere aktarmasını sağlar. Bu da eğitim süresini düşürür, maliyetleri azaltır ve az veri içeren özel alanlarda bile yüksek başarı elde edilmesine olanak verir.",
    expectedAnswerDetail: "Geleneksel makine öğrenmesi, her yeni görev ve veri kümesi için sıfırdan eğitim yapmayı gerektirir ve bu görevler arasında bilgi transferi sağlayamaz. Aktarım öğrenmesi ise, modelin önceden çok büyük bir veri kümesinde öğrendiği genel dil özelliklerini ve temsilleri muhafaza ederek, daha az veri içeren yeni hedef görevlere aktarmasını sağlar. Bu da eğitim süresini düşürür, maliyetleri azaltır ve az veri içeren özel alanlarda bile yüksek başarı elde edilmesine olanak verir."
  },
  {
    id: "ch8_sa_2",
    index: 2,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 8,
    questionText: "Kaynak alan ve hedef alan farkı aktarım öğrenmesinde neden önemlidir?",
    correctAnswer: "Kaynak alan (source domain), modelin ilk ve kapsamlı eğitimi aldığı geniş veri tabanı iken; hedef alan (target domain), modelin asıl uyarlanması planlanan özel görev alanıdır. İki alanın kelime dağılımları ve dil kalıpları arasındaki farklar, aktarımın başarısını belirler. Eğer iki alan birbiriyle alakasız ise (örn: genel sosyal medya metinlerinden tıbbi rapor analizine geçiş), model kaynak hatasıyla karşılaşabilir. Bu yüzden alanlar arası uyum (domain adaptation) süreçleri aktarım başarısı için önemlidir.",
    expectedAnswerDetail: "Kaynak alan (source domain), modelin ilk ve kapsamlı eğitimi aldığı geniş veri tabanı iken; hedef alan (target domain), modelin asıl uyarlanması planlanan özel görev alanıdır. İki alanın kelime dağılımları ve dil kalıpları arasındaki farklar, aktarımın başarısını belirler. Eğer iki alan birbiriyle alakasız ise (örn: genel sosyal medya metinlerinden tıbbi rapor analizine geçiş), model kaynak hatasıyla karşılaşabilir. Bu yüzden alanlar arası uyum (domain adaptation) süreçleri aktarım başarısı için önemlidir."
  },
  {
    id: "ch8_sa_3",
    index: 3,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 8,
    questionText: "RNN yapısı sıralı verileri işlerken hangi sınırlılıklarla karşılaşabilir?",
    correctAnswer: "RNN (Tekrarlayan Sinir Ağları), girdileri adım adım (sıralı) işlemek zorundadır. Bu durum iki büyük sınırlılık yaratır: Birincisi, dizideki elemanlar hiyerarşik veya paralel olarak işlenemediği için modern donanımlardaki paralleşme güçlerinden yararlanamaz ve eğitim son derece yavaştır. İkincisi, dizi uzadıkça geçmişteki bilgilerin gradyan akışı kesilir ve kaybolan gradyan (vanishing gradient) hatası ortaya çıkar. Bu da modelin uzun vadeli bağımlılıkları ve uzun metin bağlamlarını hatırlamasını zorlaştırır.",
    expectedAnswerDetail: "RNN (Tekrarlayan Sinir Ağları), girdileri adım adım (sıralı) işlemek zorundadır. Bu durum iki büyük sınırlılık yaratır: Birincisi, dizideki elemanlar hiyerarşik veya paralel olarak işlenemediği için modern donanımlardaki paralleşme güçlerinden yararlanamaz ve eğitim son derece yavaştır. İkincisi, dizi uzadıkça geçmişteki bilgilerin gradyan akışı kesilir ve kaybolan gradyan (vanishing gradient) hatası ortaya çıkar. Bu da modelin uzun vadeli bağımlılıkları ve uzun metin bağlamlarını hatırlamasını zorlaştırır."
  },
  {
    id: "ch8_sa_4",
    index: 4,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 8,
    questionText: "LSTM ağlarında kapı mekanizmalarının işlevini açıklayınız.",
    correctAnswer: "LSTM (Uzun-Kısa Süreli Bellek), standart RNN'deki gradyan kaybolması sorununu kapı mekanizmalarıyla aşar. Hücrede üç temel kapı vardır: Unutma kapısı (forget gate), önceki hücre durumundaki gereksiz veya gürültülü bilgilerin ne kadarının silineceğini belirler; Giriş kapısı (input gate), yeni girdilerin hücre durumuna ne oranda yazılacağını kontrol eder; Çıkış kapısı (output gate) ise güncel hücre durumunun bir sonraki adım çıktısı olarak aktarılmasını formüle eder. Hücre durumu (cell state) bilgiyi korurken, kapılar bu bilgi akışını düzenleyen vanalar gibi çalışır.",
    expectedAnswerDetail: "LSTM (Uzun-Kısa Süreli Bellek), standart RNN'deki gradyan kaybolması sorununu kapı mekanizmalarıyla aşar. Hücrede üç temel kapı vardır: Unutma kapısı (forget gate), önceki hücre durumundaki gereksiz veya gürültülü bilgilerin ne kadarının silineceğini belirler; Giriş kapısı (input gate), yeni girdilerin hücre durumuna ne oranda yazılacağını kontrol eder; Çıkış kapısı (output gate) ise güncel hücre durumunun bir sonraki adım çıktısı olarak aktarılmasını formüle eder. Hücre durumu (cell state) bilgiyi korurken, kapılar bu bilgi akışını düzenleyen vanalar gibi çalışır."
  },
  {
    id: "ch8_sa_5",
    index: 5,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 8,
    questionText: "GRU ile LSTM arasındaki temel farkları doğal dil işleme açısından tartışınız.",
    correctAnswer: "GRU (Gated Recurrent Unit), LSTM hücrelerinin daha az parametreyle çalışan basitleştirilmiş bir varyasyonudur. LSTM'de hücre durumu (cell state) ve saklı durum (hidden state) adında iki ayrı bellek düzeyi varken, GRU'da sadece tek bir saklı durum vardır. LSTM'de üç kapı bulunurken, GRU unutma ve giriş kapılarını tek bir güncelleme (update) kapısında birleştirerek toplam iki kapı (update ve reset) kullanır. NLP açısından GRU, daha küçük modellerde daha hızlı eğitilirken, LSTM çok daha uzun ve karmaşık dizilerde daha ince bir bellek kontrolü sağlayabilir.",
    expectedAnswerDetail: "GRU (Gated Recurrent Unit), LSTM hücrelerinin daha az parametreyle çalışan basitleştirilmiş bir varyasyonudur. LSTM'de hücre durumu (cell state) ve saklı durum (hidden state) adında iki ayrı bellek düzeyi varken, GRU'da sadece tek bir saklı durum vardır. LSTM'de üç kapı bulunurken, GRU unutma ve giriş kapılarını tek bir güncelleme (update) kapısında birleştirerek toplam iki kapı (update ve reset) kullanır. NLP açısından GRU, daha küçük modellerde daha hızlı eğitilirken, LSTM çok daha uzun ve karmaşık dizilerde daha ince bir bellek kontrolü sağlayabilir."
  },
  {
    id: "ch8_sa_6",
    index: 6,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 8,
    questionText: "Çift yönlü tekrarlayan ağlar bağlam bilgisini nasıl güçlendirir?",
    correctAnswer: "Klasik tekrarlı ağlar diziyi yalnızca soldan sağa doğru işlediği için, bir kelimeyi tahmin ederken sadece kendisinden önce geçen kelimelerin bağlamından yararlanabilir. Oysa doğal dilde bir kelimenin gerçek anlamı kendisinden sonraki kelimelerle de belirlenebilir. Çift yönlü tekrarlayan ağlar (BRNN / Bi-LSTM), diziyi hem soldan sağa hem de sağdan sola işleyen paralel iki ayrı tekrarlı katman kullanır. Bu iki katmandan elde edilen bağlam çıktıları birleştirilerek, her kelime için çift yönlü ve eksiksiz bir anlamsal bağlam temsili oluşturulması sağlanır.",
    expectedAnswerDetail: "Klasik tekrarlı ağlar diziyi yalnızca soldan sağa doğru işlediği için, bir kelimeyi tahmin ederken sadece kendisinden önce geçen kelimelerin bağlamından yararlanabilir. Oysa doğal dilde bir kelimenin gerçek anlamı kendisinden sonraki kelimelerle de belirlenebilir. Çift yönlü tekrarlayan ağlar (BRNN / Bi-LSTM), diziyi hem soldan sağa hem de sağdan sola işleyen paralel iki ayrı tekrarlı katman kullanır. Bu iki katmandan elde edilen bağlam çıktıları birleştirilerek, her kelime için çift yönlü ve eksiksiz bir anlamsal bağlam temsili oluşturulması sağlanır."
  },
  {
    id: "ch8_sa_7",
    index: 7,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 8,
    questionText: "Transformer mimarisi RNN tabanlı yaklaşımlara göre hangi avantajları sağlar?",
    correctAnswer: "Transformer, tekrarlı ve adım adım işleme döngülerini (recurrence) tamamen ortadan kaldırmıştır. Cümlenin bütün kelimelerini aynı anda paralel olarak sisteme besler; bu da eğitim sürelerini GPU'larda inanılmaz düzeyde kısaltır. Ayrıca 'öz dikkat' (self-attention) mekanizması sayesinde, kelimelerin aralarındaki mesafe ne kadar uzun olursa olsun doğrudan bağ kurabilir ve RNN'lerdeki gibi uzun vadeli bağımlılıkları unutma sorunuyla karşılaşmaz. Bu da çok daha büyük modellerin ve veri kümelerinin verimli şekilde eğitilmesine olanak tanımıştır.",
    expectedAnswerDetail: "Transformer, tekrarlı ve adım adım işleme döngülerini (recurrence) tamamen ortadan kaldırmıştır. Cümlenin bütün kelimelerini aynı anda paralel olarak sisteme besler; bu da eğitim sürelerini GPU'larda inanılmaz düzeyde kısaltır. Ayrıca 'öz dikkat' (self-attention) mekanizması sayesinde, kelimelerin aralarındaki mesafe ne kadar uzun olursa olsun doğrudan bağ kurabilir ve RNN'lerdeki gibi uzun vadeli bağımlılıkları unutma sorunuyla karşılaşmaz. Bu da çok daha büyük modellerin ve veri kümelerinin verimli şekilde eğitilmesine olanak tanımıştır."
  },
  {
    id: "ch8_sa_8",
    index: 8,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 8,
    questionText: "Öz dikkat mekanizmasının dil modelleme açısından rolünü açıklayınız.",
    correctAnswer: "Dil modellemede öz dikkat (self-attention), bir cümledeki her bir kelimenin, cümledeki diğer tüm kelimelerle olan anlamsal ilişkisini, Query (Sorgu), Key (Anahtar) ve Value (Değer) matris çarpımlarıyla hesaplar. Bu mekanizma, her kelime için diğer kelimelerin ne kadar ağırlık taşıdığını gösteren bir dikkat haritası (Attention Map) oluşturur. Örneğin, 'Banka gidip para çektim' cümlesinde 'banka' kelimesinin 'para' kelimesiyle olan dikkat ilişkisi yüksek çıkacağı için kelimenin finansal anlamı pekiştirilmiş olur.",
    expectedAnswerDetail: "Dil modellemede öz dikkat (self-attention), bir cümledeki her bir kelimenin, cümledeki diğer tüm kelimelerle olan anlamsal ilişkisini, Query (Sorgu), Key (Anahtar) ve Value (Değer) matris çarpımlarıyla hesaplar. Bu mekanizma, her kelime için diğer kelimelerin ne kadar ağırlık taşıdığını gösteren bir dikkat haritası (Attention Map) oluşturur. Örneğin, 'Banka gidip para çektim' cümlesinde 'banka' kelimesinin 'para' kelimesiyle olan dikkat ilişkisi yüksek çıkacağı için kelimenin finansal anlamı pekiştirilmiş olur."
  },
  {
    id: "ch8_sa_9",
    index: 9,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 8,
    questionText: "BERT’in çift yönlü bağlam kullanımı doğal dil anlama görevlerinde nasıl katkı sağlar?",
    correctAnswer: "BERT (Bidirectional Encoder Representations from Transformers), eğitiminde maskelenmiş dil modelleme (Masked Language Modeling) kuralını kullanır. Cümledeki bazı kelimeler maskelenir ve model bu kelimeleri hem soldan gelen hem de sağdan gelen bağlam bilgilerini aynı anda kullanarak tahmin etmeye çalışır. Bu çift yönlü derin bağlamsal temsil gücü, BERT'in kelime ve cümlelerin anlamsal ilişkilerini noksansız anlamasını sağlar ve duygu analizi, soru yanıtlama veya sözcük türü etiketleme gibi dil anlama (NLU) görevlerinde modellerin başarısını zirveye taşır.",
    expectedAnswerDetail: "BERT (Bidirectional Encoder Representations from Transformers), eğitiminde maskelenmiş dil modelleme (Masked Language Modeling) kuralını kullanır. Cümledeki bazı kelimeler maskelenir ve model bu kelimeleri hem soldan gelen hem de sağdan gelen bağlam bilgilerini aynı anda kullanarak tahmin etmeye çalışır. Bu çift yönlü derin bağlamsal temsil gücü, BERT'in kelime ve cümlelerin anlamsal ilişkilerini noksansız anlamasını sağlar ve duygu analizi, soru yanıtlama veya sözcük türü etiketleme gibi dil anlama (NLU) görevlerinde modellerin başarısını zirveye taşır."
  },
  {
    id: "ch8_sa_10",
    index: 10,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 8,
    questionText: "Ön eğitim ve ince ayar süreçleri NLP modellerinin yeniden kullanılabilirliğini nasıl artırır?",
    correctAnswer: "Ön eğitim (pre-training) aşamasında devasa dil modelleri genel dünya derlemlerinden okuma anlama yeteneği kazanır; bu zor ve maliyetli aşama sadece bir kez yapılır. Elde edilen bu güçlü temel, ince ayar (fine-tuning) sayesinde sadece son katmanların değiştirilmesiyle saatler veya dakikalar içinde yepyeni dilsel görevlere (örn: bankacılık chatbot'u, tıbbi evrak sınıflandırıcı) az miktarda etiketli veriyle uyarlanabilir. Bu iki aşamalı yaklaşım, tek bir güçlü model tabanının binlerce farklı spesifik NLP uygulamasında yeniden ve verimli olarak kullanılmasını sağlar.",
    expectedAnswerDetail: "Ön eğitim (pre-training) aşamasında devasa dil modelleri genel dünya derlemlerinden okuma anlama yeteneği kazanır; bu zor ve maliyetli aşama sadece bir kez yapılır. Elde edilen bu güçlü temel, ince ayar (fine-tuning) sayesinde sadece son katmanların değiştirilmesiyle saatler veya dakikalar içinde yepyeni dilsel görevlere (örn: bankacılık chatbot'u, tıbbi evrak sınıflandırıcı) az miktarda etiketli veriyle uyarlanabilir. Bu iki aşamalı yaklaşım, tek bir güçlü model tabanının binlerce farklı spesifik NLP uygulamasında yeniden ve verimli olarak kullanılmasını sağlar."
  }
];
