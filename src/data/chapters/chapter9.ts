import { Question, QuestionType } from "../../types";

export const chapter9Questions: Question[] = [
  // TRUE_FALSE (1 to 10)
  {
    id: "ch9_tf_1",
    index: 1,
    type: QuestionType.TRUE_FALSE,
    chapterId: 9,
    questionText: "Bilgi erişimi (Information Retrieval - IR), kullanıcının bilgi ihtiyacını karşılamak amacıyla büyük doküman koleksiyonları içinden en ilgili belgelerin bulunması ve sıralanması görevidir.",
    correctAnswer: "D",
    expectedAnswerDetail: "IR sistemleri, arama motorlarının temel iskeletini oluşturur ve sorgu ile doküman ilgililiğini modeller."
  },
  {
    id: "ch9_tf_2",
    index: 2,
    type: QuestionType.TRUE_FALSE,
    chapterId: 9,
    questionText: "Vektör uzayı modellerinde (Vector Space Models), hem dokümanlar hem de kullanıcı sorgusu aynı çok boyutlu uzayda sayısal vektörler olarak temsil edilir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Vektör alanında doküman ve sorgu yakınlıkları (örn: Cosine similarity) hesaplanarak alaka düzeyi bulunur."
  },
  {
    id: "ch9_tf_3",
    index: 3,
    type: QuestionType.TRUE_FALSE,
    chapterId: 9,
    questionText: "TF-IDF ağırlıklandırma yöntemi, bir terimin bir dokümandaki frekansı arttıkça onun değerini artırırken, tüm doküman koleksiyonundaki yaygınlığı arttıkça değerini otomatik olarak düşürür.",
    correctAnswer: "D",
    expectedAnswerDetail: "TF (Terim Sıklığı) yerel önemi artırır; IDF (Ters Doküman Sıklığı) ise her belgede geçen yaygın bağlaç veya kelimelerin ayırıcı gücünü törpüler."
  },
  {
    id: "ch9_tf_4",
    index: 4,
    type: QuestionType.TRUE_FALSE,
    chapterId: 9,
    questionText: "LSI (Gizil Anlamsal İndeksleme), dokümanlardaki eşanlamlı veya doğrudan yan yana gelmeyen kavramları yakalamak için SVD (Tekil Değer Ayrışımı) gibi matris sadeleştirme yöntemlerini kullanamaz.",
    correctAnswer: "Y", // "kullanamaz" -> YANLIŞ. LSI'ın özü matrisi SVD ile sadeleştirmektir! O yüzden correctAnswer "Y"
    expectedAnswerDetail: "LSI, kelime-doküman matrisini SVD (Singular Value Decomposition) yöntemiyle daha düşük boyutlu bir gürültüsüz anlamsal uzaya indirgeyerek eşanlam yapılarını çözer."
  },
  {
    id: "ch9_tf_5",
    index: 5,
    type: QuestionType.TRUE_FALSE,
    chapterId: 9,
    questionText: "Çıkarıcı (Extractive) özetleme yöntemi, kaynak metinden en önemli cümleleri doğrudan seçip kopyalayarak bir özet oluştururken, orijinal metinde bulunmayan hiçbir yeni kelime üretmez.",
    correctAnswer: "D",
    expectedAnswerDetail: "Çıkarıcı özetleme, cümleleri değiştirmeden önem derecesine göre kırparak kompoze eder."
  },
  {
    id: "ch9_tf_6",
    index: 6,
    type: QuestionType.TRUE_FALSE,
    chapterId: 9,
    questionText: "Soyutlayıcı (Abstractive) özetleme yöntemi, kaynak metnin anlamsal özünü kavradıktan sonra, tıpkı bir insanın yapacağı gibi yepyeni cümleler ve kelimeler kullanarak özet üretmeye odaklanır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Soyutlayıcı özetleme, doğal dil üretimi (NLG) ve encoder-decoder yapıları kullanarak anlamı yeniden ifade (paraphrase) eder."
  },
  {
    id: "ch9_tf_7",
    index: 7,
    type: QuestionType.TRUE_FALSE,
    chapterId: 9,
    questionText: "Soru yanıtlama (Q&A) sistemleri, sadece kullanıcının sorgusundaki anahtar kelimeleri eşleyerek o kelimelerin geçtiği tüm dokümanı bir bütün olarak kullanıcıya vermekten ibarettir.",
    correctAnswer: "Y", // "dokümanı bir bütün olarak kullanıcıya vermekten ibarettir" -> YANLIŞ. Q&A sistemleri doğrudan spesifik cevabı (örneğin tarih veya ad) süzüp vermeyi hedefler. O yüzden correctAnswer "Y"
    expectedAnswerDetail: "Bilgi erişimi doküman listelerken; Soru Yanıtlama (Q&A) doğrudan sorunun kesin ve kısa cevabını (ad, tarih, yer) süzüp sunmayı hedefler."
  },
  {
    id: "ch9_tf_8",
    index: 8,
    type: QuestionType.TRUE_FALSE,
    chapterId: 9,
    questionText: "Değerlendirme ölçütlerinden Kesinlik (Precision), sistemin ilgili diye getirdiği belgeler içindeki gerçekten ilgili olanların oranını hesaplar.",
    correctAnswer: "D",
    expectedAnswerDetail: "Precision = İlgili ve Getirilen / Getirilen Toplam Belge sayısı oranını ifade eder."
  },
  {
    id: "ch9_tf_9",
    index: 9,
    type: QuestionType.TRUE_FALSE,
    chapterId: 9,
    questionText: "Geri çağırma (Recall) ölçütü, sistemin getirdiği belgelerin tamamının anlamsal kalitesini ölçer; koleksiyondaki getirilmemiş ilgili belgeleri dikkate almaz.",
    correctAnswer: "Y", // "koleksiyondaki getirilmemiş ilgili belgeleri dikkate almaz" -> YANLIŞ. Recall tam tersine koleksiyondaki tüm ilgili belgelerin kaçının bulunabildiğini ölçer, yani getirilmemiş olanları dikkate alır! O yüzden correctAnswer "Y"
    expectedAnswerDetail: "Recall = Getirilen İlgili / Koleksiyondaki Toplam İlgili Belge sayısıdır, dolayısıyla gözden kaçan ilgili belgeleri doğrudan hesaba katar."
  },
  {
    id: "ch9_tf_10",
    index: 10,
    type: QuestionType.TRUE_FALSE,
    chapterId: 9,
    questionText: "F-ölçütü (F-Measure), Precision ve Recall değerlerinin harmonik ortalaması olup, bu iki başarım metriğini tek bir dengeli skor halinde harmanlamak için kullanılır.",
    correctAnswer: "D",
    expectedAnswerDetail: "F-ölçütü (özellikle F1-Skor), kesinlik ve duyarlılığın (recall) ödünleşimini dengeli biçimde yansıtan harmonik ortalamadır."
  },

  // FILL_BLANK (1 to 10)
  {
    id: "ch9_fill_1",
    index: 1,
    type: QuestionType.FILL_BLANK,
    chapterId: 9,
    questionText: "Bilgi erişiminde, bir terimin bütün koleksiyonda ne kadar nadir veya yaygın olduğunu hesaplayarak kelimenin ayırt edici gücünü ölçen katsayıya __________ adı verilir.",
    correctAnswer: "IDF",
    expectedAnswerDetail: "IDF (Ters Doküman Sıklığı; Inverse Document Frequency) terimin ayırt ediciliğini belirleyen temel metriktir."
  },
  {
    id: "ch9_fill_2",
    index: 2,
    type: QuestionType.FILL_BLANK,
    chapterId: 9,
    questionText: "Sözcük-doküman matrisini Tekil Değer Ayrışımı (SVD) kullanarak daha düşük boyutlu ve gürültüsüz anlamsal koordinatlara indirgeyen bilgi erişim yaklaşımına __________ adı verilir.",
    correctAnswer: "Gizil anlamsal indeksleme",
    expectedAnswerDetail: "Gizil anlamsal indeksleme (LSI / LSA - Latent Semantic Indexing), kelimelerin anlamsal uzay ilişkilerini düşük boyutta modeller."
  },
  {
    id: "ch9_fill_3",
    index: 3,
    type: QuestionType.FILL_BLANK,
    chapterId: 9,
    questionText: "Kaynak metinden en önemli cümle veya paragraf yapılarını doğrudan seçerek, orijinal metnin dil yapısını değiştirmeden oluşturulan hızlı özetleme türüne __________ adı verilir.",
    correctAnswer: "Çıkarıcı özetleme",
    expectedAnswerDetail: "Çıkarıcı (Extractive) özetleme, cümleleri değiştirmeden doğrudan kopyalayıp seçen verimli özetleme modelidir."
  },
  {
    id: "ch9_fill_4",
    index: 4,
    type: QuestionType.FILL_BLANK,
    chapterId: 9,
    questionText: "Doğal dil üretimi yeteneklerini kullanarak, kaynak metindeki anlamı farklı cümle yapılarıyla yeniden ifade (paraphrase) eden ileri düzey özetleme yöntemine __________ denir.",
    correctAnswer: "Soyutlayıcı özetleme",
    expectedAnswerDetail: "Soyutlayıcı (Abstractive) özetleme, dil üretimi modelleriyle metni sıfırdan yorumlayıp özetler."
  },
  {
    id: "ch9_fill_5",
    index: 5,
    type: QuestionType.FILL_BLANK,
    chapterId: 9,
    questionText: "Metin özetlemede, kullanıcının sisteme girdiği özel bir arama ifadesine veya sorusuna odaklanarak ilgili kısımlardan özet çıkaran yönteme __________ adı verilir.",
    correctAnswer: "Sorgu odaklı özetleme",
    expectedAnswerDetail: "Sorgu odaklı özetleme (Query-Focused Summarization - QFS), özeti kullanıcının sorusuna doğrudan yanıt verecek şekilde sınırlar."
  },
  {
    id: "ch9_fill_6",
    index: 6,
    type: QuestionType.FILL_BLANK,
    chapterId: 9,
    questionText: "Bilgi erişim sistemlerinin performansını değerlendirirken, sistem tarafından getirilen belgelerden gerçekten ilgili olanların oranını hesaplayan metriğe __________ adı verilir.",
    correctAnswer: "Kesinlik",
    expectedAnswerDetail: "Kesinlik (Precision), getirilen adayların içindeki başarı/doğru oranını (True Positives / Predicted Positives) simgeler."
  },
  {
    id: "ch9_fill_7",
    index: 7,
    type: QuestionType.FILL_BLANK,
    chapterId: 9,
    questionText: "Bilgi erişim sisteminin, tüm belge koleksiyonu içindeki gerçekten ilgili olan belgelerin yüzde kaçını bulup getirebildiğini gösteren duyarlılık ölçüsüne __________ denir.",
    correctAnswer: "Geri çağırma",
    expectedAnswerDetail: "Geri çağırma (Recall), sistemin hedef kitledeki ilgili belgelerin ne kadarını yakaladığını (True Positives / Actual Positives) ölçer."
  },
  {
    id: "ch9_fill_8",
    index: 8,
    type: QuestionType.FILL_BLANK,
    chapterId: 9,
    questionText: "Doküman sıralama algoritması BM25, TF-IDF formülünü kelime doygunluğu (saturation) ve doküman uzunluğu normalizasyonu katsayılarıyla zenginleştiren __________ tabanlı bir sıralama modelidir.",
    correctAnswer: "Olasılıksal",
    expectedAnswerDetail: "BM25, istatistiksel ve olasılıksal bilgi erişimi modellerinin (okapi) en popüler ve güçlü temsilcisidir."
  },
  {
    id: "ch9_fill_9",
    index: 9,
    type: QuestionType.FILL_BLANK,
    chapterId: 9,
    questionText: "Otomatik özetleme modellerinin ürettiği özetlerin kalitesini, altın standart insan özetleriyle n-gram örtüşmeleri (co-occurrence) üzerinden otomatik ölçen metriğe __________ adı verilir.",
    correctAnswer: "ROUGE",
    expectedAnswerDetail: "ROUGE ölçütü (özellikle ROUGE-1, ROUGE-2, ROUGE-L), özetleme çalışmalarında n-gram eşleşmelerine dayalı standart otomatik değerlendirme aracıdır."
  },
  {
    id: "ch9_fill_10",
    index: 10,
    type: QuestionType.FILL_BLANK,
    chapterId: 9,
    questionText: "İki metin veya vektör arasındaki doğrusal açıyı kullanarak, kelime veya belge benzerliğini hesaplamaya yarayan en yaygın trigonometrik ölçüme __________ denir.",
    correctAnswer: "Kosinüs benzerliği",
    expectedAnswerDetail: "Kosinüs benzerliği (Cosine Similarity), iki yönlü vektör arasındaki açının kosinüsünü ölçerek anlamsal yakınlığı yön bağımsız değerlendirir."
  },

  // MULTIPLE_CHOICE (1 to 10)
  {
    id: "ch9_mc_1",
    index: 1,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 9,
    questionText: "Belgenin önemli bilgilerini koruyarak daha kısa metin üretme görevidir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Metin özetleme (Text Summarization)",
      "B) Yazım denetimi (Spelling Check)",
      "C) Hece bölme (Syllabification)",
      "D) Ses sentezi (Text-to-Speech)",
      "E) Karakter tanıma (OCR)"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Metin özetleme, uzun dokümanları ana fikri ve önemli argümanları koruyacak şekilde daha kısa ve yoğun metinlere dönüştürmekle görevlidir."
  },
  {
    id: "ch9_mc_2",
    index: 2,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 9,
    questionText: "Kaynak metindeki ana fikirleri daha kısa biçimde sunan metindir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Sözlük (Dictionary)",
      "B) Özet (Summary)",
      "C) Gramer tablosu (Grammar Chart)",
      "D) Ses dosyası (Audio File)",
      "E) Veritabanı logu (System Log)"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Özet (Summary), bir belgenin özünü, önemli noktalarını barındıran yoğun ve anlamlı kısa temsilidir."
  },
  {
    id: "ch9_mc_3",
    index: 3,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 9,
    questionText: "Özetleme modellerinin eğitimi veya değerlendirilmesi için kullanılan belge-özet çiftleridir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) POS etiket kümesi (POS Tagset)",
      "B) Morfoloji sözlüğü (Morphological Lexicon)",
      "C) Özetleme veri kümesi (Summarization Dataset)",
      "D) Ses frekans listesi (Phonetic Frequency List)",
      "E) CFG üretim kuralları (CFG Production Rules)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Özetleme veri kümesi (Summarization Dataset - örn: CNN/DailyMail), modellerin eğitilmesi için orijinal metinleri ve insan yazımı referans özetleri barındırır."
  },
  {
    id: "ch9_mc_4",
    index: 4,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 9,
    questionText: "Kaynak metinden önemli cümleleri seçerek özet oluşturma yaklaşımıdır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Çıkarıcı özetleme (Extractive Summarization)",
      "B) Soyutlayıcı özetleme (Abstractive Summarization)",
      "C) Kelime anlamı belirleme (WSD)",
      "D) Bağımlılık analizi (Dependency Parsing)",
      "E) Sesbilimsel sentezleme (Phonetic Synthesis)"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Çıkarıcı (Extractive) özetleme, orijinal metnin cümlelerini modifiye etmeden doğrudan cımbızlayıp birleştirerek özet kurar."
  },
  {
    id: "ch9_mc_5",
    index: 5,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 9,
    questionText: "Kaynak metnin anlamını yeniden ifade ederek yeni cümlelerle özet üretme yaklaşımıdır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Basit unigram eşleme (Simple Unigram matching)",
      "B) FOPC mantıksal sorgulama (FOPC Predicate Query)",
      "C) Soyutlayıcı özetleme (Abstractive Summarization)",
      "D) K-Nearest Neighbors tekniği (KNN classification)",
      "E) Sözlükçe listeleme metodu (Lexicon Listing)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Soyutlayıcı (Abstractive) özetleme, metnin anlamını süzdükten sonra sıfırdan yeni cümle kalıpları ve kelimeler kullanarak akıcı bir özet yazar."
  },
  {
    id: "ch9_mc_6",
    index: 6,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 9,
    questionText: "Metinin konusunu genel biçimde tanıtan, ayrıntıları sınırlı veren özetleme türüdür. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Gösterge özetleme (Indicative Summarization)",
      "B) Bilgilendirici özetleme (Informative Summarization)",
      "C) Anahtar kelime listesi (Keyword Listing)",
      "D) FOPC niceleyici kuramı (FOPC Quantifier)",
      "E) Cümle uzunluğu analizi (Sentence Length Analysis)"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Gösterge özetleme (Indicative Summarization), metnin içeriğini detaylandırmadan sadece hangi konulardan bahsettiğini genel hatlarıyla bildiren tanıtıcı özettir."
  },
  {
    id: "ch9_mc_7",
    index: 7,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 9,
    questionText: "Belgenin temel bilgi içeriğini kapsamlı biçimde aktaran özet türüdür. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Hece tablosu (Syllable Chart)",
      "B) Bilgilendirici özetleme (Informative Summarization)",
      "C) Sesbilimsel frekans (Phonetic Frequency)",
      "D) Sözlükçe eşleme kuralı (Lexicon Rule)",
      "E) Bağımlılık ağacı (Dependency Tree)"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Bilgilendirici özetleme (Informative Summarization), orijinal belgede sunulan ana bilgileri, gerçekleri ve argümanları noksansız yansıtmaya odaklanır."
  },
  {
    id: "ch9_mc_8",
    index: 8,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 9,
    questionText: "Belgedeki önemli kelime veya ifadeleri özet çıktısı olarak sunan yaklaşımdır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Kelime unigram olasılığı (Unigram Probability)",
      "B) Morfolojik ek çıkarma (Stemming)",
      "C) Anahtar kelime özetleme (Keyword Summarization)",
      "D) Ayrıştırma ağacı dalları (Parsing Tree Branches)",
      "E) FOPC mantıksal niceleyicisi (FOPC Quantifier)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Anahtar kelime özetleme (Keyword Summarization / Extraction) metindeki en önemli, konuyu en iyi özetleyen kelime veya kelime gruplarını ayıklar."
  },
  {
    id: "ch9_mc_9",
    index: 9,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 9,
    questionText: "Metni genellikle tek satırlık başlık biçiminde özetleme türüdür. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Başlık özetleme (Headline Summarization)",
      "B) Sözlük tanımları eşlemesi (Gloss Overlap)",
      "C) Trigram dil modeli (Trigram Language Model)",
      "D) Sonlu durum haritası (FST Map)",
      "E) Karar ağacı modeli (Decision Tree)"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Başlık özetleme (Headline Summarization), haber veya makale metinlerini çok vurucu, tek satırlık veya birkaç kelimelik bir başlığa sıkıştırma görevidir."
  },
  {
    id: "ch9_mc_10",
    index: 10,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 9,
    questionText: "Özeti belirli bir sorguyla ilişkili içeriklere odaklayarak üretir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Sözcük türü etiketleyici (POS Tagger)",
      "B) CFG hiyerarşisi modeli (CFG Model)",
      "C) Sorgu odaklı özetleme (QFS (Sorgu Odaklı Özetleme; Query-Focused Summarization))",
      "D) Rastgele kelime seçimi (Random Word Selection)",
      "E) Ses dalgası analizi (Phonetic Wave Analysis)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Sorgu odaklı özetleme (Query-Focused Summarization), oluşturulan özetin doğrudan kullanıcının sorgusuyla veya merak ettiği özel temayla uyuşmasını garanti eder."
  },

  // SHORT_ANSWER (1 to 10)
  {
    id: "ch9_sa_1",
    index: 1,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 9,
    questionText: "Bilgi erişim sistemlerinde sorgu, belge ve ilgililik kavramları arasındaki ilişkiyi açıklayınız.",
    correctAnswer: "Bilgi erişim sistemlerinde (IR), kullanıcının ihtiyaç duyduğu konu 'sorgu' (query) adıyla ifade edilen birkaç kelimelik bir arama girdisidir. Sistem elindeki 'belge' (document) havuzunu tarayarak bu sorguya en yakın olanları seçer. 'İlgililik' (relevance) ise, getirilen belgelerin kullanıcının asıl aradığı bilgi ihtiyacını ne kadar karşıladığını gösteren anlamsal köprüdür. İlgililik matematiksel olarak sorgu vektörü ve doküman vektörü arasındaki benzerlik katsayılarıyla modellenerek belgelerin en alakalılardan en alakasızlara doğru sıralanmasını sağlar.",
    expectedAnswerDetail: "Bilgi erişim sistemlerinde (IR), kullanıcının ihtiyaç duyduğu konu 'sorgu' (query) adıyla ifade edilen birkaç kelimelik bir arama girdisidir. Sistem elindeki 'belge' (document) havuzunu tarayarak bu sorguya en yakın olanları seçer. 'İlgililik' (relevance) ise, getirilen belgelerin kullanıcının asıl aradığı bilgi ihtiyacını ne kadar karşıladığını gösteren anlamsal köprüdür. İlgililik matematiksel olarak sorgu vektörü ve doküman vektörü arasındaki benzerlik katsayılarıyla modellenerek belgelerin en alakalılardan en alakasızlara doğru sıralanmasını sağlar."
  },
  {
    id: "ch9_sa_2",
    index: 2,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 9,
    questionText: "Vektör uzayı modeli neden metinleri sayısal vektörler olarak temsil eder?",
    correctAnswer: "Vektör uzayı modeli, sözel ve yapısal olmayan metin belgelerini, bilgisayarların üzerinde işlem yapabileceği, kıyaslayabileceği ve benzerlik oranlarını hesaplayabileceği biçimsel bir matematiksel dile dönüştürmeyi amaçlar. Bu modelde, derlemdeki her bir kelime çok boyutlu bir anlamsal uzayın bir boyutunu temsil eder ve her doküman bu uzayda bir nokta/vektör olur. Böylece kelime mevcudiyetleri ve ağırlıkları sayısal koordinatlara dökülerek, iki belgenin veya sorgunun birbirine yakınlığı kosinüs benzerliği gibi vektörel hesaplamalarla saniyeler içinde ölçülebilir.",
    expectedAnswerDetail: "Vektör uzayı modeli, sözel ve yapısal olmayan metin belgelerini, bilgisayarların üzerinde işlem yapabileceği, kıyaslayabileceği ve benzerlik oranlarını hesaplayabileceği biçimsel bir matematiksel dile dönüştürmeyi amaçlar. Bu modelde, derlemdeki her bir kelime çok boyutlu bir anlamsal uzayın bir boyutunu temsil eder ve her doküman bu uzayda bir nokta/vektör olur. Böylece kelime mevcudiyetleri ve ağırlıkları sayısal koordinatlara dökülerek, iki belgenin veya sorgunun birbirine yakınlığı kosinüs benzerliği gibi vektörel hesaplamalarla saniyeler içinde ölçülebilir."
  },
  {
    id: "ch9_sa_3",
    index: 3,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 9,
    questionText: "TF-IDF ağırlıklandırması belge sıralamaya nasıl katkı sağlar?",
    correctAnswer: "TF-IDF, kelimelerin doküman bazındaki önemiyle koleksiyon genelindeki ayırt ediciliği arasında mükemmel bir denge kurar. TF (Terim Sıklığı), bir kelime bir dokümanda ne kadar çok geçiyorsa, o belgenin o kelimeyle o kadar ilgili olduğunu varsayar. IDF (Ters Doküman Sıklığı) ise, 've', 'bir', 'için' gibi hemen her belgede geçen yaygın kelimelerin ağırlığını logaritmik olarak düşürür; sadece nadir ve teknik kelimelerin ayırıcı değerini yükseltir. Bu ikisinin çarpımı, sorguyla en çok eşleşen özgün içerikli belgelerin üst sıralarda yer almasını sağlar.",
    expectedAnswerDetail: "TF-IDF, kelimelerin doküman bazındaki önemiyle koleksiyon genelindeki ayırt ediciliği arasında mükemmel bir denge kurar. TF (Terim Sıklığı), bir kelime bir dokümanda ne kadar çok geçiyorsa, o belgenin o kelimeyle o kadar ilgili olduğunu varsayar. IDF (Ters Doküman Sıklığı) ise, 've', 'bir', 'için' gibi hemen her belgede geçen yaygın kelimelerin ağırlığını logaritmik olarak düşürür; sadece nadir ve teknik kelimelerin ayırıcı değerini yükseltir. Bu ikisinin çarpımı, sorguyla en çok eşleşen özgün içerikli belgelerin üst sıralarda yer almasını sağlar."
  },
  {
    id: "ch9_sa_4",
    index: 4,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 9,
    questionText: "LSI ve SVD yöntemlerinin bilgi erişimindeki rolünü açıklayınız.",
    correctAnswer: "Klasik bilgi erişimi modelleri kelimelerin bire bir yüzey eşleşmelerine dayanır; bu yüzden eşanlamlı kelimeleri (örn: 'hekim' ve 'doktor') eşleştiremez. Gizil Anlamsal İndeksleme (LSI), kelime-doküman matrisini Tekil Değer Ayrışımı (SVD) adı verilen matris cebriyle daha düşük boyutlu bir anlamsal uzaya indirger. SVD, verideki yüksek frekanslı gürültüleri filtreleyerek kelimelerin birlikte görünme örüntülerindeki 'gizli' (latent) anlam ilişkilerini ve eşanlam eşleşmelerini ortaya çıkarır. Böylece arama sorgusu, bire bir yazmasa da anlamsal olarak ilişkili belgeleri bulabilir.",
    expectedAnswerDetail: "Klasik bilgi erişimi modelleri kelimelerin bire bir yüzey eşleşmelerine dayanır; bu yüzden eşanlamlı kelimeleri (örn: 'hekim' ve 'doktor') eşleştiremez. Gizil Anlamsal İndeksleme (LSI), kelime-doküman matrisini Tekil Değer Ayrışımı (SVD) adı verilen matris cebriyle daha düşük boyutlu bir anlamsal uzaya indirger. SVD, verideki yüksek frekanslı gürültüleri filtreleyerek kelimelerin birlikte görünme örüntülerindeki 'gizli' (latent) anlam ilişkilerini ve eşanlam eşleşmelerini ortaya çıkarır. Böylece arama sorgusu, bire bir yazmasa da anlamsal olarak ilişkili belgeleri bulabilir."
  },
  {
    id: "ch9_sa_5",
    index: 5,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 9,
    questionText: "Söylem bölütleme bilgi erişim performansını nasıl etkileyebilir?",
    correctAnswer: "Çok uzun ve farklı konulardan bahseden dokümanlar, kelime yoğunlukları nedeniyle klasik bilgi erişim modellerinde alakasız sorgularda bile getirilebilir veya tam tersine, aranan spesifik konu uzun metnin içinde boğulduğu için gözden kaçabilir. Söylem bölütleme (Discourse Segmentation), bu devasa belgeleri konu sınırlarına göre anlamlı ve bütünsel alt bölümlere ayırır. Sistem de belgenin tamamı yerine sadece ilgili alt bölütleri tarayıp indeksleyerek, çok daha isabetli, odaklanmış ve gürültüsüz bilgi erişim sonuçları sağlar.",
    expectedAnswerDetail: "Çok uzun ve farklı konulardan bahseden dokümanlar, kelime yoğunlukları nedeniyle klasik bilgi erişim modellerinde alakasız sorgularda bile getirilebilir veya tam tersine, aranan spesifik konu uzun metnin içinde boğulduğu için gözden kaçabilir. Söylem bölütleme (Discourse Segmentation), bu devasa belgeleri konu sınırlarına göre anlamlı ve bütünsel alt bölümlere ayırır. Sistem de belgenin tamamı yerine sadece ilgili alt bölütleri tarayıp indeksleyerek, çok daha isabetli, odaklanmış ve gürültüsüz bilgi erişim sonuçları sağlar."
  },
  {
    id: "ch9_sa_6",
    index: 6,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 9,
    questionText: "Çıkarıcı ve soyutlayıcı özetleme yaklaşımlarını karşılaştırınız.",
    correctAnswer: "Çıkarıcı (Extractive) özetleme, kaynak metinden en yüksek önem derecesine sahip anahtar cümleleri doğrudan kesip yapıştırarak bir özet derler. Uygulanması hızlı, gramer açısından kurallı ve hatasızdır; fakat cümleler arası akıcılık zayıf kalabilir. Soyutlayıcı (Abstractive) özetleme ise, metnin anlamsal yapısını kavradıktan sonra, sıfırdan yeni kelimeler ve akıcı cümleler üreterek bir özet yazar. İnsani özet yazımına daha yakındır, fakat yanlış bilgi veya halüsinasyon üretme riski yüksektir.",
    expectedAnswerDetail: "Çıkarıcı (Extractive) özetleme, kaynak metinden en yüksek önem derecesine sahip anahtar cümleleri doğrudan kesip yapıştırarak bir özet derler. Uygulanması hızlı, gramer açısından kurallı ve hatasızdır; fakat cümleler arası akıcılık zayıf kalabilir. Soyutlayıcı (Abstractive) özetleme ise, metnin anlamsal yapısını kavradıktan sonra, sıfırdan yeni kelimeler ve akıcı cümleler üreterek bir özet yazar. İnsani özet yazımına daha yakındır, fakat yanlış bilgi veya halüsinasyon üretme riski yüksektir."
  },
  {
    id: "ch9_sa_7",
    index: 7,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 9,
    questionText: "Sorgu odaklı özetleme ile genel özetleme arasındaki farkı açıklayınız.",
    correctAnswer: "Genel özetleme (Generic Summarization), kaynak belgenin yazarının gözünden, metnin tamamındaki en önemli ve merkezi olayları kapsayan dengeli ve bağımsız bir özet çıkarır. Sorgu odaklı özetleme (Query-Focused Summarization) ise, metinden sadece kullanıcının girdiği spesifik bir soru veya sorguyla doğrudan ilişkili olan bilgileri, olayları süzüp bunları özet haline getirir. Örneğin, bir şirketin yıllık raporundan 'sadece yeşil enerji yatırımları' ile ilgili kısımları çekerek özet oluşturmak buna örnektir.",
    expectedAnswerDetail: "Genel özetleme (Generic Summarization), kaynak belgenin yazarının gözünden, metnin tamamındaki en önemli ve merkezi olayları kapsayan dengeli ve bağımsız bir özet çıkarır. Sorgu odaklı özetleme (Query-Focused Summarization) ise, metinden sadece kullanıcının girdiği spesifik bir soru veya sorguyla doğrudan ilişkili olan bilgileri, olayları süzüp bunları özet haline getirir. Örneğin, bir şirketin yıllık raporundan 'sadece yeşil enerji yatırımları' ile ilgili kısımları çekerek özet oluşturmak buna örnektir."
  },
  {
    id: "ch9_sa_8",
    index: 8,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 9,
    questionText: "Tek belge ve çoklu belge özetlemede karşılaşılan temel zorlukları tartışınız.",
    correctAnswer: "Tek belge özetlemede temel zorluk, metindeki hiyerarşiyi kurmak ve yan fikirlerden ana fikirleri süzebilmektir. Çoklu belge özetlemede ise (örneğin aynı haberle ilgili 10 farklı ajans yazısı) zorluk katlanır. Farklı belgelerde geçen aynı veya yakın bilgilerin tespit edilip özetten silinmesi (redundancy elimination), kronolojik veya mantıksal bir cümle akış sırasının (ordering) sıfırdan kurulması ve kaynak belgeler arasındaki çelişkili veya uyuşmaz iddiaların anlamsal olarak nasıl dengeleneceği gibi karmaşık problemler en temel zorluklardır.",
    expectedAnswerDetail: "Tek belge özetlemede temel zorluk, metindeki hiyerarşiyi kurmak ve yan fikirlerden ana fikirleri süzebilmektir. Çoklu belge özetlemede ise (örneğin aynı haberle ilgili 10 farklı ajans yazısı) zorluk katlanır. Farklı belgelerde geçen aynı veya yakın bilgilerin tespit edilip özetten silinmesi (redundancy elimination), kronolojik veya mantıksal bir cümle akış sırasının (ordering) sıfırdan kurulması ve kaynak belgeler arasındaki çelişkili veya uyuşmaz iddiaların anlamsal olarak nasıl dengeleneceği gibi karmaşık problemler en temel zorluklardır."
  },
  {
    id: "ch9_sa_9",
    index: 9,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 9,
    questionText: "Soru yanıtlama sistemleri bilgi erişim sistemlerinden hangi yönleriyle ayrılır?",
    correctAnswer: "Bilgi erişim (IR) sistemleri, kullanıcının sorgusu karşılığında o sorguyla ilgili olabilecek yüzlerce, binlerce dokümanın hiyerarşik listesini (linklerini veya metinlerini) kullanıcıya sunar ve dokümandan cevabı ayıklama işini kullanıcıya bırakır. Soru yanıtlama (QA) sistemleri ise, kullanıcının sorduğu tam soru cümlelerini anlamsal olarak analiz eder ve ilgili belgeler içinden sadece o soruyu doğrudan yanıtlayan en kısa, net ve kesin cevabı (örn: bir isim, bir tarih veya kısa bir ifadeyi) süzerek doğrudan kullanıcıya sunar.",
    expectedAnswerDetail: "Bilgi erişim (IR) sistemleri, kullanıcının sorgusu karşılığında o sorguyla ilgili olabilecek yüzlerce, binlerce dokümanın hiyerarşik listesini (linklerini veya metinlerini) kullanıcıya sunar ve dokümandan cevabı ayıklama işini kullanıcıya bırakır. Soru yanıtlama (QA) sistemleri ise, kullanıcının sorduğu tam soru cümlelerini anlamsal olarak analiz eder ve ilgili belgeler içinden sadece o soruyu doğrudan yanıtlayan en kısa, net ve kesin cevabı (örn: bir isim, bir tarih veya kısa bir ifadeyi) süzerek doğrudan kullanıcıya sunar."
  },
  {
    id: "ch9_sa_10",
    index: 10,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 9,
    questionText: "Kesinlik, geri çağırım ve F-ölçütü uygulama değerlendirmesinde nasıl kullanılır?",
    correctAnswer: "Bilgi erişimi veya sınıflandırma uygulamalarının başarısı bu üç metrikle nesnel olarak ölçülür. Precision (Kesinlik), sistemin doğru/ilgili diye sunduğu sonuçların yüzde kaçının gerçekten doğru olduğunu gösterir; gürültü miktarını ölçer. Recall (Geri çağırma), sistemin hedef veri havuzunda bulunan tüm doğruların yüzde kaçını gözden kaçırmadan yakalayabildiğini gösterir; kapsamı ölçer. Bu ikisi arasındaki ters orantılı ödünleşimi tek bir skorla dengelemek için ikisinin harmonik ortalaması olan F-ölçütü (F1-Skor) kullanılır.",
    expectedAnswerDetail: "Bilgi erişimi veya sınıflandırma uygulamalarının başarısı bu üç metrikle nesnel olarak ölçülür. Precision (Kesinlik), sistemin doğru/ilgili diye sunduğu sonuçların yüzde kaçının gerçekten doğru olduğunu gösterir; gürültü miktarını ölçer. Recall (Geri çağırma), sistemin hedef veri havuzunda bulunan tüm doğruların yüzde kaçını gözden kaçırmadan yakalayabildiğini gösterir; kapsamı ölçer. Bu ikisi arasındaki ters orantılı ödünleşimi tek bir skorla dengelemek için ikisinin harmonik ortalaması olan F-ölçütü (F1-Skor) kullanılır."
  }
];
