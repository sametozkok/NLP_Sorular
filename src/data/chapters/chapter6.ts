import { Question, QuestionType } from "../../types";

export const chapter6Questions: Question[] = [
  // TRUE_FALSE (1 to 10)
  {
    id: "ch6_tf_1",
    index: 1,
    type: QuestionType.TRUE_FALSE,
    chapterId: 6,
    questionText: "Kelime anlamı belirsizliğini giderme (WSD), bir kelimenin içinde geçtiği bağlama göre hangi anlamda kullanıldığını otomatik olarak belirleme işlemidir.",
    correctAnswer: "D",
    expectedAnswerDetail: "WSD (Word Sense Disambiguation), eş sesli veya çok anlamlı kelimelerin bağlama uygun doğru anlamını seçme sürecidir."
  },
  {
    id: "ch6_tf_2",
    index: 2,
    type: QuestionType.TRUE_FALSE,
    chapterId: 6,
    questionText: "WordNet, kelimeler arasındaki anlamsal ilişkileri sadece kelime benzerlik oranlarına göre rastgele hizalayan düz metin sözlüğüdür.",
    correctAnswer: "Y",
    expectedAnswerDetail: "WordNet, kelimeleri 'synset' adı verilen eşanlamlı kümeler halinde düzenleyen ve aralarındaki hiyerarşik ilişkileri gösteren anlamsal bir ağdır."
  },
  {
    id: "ch6_tf_3",
    index: 3,
    type: QuestionType.TRUE_FALSE,
    chapterId: 6,
    questionText: "Lesk algoritması, çok anlamlı bir kelimenin bağlamındaki kelimelerin sözlük tanımları ile hedef kelimenin olası anlamlarının sözlük tanımları arasındaki kelime örtüşme miktarını esas alır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Lesk algoritması, bağlamsal kelimelerin ve aday anlam sözlük tanımlarının örtüşmesini (overlap) ölçen klasik bir WSD yöntemidir."
  },
  {
    id: "ch6_tf_4",
    index: 4,
    type: QuestionType.TRUE_FALSE,
    chapterId: 6,
    questionText: "Sözcüksel anlambilim, kelimelerin tek tek taşıdıkları anlam özellikleri ve aralarındaki anlamsal ilişkiler (eş anlamlılık, karşıt anlamlılık, üst anlamlılık) ile ilgilenir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Sözcüksel anlambilim (Lexical Semantics), kelimeleri bireysel anlam birimi olarak ve diğer kelimelerle olan ilişkileriyle birlikte inceler."
  },
  {
    id: "ch6_tf_5",
    index: 5,
    type: QuestionType.TRUE_FALSE,
    chapterId: 6,
    questionText: "Bileşimsel anlambilim, bir cümlenin veya ifadenin anlamının, onu oluşturan parçaların anlamlarından ve bu parçaların birleşme kurallarından bağımsız olarak oluştuğunu savunur.",
    correctAnswer: "Y",
    expectedAnswerDetail: "Bileşimsel anlambilim (Compositional Semantics), cümlenin anlamının parçaların anlamlarından ve sözdizimsel birleşme kurallarından türediğini savunur; bağımsız değildir."
  },
  {
    id: "ch6_tf_6",
    index: 6,
    type: QuestionType.TRUE_FALSE,
    chapterId: 6,
    questionText: "Dağıtımsal benzerlik yaklaşımı, benzer bağlamlarda ve çevrelerde sıklıkla birlikte görülen kelimelerin anlamsal olarak da birbirine yakın olacağı varsayımına dayanır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Dağıtımsal benzerlik (Distributional Similarity), 'benzer kelimeler benzer bağlamlarda görünür' (Firth hipotezi) fikrine yaslanır."
  },
  {
    id: "ch6_tf_7",
    index: 7,
    type: QuestionType.TRUE_FALSE,
    chapterId: 6,
    questionText: "Eşanlamlılık (Synonymy), farklı yazılışlara sahip olan ancak aynı veya benzer anlamları ifade eden kelimeler arasındaki ilişkidir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Eşanlamlılık, farklı ses/biçimdeki kelimelerin aynı anlamsal kavramı temsil etmesidir."
  },
  {
    id: "ch6_tf_8",
    index: 8,
    type: QuestionType.TRUE_FALSE,
    chapterId: 6,
    questionText: "PPMI (Pozitif Noktasal Karşılıklı Bilgi), iki kelimenin birlikte görülme sıklığının tesadüfi olup olmadığını ölçerken negatif değerlerin sıfıra eşitlenmesini sağlar.",
    correctAnswer: "D",
    expectedAnswerDetail: "PPMI, negatif PMI değerlerini bilgi taşımadığı varsayımı ve istikrarsızlık nedeniyle sıfıra set ederek sadece pozitif ilişkileri korur."
  },
  {
    id: "ch6_tf_9",
    index: 9,
    type: QuestionType.TRUE_FALSE,
    chapterId: 6,
    questionText: "Yol tabanlı benzerlik (Path-Based Similarity) yöntemlerinde, iki kavram arasındaki en kısa yol uzunluğu arttıkça kavramsal benzerlik derecesi de artar.",
    correctAnswer: "Y", // "yol uzunluğu arttıkça kavramsal benzerlik derecesi de artar" -> YANLIŞ. Yol uzadıkça benzerlik azalır! O yüzden correctAnswer "Y" (yalan).
    expectedAnswerDetail: "İki kavram arasındaki yol uzadıkça (hiyerarşide daha uzak olduklarında) benzerlik derecesi azalır; ters orantılıdır."
  },
  {
    id: "ch6_tf_10",
    index: 10,
    type: QuestionType.TRUE_FALSE,
    chapterId: 6,
    questionText: "Dekang Lin benzerlik yöntemi, Resnik yönteminden farklı olarak yalnızca ortak üst kavramın bilgi içeriğini değil, kıyaslanan iki kavramın kendi bilgi içeriklerini de hesaba katar.",
    correctAnswer: "D",
    expectedAnswerDetail: "Lin yöntemi, ortak üst kavramın bilgi içeriğini kıyaslanan iki kavramın kendi bilgi içerikleri toplamına oranlayarak normalize bir benzerlik değeri elde eder."
  },

  // FILL_BLANK (1 to 10)
  {
    id: "ch6_fill_1",
    index: 1,
    type: QuestionType.FILL_BLANK,
    chapterId: 6,
    questionText: "Bir kelimenin sözlükteki belirli ve tanımlı her bir anlam birimi veya kavramsal karşılığına __________ adı verilir.",
    correctAnswer: "Kelime anlamı",
    expectedAnswerDetail: "Kelime anlamı (Word Sense), çok anlamlı kelimelerin sözlükte sahip olduğu tanımlı her bir anlam varyasyonudur."
  },
  {
    id: "ch6_fill_2",
    index: 2,
    type: QuestionType.FILL_BLANK,
    chapterId: 6,
    questionText: "Aynı anlamı paylaşan kelimelerin WordNet içinde bir araya getirilmesiyle oluşan eşanlamlı kelimeler kümesine __________ adı verilir.",
    correctAnswer: "Synset",
    expectedAnswerDetail: "Synset (Eşanlamlılar Kümesi), WordNet hiyerarşisinin temel anlamsal düğüm veya yapı taşıdır."
  },
  {
    id: "ch6_fill_3",
    index: 3,
    type: QuestionType.FILL_BLANK,
    chapterId: 6,
    questionText: "WordNet hiyerarşisinde iki kavram arasındaki hiyerarşik bağların (kenarların) sayısına dayanan benzerlik ölçümüne __________ denir.",
    correctAnswer: "Yol tabanlı benzerlik",
    expectedAnswerDetail: "Yol tabanlı benzerlik (Path-Based Similarity), kavram çiftleri arasındaki yol uzunluğunun tersini kullanarak benzerlik hesaplar."
  },
  {
    id: "ch6_fill_4",
    index: 4,
    type: QuestionType.FILL_BLANK,
    chapterId: 6,
    questionText: "Bir kelimenin veya kavramın bir derlemde görülme sıklığının negatif logaritmasıyla temsil edilen anlamsal ayırt edicilik değerine __________ adı verilir.",
    correctAnswer: "Bilgi içeriği",
    expectedAnswerDetail: "Bilgi içeriği (Information Content - IC), bir kavramın hiyerarşide taşıdığı anlamsal özgüllüğü veya ayırt ediciliği gösterir."
  },
  {
    id: "ch6_fill_5",
    index: 5,
    type: QuestionType.FILL_BLANK,
    chapterId: 6,
    questionText: "İki kavramın benzerliğini, onların WordNet hiyerarşisindeki en yakın ortak üst kavramının (LCS) bilgi içeriğine eşitleyen yöntem __________ olarak bilinir.",
    correctAnswer: "Resnik yöntemi",
    expectedAnswerDetail: "Resnik yöntemi, iki kavramın benzerliğini sadece en yakın ortak üst kavramın bilgi içeriğiyle (IC) ölçer."
  },
  {
    id: "ch6_fill_6",
    index: 6,
    type: QuestionType.FILL_BLANK,
    chapterId: 6,
    questionText: "Çok anlamlı bir kelimenin doğru anlamını bulmak için onun sözlük tanımlarındaki kelimelerin bağlam kelimeleriyle ne ölçüde örtüştüğünü ölçen kural tabanlı yapı __________ olarak bilinir.",
    correctAnswer: "Lesk algoritması",
    expectedAnswerDetail: "Lesk algoritması, WSD için sözlük tanımlarındaki benzer kelime örtüşmelerini (overlap) temel alan klasik yaklaşımdır."
  },
  {
    id: "ch6_fill_7",
    index: 7,
    type: QuestionType.FILL_BLANK,
    chapterId: 6,
    questionText: "Farklı dillendirmelerin veya kelime biçimlerinin, birlikte görüldükleri çevresel dağılımlarına göre anlamsal olarak modellenmesi sürecine __________ adı verilir.",
    correctAnswer: "Dağıtımsal benzerlik",
    expectedAnswerDetail: "Dağıtımsal benzerlik (Distributional Similarity), kelimeleri bağlamsal dağılımlarına dayalı istatistiklerle modeller."
  },
  {
    id: "ch6_fill_8",
    index: 8,
    type: QuestionType.FILL_BLANK,
    chapterId: 6,
    questionText: "İki kelimenin her birinin bağımsız görülme olasılıklarına kıyasla, birlikte görülme olasılıklarının ne ölçüde yüksek olduğunu hesaplayan bilgi teorisi ölçümüne __________ adı verilir.",
    correctAnswer: "PMI",
    expectedAnswerDetail: "PMI (Noktasal Karşılıklı Bilgi; Pointwise Mutual Information), kelimeler arası anlamsal ilişki ve kolokasyon gücünü istatistiksel açıdan ölçer."
  },
  {
    id: "ch6_fill_9",
    index: 9,
    type: QuestionType.FILL_BLANK,
    chapterId: 6,
    questionText: "Kelime tanımlarını çözerken sözlükteki doğrudan tanımlar yerine o kavramın ilişkili olduğu diğer kavramların da tanımlarını dahil eden Lesk varyasyonuna __________ denir.",
    correctAnswer: "Genişletilmiş Lesk algoritması",
    expectedAnswerDetail: "Genişletilmiş (Extended) Lesk algoritması, WordNet ilişkilerini (hiponimi, hipernimi vs.) kullanarak tanımların kapsamını genişletir."
  },
  {
    id: "ch6_fill_10",
    index: 10,
    type: QuestionType.FILL_BLANK,
    chapterId: 6,
    questionText: "Bir kelimenin anlamını çok boyutlu bir uzayda sayısal ve yoğun bir vektör olarak temsil eden modern gösterime __________ adı verilir.",
    correctAnswer: "Kelime vektörü",
    expectedAnswerDetail: "Kelime vektörleri (Word Vectors / Embeddings), kelimenin taşıdığı anlamsal özellikleri düşük boyutlu, yoğun dağıtık uzayda modeller."
  },

  // MULTIPLE_CHOICE (1 to 10)
  {
    id: "ch6_mc_1",
    index: 1,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 6,
    questionText: "İki kelimenin anlam bakımından ne ölçüde yakın olduğunu ölçmeye yönelik kavramdır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Kelime benzerliği (Word Similarity)",
      "B) Kelime uzunluğu (Word Length)",
      "C) Heceleme benzerliği (Syllable Similarity)",
      "D) Gramer uyumu (Grammar Agreement)",
      "E) Sesbilimsel frekans (Phonetic Frequency)"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Kelime benzerliği (Word Similarity), iki sözcüğün anlamsal yakınlığını veya eşanlam gücünü ölçmeye yönelik metriklerin adıdır."
  },
  {
    id: "ch6_mc_2",
    index: 2,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 6,
    questionText: "Ontoloji veya sözlük ağındaki iki kavram arasındaki yol uzunluğuna göre benzerlik hesaplar. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Kelime sıklığı analizi (Word Frequency Analysis)",
      "B) Yol tabanlı benzerlik (Path-Based Similarity)",
      "C) Karar ağacı yöntemi (Decision Tree Method)",
      "D) Rastgele bağlam seçimi (Random Context Selection)",
      "E) Biçimbilimsel kök çözümleme (Morphological Root Parsing)"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Yol tabanlı benzerlik, WordNet gibi hiyerarşik taksonomilerde iki düğüm arasındaki en kısa kenar sayısını esas alır."
  },
  {
    id: "ch6_mc_3",
    index: 3,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 6,
    questionText: "Bir kavramın derlem veya hiyerarşi içinde ne kadar ayırt edici bilgi taşıdığını gösterir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Kelime hece sayısı (Word Syllable Count)",
      "B) Yazım denetimi indeksi (Spelling Check Index)",
      "C) Bilgi içeriği (Information Content)",
      "D) Olasılıksal cümle türetimi (Probabilistic Sentence Derivation)",
      "E) Yapısal belirsizlik oranı (Structural Ambiguity Ratio)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Bilgi içeriği (Information Content), bir kavramın taşıdığı bilgi veya ayırt ediciliği hiyerarşideki olasılığının negatif logaritmasıyla nicelleştirir."
  },
  {
    id: "ch6_mc_4",
    index: 4,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 6,
    questionText: "Kavram benzerliğini ortak üst kavramın bilgi içeriği üzerinden hesaplayan yöntemdir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Chomsky dilbilgisi (Chomsky Grammar)",
      "B) Viterbi algoritması (Viterbi Algorithm)",
      "C) Naive Bayes modeli (Naive Bayes Model)",
      "D) Resnik yöntemi (Resnik Method)",
      "E) K-Means kümeleme (K-Means Clustering)"
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Resnik yöntemi, iki kavramın benzerlik değerini doğrudan doğruya en yakın ortak üst kavramın bilgi içeriğine (IC) eşitleyerek bulur."
  },
  {
    id: "ch6_mc_5",
    index: 5,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 6,
    questionText: "Bilgi içeriği ve kavram ilişkilerini birlikte kullanarak anlamsal benzerliği ölçen yöntemdir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Basit unigram eşleme (Simple Unigram Matching)",
      "B) Shannon entropi katsayısı (Shannon Entropy Coefficient)",
      "C) Dekang Lin yöntemi (Dekang Lin Method)",
      "D) Birinci derece mantık kuralı (First-Order Logic Rule)",
      "E) Edat öbeği ekleme kuralı (Prepositional Attachment Rule)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Dekang Lin yöntemi, kavramların kendi bilgi içerikleri ile ortak üst kavramın bilgi içeriği arasındaki matematiksel uyumu esas alan normalize bir benzerlik yöntemidir."
  },
  {
    id: "ch6_mc_6",
    index: 6,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 6,
    questionText: "Sözlük tanımlarının örtüşmesine bakarak doğru kelime anlamını seçmeye çalışan bilgi tabanlı yöntemdir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Lesk algoritması (Lesk Algorithm)",
      "B) HMM etiketleme (HMM Tagging)",
      "C) Geri besleme mekanizması (Feedback Mechanism)",
      "D) Vektör çarpım kuralı (Vector Product Rule)",
      "E) Karar listesi modeli (Decision List Model)"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Lesk algoritması, sözcük anlamı belirsizliğini gidermek için sözlük tanımlarındaki benzer kelime örtüşmelerini sayan klasik yöntemdir."
  },
  {
    id: "ch6_mc_7",
    index: 7,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 6,
    questionText: "Sözlük tanımlarının yanı sıra ilişkili kavramların tanımlarını da kullanarak anlam seçimini güçlendirir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Basit kelime sıklığı sayacı (Simple Word Frequency Counter)",
      "B) Genişletilmiş Lesk algoritması (Extended Lesk Algorithm)",
      "C) İki yönlü tekrarlı ağ (Bidirectional Recurrent Network)",
      "D) Ayrıştırma ağacı arama algoritması (Parsing Tree Search Algorithm)",
      "E) Karar listesi tabanlı sınıflandırıcı (Decision List Classifier)"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Genişletilmiş (Extended) Lesk algoritması, WordNet anlamsal ağındaki komşu düğümlerin (alt, üst kavramlar vs.) tanımlarını da örtüşme hesabına dahil eder."
  },
  {
    id: "ch6_mc_8",
    index: 8,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 6,
    questionText: "Kelimelerin benzer bağlamlarda kullanılmasının anlam benzerliğine işaret ettiği varsayımına dayanır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Sesbilimsel yakınlık teorisi (Phonetic Closeness Theory)",
      "B) Biçimbilimsel ekleme kısıtı (Morphological Attachment Restriction)",
      "C) Dağıtımsal benzerlik (Distributed Similarity)",
      "D) Sözlükçe haritalama yöntemi (Lexicon Mapping Method)",
      "E) Olasılıksal dil kuralı (Probabilistic Language Rule)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Dağıtımsal benzerlik veya dağıtımsal hipotez, benzer bağlamsal profil sergileyen kelimelerin anlamsal olarak yakın olduğuna odaklanır."
  },
  {
    id: "ch6_mc_9",
    index: 9,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 6,
    questionText: "Kelime anlamını birlikte görüldüğü bağlamlar üzerinden temsil eden model ailesidir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Chomsky hiyerarşi modeli (Chomsky Hierarchy Model)",
      "B) Bilgisel etiketleme şeması (Informational Tagging Scheme)",
      "C) Mantıksal çıkarım formülü (Logical Inference Formula)",
      "D) Dağıtımsal anlam modeli (Distributional Model of Meaning)",
      "E) Sonlu durum makinesi modeli (Finite State Machine Model)"
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Dağıtımsal anlam modelleri (Distributional Models of Meaning), kelimeleri metinlerdeki komşuluk ve birlikte görülme istatistikleri aracılığıyla vektörleştirerek anlamlandırır."
  },
  {
    id: "ch6_mc_10",
    index: 10,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 6,
    questionText: "Bir kelimenin anlamını sayısal boyutlarda temsil eden vektör gösterimidir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Sözcük türü etiketi (POS Tag)",
      "B) Dil modeli katsayısı (Language Model Coefficient)",
      "C) Kelime vektörü (Word Vector)",
      "D) Ayrıştırma ağacı dalları (Parsing Tree Branches)",
      "E) Mantıksal niceleyici sembolü (Logical Quantifier Symbol)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Kelime vektörü (Word Embedding / Vector), bir kelimeyi anlamsal nitelikleri ve komşuluk durumlarıyla birlikte temsil eden sayısal yoğun bir vektördür."
  },

  // SHORT_ANSWER (1 to 10)
  {
    id: "ch6_sa_1",
    index: 1,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 6,
    questionText: "Anlamsal analiz neden yalnızca kelime sıklığına indirgenemez?",
    correctAnswer: "Anlamsal analiz, kelimelerin sözlük tanımlarının ötesinde, dildeki bağlamı, kavramlar arasındaki hiyerarşik veya ilişkisel yapıları ve cümlenin bütünleşik anlamını yakalamaya odaklanır. Salt kelime sıklığı (frekans), kelimenin hangi anlamıyla kullanıldığını (örn: 'yüz' kelimesinin sayı mı, çehre mi, eylem mi olduğu) gösteremez. Bu durum anlamsal analizin kelimeler arası ilişkileri, anlamsal rolleri ve bağlamsal ipuçlarını değerlendirmesini zorunlu kılar.",
    expectedAnswerDetail: "Anlamsal analiz, kelimelerin sözlük tanımlarının ötesinde, dildeki bağlamı, kavramlar arasındaki hiyerarşik veya ilişkisel yapıları ve cümlenin bütünleşik anlamını yakalamaya odaklanır. Salt kelime sıklığı (frekans), kelimenin hangi anlamıyla kullanıldığını (örn: 'yüz' kelimesinin sayı mı, çehre mi, eylem mi olduğu) gösteremez. Bu durum anlamsal analizin kelimeler arası ilişkileri, anlamsal rolleri ve bağlamsal ipuçlarını değerlendirmesini zorunlu kılar."
  },
  {
    id: "ch6_sa_2",
    index: 2,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 6,
    questionText: "Kelime anlamı belirsizliğini giderme neden doğal dil işleme uygulamaları için önemlidir?",
    correctAnswer: "Çok anlamlı veya eş sesli kelimeler, dilde belirsizlik (ambiguity) yaratarak makine çevirisi, soru yanıtlama veya bilgi erişimi gibi sistemlerin hatalı çalışmasına yol açar. Örneğin, İngilizcedeki 'bank' kelimesinin nehir kenarı mı yoksa finans kuruluşu mu olduğunu ayırt edemeyen bir çeviri motoru, cümleyi yanlış çevirecektir. Kelime anlamı belirsizliğini giderme (WSD), kelimenin asıl ve bağlama uygun amacını bularak sonraki anlamsal aşamaların ve uygulamaların başarısını doğrudan belirler.",
    expectedAnswerDetail: "Çok anlamlı veya eş sesli kelimeler, dilde belirsizlik (ambiguity) yaratarak makine çevirisi, soru yanıtlama veya bilgi erişimi gibi sistemlerin hatalı çalışmasına yol açar. Örneğin, İngilizcedeki 'bank' kelimesinin nehir kenarı mı yoksa finans kuruluşu mu olduğunu ayırt edemeyen bir çeviri motoru, cümleyi yanlış çevirecektir. Kelime anlamı belirsizliğini giderme (WSD), kelimenin asıl ve bağlama uygun amacını bularak sonraki anlamsal aşamaların ve uygulamaların başarısını doğrudan belirler."
  },
  {
    id: "ch6_sa_3",
    index: 3,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 6,
    questionText: "WordNet ve synset yapısı anlamsal analizde nasıl kullanılır?",
    correctAnswer: "WordNet, kelimeleri eşanlamlılar kümeleri ('synset') içinde toplayarak düzenler ve bu kümeler arasındaki hiyerarşik (üst anlam, alt anlam) ve parça-bütün ilişkilerini gösterir. Anlamsal analizde WordNet, kavramlar arasındaki mesafeleri yol tabanlı veya bilgi içeriği tabanlı yöntemlerle ölçmeye yarar. Böylece iki kelimenin veya cümlenin anlamsal olarak ne kadar yakın olduğu, ortak üst kavram hiyerarşileri üzerinden biçimsel olarak hesaplanabilir.",
    expectedAnswerDetail: "WordNet, kelimeleri eşanlamlılar kümeleri ('synset') içinde toplayarak düzenler ve bu kümeler arasındaki hiyerarşik (üst anlam, alt anlam) ve parça-bütün ilişkilerini gösterir. Anlamsal analizde WordNet, kavramlar arasındaki mesafeleri yol tabanlı veya bilgi içeriği tabanlı yöntemlerle ölçmeye yarar. Böylece iki kelimenin veya cümlenin anlamsal olarak ne kadar yakın olduğu, ortak üst kavram hiyerarşileri üzerinden biçimsel olarak hesaplanabilir."
  },
  {
    id: "ch6_sa_4",
    index: 4,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 6,
    questionText: "Sözcüksel ve bileşimsel anlamsal analiz arasındaki farkı açıklayınız.",
    correctAnswer: "Sözcüksel anlamsal analiz, kelimelerin bireysel olarak taşıdıkları anlamsal boyutları, sözcüklere ait birden fazla anlamı ve kelimeler arası ilişkileri (eşanlamlılık, zıtlık vs.) ele alır. Bileşimsel anlamsal analiz ise, kelimelerin cümle içindeki birleşme kurallarını (sözdizimini) temel alarak, cümlenin toplam anlamının bu parçaların anlamlarının birleşimiyle nasıl oluştuğunu modeller. Yani biri kelime düzeyiyken, diğeri cümle ve üstü yapılardaki anlam birleşimidir.",
    expectedAnswerDetail: "Sözcüksel anlamsal analiz, kelimelerin bireysel olarak taşıdıkları anlamsal boyutları, sözcüklere ait birden fazla anlamı ve kelimeler arası ilişkileri (eşanlamlılık, zıtlık vs.) ele alır. Bileşimsel anlamsal analiz ise, kelimelerin cümle içindeki birleşme kurallarını (sözdizimini) temel alarak, cümlenin toplam anlamının bu parçaların anlamlarının birleşimiyle nasıl oluştuğunu modeller. Yani biri kelime düzeyiyken, diğeri cümle ve üstü yapılardaki anlam birleşimidir."
  },
  {
    id: "ch6_sa_5",
    index: 5,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 6,
    questionText: "Dağıtımsal benzerlik yaklaşımı hangi varsayıma dayanır?",
    correctAnswer: "Dağıtımsal benzerlik yaklaşımı, J.R. Firth tarafından popülerleştirilen 'Bir kelimeyi, arkadaşlık ettiği diğer kelimelerden tanırsınız' varsayımına (dağıtımsal hipotez) dayanır. Bu teoriye göre, benzer anlamsal nitelikleri taşıyan kelimeler, metinlerde de benzer sözcük çevrelerinde ve bağlamlarda görünme eğilimindedir. Dolayısıyla, kelimelerin birlikte görüldükleri diğer kelimelerin istatistikleri ve komşuluk durumları kıyaslanarak anlamsal yakınlıkları tahmin edilebilir.",
    expectedAnswerDetail: "Dağıtımsal benzerlik yaklaşımı, J.R. Firth tarafından popülerleştirilen 'Bir kelimeyi, arkadaşlık ettiği diğer kelimelerden tanırsınız' varsayımına (dağıtımsal hipotez) dayanır. Bu teoriye göre, benzer anlamsal nitelikleri taşıyan kelimeler, metinlerde de benzer sözcük çevrelerinde ve bağlamlarda görünme eğilimindedir. Dolayısıyla, kelimelerin birlikte görüldükleri diğer kelimelerin istatistikleri ve komşuluk durumları kıyaslanarak anlamsal yakınlıkları tahmin edilebilir."
  },
  {
    id: "ch6_sa_6",
    index: 6,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 6,
    questionText: "PMI and PPMI olcumleri kelime iliskilerini degerlendirmede nasil kullanilir?",
    correctAnswer: "PMI (Noktasal Karşılıklı Bilgi), iki kelimenin bir metinde birlikte görülme sıklığının, kelimelerin kendi bağımsız görülme olasılıklarına kıyasla tesadüfi olup olmadığını ölçer. Eğer kelimeler tesadüften daha sık birlikte görünüyorlarsa aralarındaki kolokasyon veya ilişki gücü yüksek çıkar. Negatif PMI değerlerinin (yani bağımsız olasılıklara göre daha az yan yana gelme durumunun) gürültülü veya istikrarsız olması nedeniyle, bu değerler sıfıra set edilerek PPMI (Pozitif Noktasal Karşılıklı Bilgi) elde edilir ve yalnızca pozitif yöndeki anlamsal eşleşmeler ve ilişki gücü korunmuş olur.",
    expectedAnswerDetail: "PMI (Noktasal Karşılıklı Bilgi), iki kelimenin bir metinde birlikte görülme sıklığının, kelimelerin kendi bağımsız görülme olasılıklarına kıyasla tesadüfi olup olmadığını ölçer. Eğer kelimeler tesadüften daha sık birlikte görünüyorlarsa aralarındaki kolokasyon veya ilişki gücü yüksek çıkar. Negatif PMI değerlerinin (yani bağımsız olasılıklara göre daha az yan yana gelme durumunun) gürültülü veya istikrarsız olması nedeniyle, bu değerler sıfıra set edilerek PPMI (Pozitif Noktasal Karşılıklı Bilgi) elde edilir ve yalnızca pozitif yöndeki anlamsal eşleşmeler ve ilişki gücü korunmuş olur."
  },
  {
    id: "ch6_sa_7",
    index: 7,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 6,
    questionText: "Yol tabanlı benzerlik ile bilgi içeriği tabanlı benzerlik arasındaki farkı açıklayınız.",
    correctAnswer: "Yol tabanlı benzerlik, WordNet gibi hiyerarşik bir yapıda iki kavram düğümü arasındaki en kısa kenar/bağ sayısını esas alır; yani sadece ağın fiziksel yapısına ve derinliğine bağlıdır. Bilgi içeriği (IC) tabanlı benzerlik ise, hiyerarşideki düğümlerin bir derlemdeki olasılıklarını (frekanslarını) hesaba katarak kavramların ne kadar ayırt edici bilgi taşıdığını da ölçer (Resnik veya Lin yöntemleri gibi). Yol tabanlı modeller sadece taksonomi mesafesini dikkate alırken, bilgi içeriği modelleri ampirik derlem istatistikleriyle taksonomiyi zenginleştirir.",
    expectedAnswerDetail: "Yol tabanlı benzerlik, WordNet gibi hiyerarşik bir yapıda iki kavram düğümü arasındaki en kısa kenar/bağ sayısını esas alır; yani sadece ağın fiziksel yapısına ve derinliğine bağlıdır. Bilgi içeriği (IC) tabanlı benzerlik ise, hiyerarşideki düğümlerin bir derlemdeki olasılıklarını (frekanslarını) hesaba katarak kavramların ne kadar ayırt edici bilgi taşıdığını da ölçer (Resnik veya Lin yöntemleri gibi). Yol tabanlı modeller sadece taksonomi mesafesini dikkate alırken, bilgi içeriği modelleri ampirik derlem istatistikleriyle taksonomiyi zenginleştirir."
  },
  {
    id: "ch6_sa_8",
    index: 8,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 6,
    questionText: "MeSH gibi ontolojik kaynakların alan özelinde sağladığı katkıları tartışınız.",
    correctAnswer: "MeSH (Medical Subject Headings) gibi tıp ve biyomedikal alanındaki kontrollü ontolojik kaynaklar, o alanda kullanılan terimlerin kesin sınırlarını, eşanlamlılarını ve hiyerarşik yapılarını standartlaştırır. Klasik WordNet genel dilde başarılıyken, MeSH tıbbi metinlerdeki anlam belirsizliklerini en aza indirir. Bu kaynaklar, tıp alanındaki makalelerin doğru indekslenmesine, klinik soru yanıtlama sistemlerinin geliştirilmesine ve tıp terimleri arasındaki anlamsal benzerliğin hatasız olarak hesaplanabilmesine kritik katkılar sunar.",
    expectedAnswerDetail: "MeSH (Medical Subject Headings) gibi tıp ve biyomedikal alanındaki kontrollü ontolojik kaynaklar, o alanda kullanılan terimlerin kesin sınırlarını, eşanlamlılarını ve hiyerarşik yapılarını standartlaştırır. Klasik WordNet genel dilde başarılıyken, MeSH tıbbi metinlerdeki anlam belirsizliklerini en aza indirir. Bu kaynaklar, tıp alanındaki makalelerin doğru indekslenmesine, klinik soru yanıtlama sistemlerinin geliştirilmesine ve tıp terimleri arasındaki anlamsal benzerliğin hatasız olarak hesaplanabilmesine kritik katkılar sunar."
  },
  {
    id: "ch6_sa_9",
    index: 9,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 6,
    questionText: "Kelime vektörleri anlamsal benzerliği hesaplamada nasıl temsil gücü sağlar?",
    correctAnswer: "Kelime vektörleri (Word Embeddings; Word2Vec, GloVe gibi), kelimeleri yüksek boyutlu ve seyrek (sparse) kelime listeleri yerine, düşük boyutlu ve sürekli (dense) sayısal değerler halinde temsil eder. Bu vektörlerdeki her boyut, kelimenin dolaylı anlamsal özelliklerini ve bağlamsal ilişkilerini kodlar. Benzer anlama gelen kelimeler bu çok boyutlu uzayda birbirine yakın vektör koordinatlarına sahip olur. İki vektör arasındaki Cosine benzerliği gibi matematiksel işlemler uygulanarak, kelimelerin anlamsal benzerliği doğrudan ve hızlı şekilde nicelendirilebilir.",
    expectedAnswerDetail: "Kelime vektörleri (Word Embeddings; Word2Vec, GloVe gibi), kelimeleri yüksek boyutlu ve seyrek (sparse) kelime listeleri yerine, düşük boyutlu ve sürekli (dense) sayısal değerler halinde temsil eder. Bu vektörlerdeki her boyut, kelimenin dolaylı anlamsal özelliklerini ve bağlamsal ilişkilerini kodlar. Benzer anlama gelen kelimeler bu çok boyutlu uzayda birbirine yakın vektör koordinatlarına sahip olur. İki vektör arasındaki Cosine benzerliği gibi matematiksel işlemler uygulanarak, kelimelerin anlamsal benzerliği doğrudan ve hızlı şekilde nicelendirilebilir."
  },
  {
    id: "ch6_sa_10",
    index: 10,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 6,
    questionText: "Anlamsal analiz araçlarının arama motoru ve sohbet robotu sistemlerine katkısını açıklayınız.",
    correctAnswer: "Arama motorlarında anlamsal analiz, kullanıcının sorgusundaki niyetini ve kavramları analiz ederek sadece anahtar kelime eşlemesiyle sınırlı kalmayan, 'kavramsal olarak ilgili' en doğru sonuçları sıralamaya yarar. Sohbet robotu (chatbot) sistemlerinde ise kullanıcının doğal dildeki ifadesinin asıl amacını (intent), anlamsal rollerini (slot) ve bağlamsal göndermelerini doğru deşifre ederek sisteme bağlı bilgi tabanından tutarlı, anlamlı ve diyalog bütünlüğüne uygun yanıtlar üretilmesini sağlar.",
    expectedAnswerDetail: "Arama motorlarında anlamsal analiz, kullanıcının sorgusundaki niyetini ve kavramları analiz ederek sadece anahtar kelime eşlemesiyle sınırlı kalmayan, 'kavramsal olarak ilgili' en doğru sonuçları sıralamaya yarar. Sohbet robotu (chatbot) sistemlerinde ise kullanıcının doğal dildeki ifadesinin asıl amacını (intent), anlamsal rollerini (slot) ve bağlamsal göndermelerini doğru deşifre ederek sisteme bağlı bilgi tabanından tutarlı, anlamlı ve diyalog bütünlüğüne uygun yanıtlar üretilmesini sağlar."
  }
];
