import { Question, QuestionType } from "../../types";

export const chapter7Questions: Question[] = [
  // TRUE_FALSE (1 to 10)
  {
    id: "ch7_tf_1",
    index: 1,
    type: QuestionType.TRUE_FALSE,
    chapterId: 7,
    questionText: "Söylem (Discourse) analizi, tek bir cümle sınırını aşarak, metindeki ardışık cümlelerin birbirleriyle olan yapısal, anlamsal ve bağlamsal ilişkilerini inceler.",
    correctAnswer: "D",
    expectedAnswerDetail: "Söylem analizi, cümleler arası ilişkileri ve metin düzeyindeki tutarlılıkları deşifre eder."
  },
  {
    id: "ch7_tf_2",
    index: 2,
    type: QuestionType.TRUE_FALSE,
    chapterId: 7,
    questionText: "Eşgönderim çözümlemesi (Coreference Resolution), bir metinde aynı gerçek dünya varlığına veya kavramına gönderme yapan tüm dilsel ifadeleri (adıl, isim öbeği) belirleme görevidir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Eşgönderim çözümü, metindeki farklı gönderim öğelerini aynı varlığa eşlemektir."
  },
  {
    id: "ch7_tf_3",
    index: 3,
    type: QuestionType.TRUE_FALSE,
    chapterId: 7,
    questionText: "Anafor (Anaphora), kendisinden önce geçen bir ifadeden (gönderen) yararlanarak anlam kazanan; kendisinden sonraki olgularla hiçbir ilişkisi olmayan dilsel birimdir.",
    correctAnswer: "Y", // "kendisinden sonraki olgularla hiçbir ilişkisi olmayan dilsel birimdir." -> YANLIŞ. Çözümleme yaparken anafor kendisinden önce geçen bir birime gönderme yapan ifadedir (genellikle zamir). O yüzden correctAnswer "Y"
    expectedAnswerDetail: "Anafor kendisinden önceki bir ifadeye (antecedent'e) gönderme yapar ve onunla doğrudan ilişki kurar."
  },
  {
    id: "ch7_tf_4",
    index: 4,
    type: QuestionType.TRUE_FALSE,
    chapterId: 7,
    questionText: "Katafor (Cataphora), bir zamirin veya ifadenin, kendisinden sonra gelen bir kelimeye ya da kavrama gönderme yapması durumudur.",
    correctAnswer: "D",
    expectedAnswerDetail: "Katafor, gönderge yapan ifadenin gerçek varlıktan (gönderilen) önce kullanılması durumudur."
  },
  {
    id: "ch7_tf_5",
    index: 5,
    type: QuestionType.TRUE_FALSE,
    chapterId: 7,
    questionText: "Hobbs algoritması, zamirlerin göndergesini bulmak için tamamen yapay sinir ağları ve derin öğrenme modellerine dayanan, kural tabanlı olmayan bir modeldir.",
    correctAnswer: "Y", // "tamamen yapay sinir ağları ... dayanan, kural tabanlı olmayan bir modeldir." -> YANLIŞ. Hobbs kural tabanlı ağaç arama algoritmasıdır. correctAnswer "Y"
    expectedAnswerDetail: "Hobbs algoritması, sözdizimsel ayrıştırma ağacı üzerinde belirli kurallara göre arama yapan klasik bir kural tabanlı yöntemdir."
  },
  {
    id: "ch7_tf_6",
    index: 6,
    type: QuestionType.TRUE_FALSE,
    chapterId: 7,
    questionText: "Merkezleme teorisi (Centering Theory), söylemdeki yerel odak ve dikkat gelişimlerini izleyerek zamir yorumlama işlemlerini kolaylaştırmayı amaçlayan bir çerçevedir.",
    correctAnswer: "D",
    expectedAnswerDetail: "Merkezleme teorisi, söylemdeki dikkat merkezlerini ve geçiş tiplerini (continuation, retaining, shifting) inceleyerek zamirlerin çözülmesini destekler."
  },
  {
    id: "ch7_tf_7",
    index: 7,
    type: QuestionType.TRUE_FALSE,
    chapterId: 7,
    questionText: "Söylem bölütleme (Discourse Segmentation), bir metni konu bütünlüğüne veya alt başlıklara göre daha küçük ve anlamlı metin parçalarına (bölütlere) ayırmaktır.",
    correctAnswer: "D",
    expectedAnswerDetail: "Söylem bölütleme, uzun dokümanları tematik veya yapısal alt birimlere sınırlandırmaktır."
  },
  {
    id: "ch7_tf_8",
    index: 8,
    type: QuestionType.TRUE_FALSE,
    chapterId: 7,
    questionText: "TextTiling, cümlelerin sözdizimsel hiyerarşisini incelemek yerine ardışık metin blokları arasındaki kelime örtüşme ve benzerlik değerlerini kullanarak konu sınırlarını tespit eder.",
    correctAnswer: "D",
    expectedAnswerDetail: "TextTiling, ardışık sözcük blokları arasındaki Cosine veya sözcük benzerliğini ölçerek tematik sınırları ve vadi (low-similarity) noktalarını belirler."
  },
  {
    id: "ch7_tf_9",
    index: 9,
    type: QuestionType.TRUE_FALSE,
    chapterId: 7,
    questionText: "Makine öğrenmesine dayalı eşgönderim çözme yöntemleri, cümledeki kelime sırasını tamamen silerek sadece sözlük tanımları arasındaki benzerliği esas alan basit kural tabanlı sistemlerdir.",
    correctAnswer: "Y", // "sadece sözlük tanımları arasındaki benzerliği esas alan basit kural tabanlı sistemlerdir" -> YANLIŞ. ML tabanlı yöntemler öznitelikleri (gender, number, distance, syntax vb.) öğrenmek için sınıflandırıcılar kullanır. correctAnswer "Y"
    expectedAnswerDetail: "ML tabanlı sistemler mesafe, cinsiyet, sayı uyumu, sözdizimsel konum gibi çok sayıda özniteliği kullanan istatistiksel ve sınıflandırıcı modellerdir."
  },
  {
    id: "ch7_tf_10",
    index: 10,
    type: QuestionType.TRUE_FALSE,
    chapterId: 7,
    questionText: "Edimbilimsel analiz (Pragmatic Analysis), dil dışındaki bağlam, konuşanın gerçek amacı, dünya bilgisi ve ifadenin dinleyici üzerindeki etkisini inceler.",
    correctAnswer: "D",
    expectedAnswerDetail: "Edimbilim (Pragmatics), dildeki kelime anlamının bağlamsal ve toplumsal kullanım dinamikleri çerçevesinde nasıl şekillendiğini çözümler."
  },

  // FILL_BLANK (1 to 10)
  {
    id: "ch7_fill_1",
    index: 1,
    type: QuestionType.FILL_BLANK,
    chapterId: 7,
    questionText: "Metindeki ardışık cümlelerin dilbilgisel ve biçimsel olarak birbirine bağlanmasını sağlayan yüzey yapısındaki bağdaşıklık öğelerine __________ adı verilir.",
    correctAnswer: "Bağdaşıklık",
    expectedAnswerDetail: "Bağdaşıklık (Cohesion), cümleler arasında pronoun, ellipsis veya bağlaçlar gibi dildeki biçimsel bağlantılardır."
  },
  {
    id: "ch7_fill_2",
    index: 2,
    type: QuestionType.FILL_BLANK,
    chapterId: 7,
    questionText: "Metnin anlam düzeyinde mantıklı, çelişkisiz ve amaca uygun bir bütünlük sergilemesiyle ilgili olan derin anlamsal yapı özelliğine __________ denir.",
    correctAnswer: "Tutarlılık",
    expectedAnswerDetail: "Tutarlılık (Coherence), metnin kavramsal ve anlamsal düzeyde mantıklı bir akış göstermesidir."
  },
  {
    id: "ch7_fill_3",
    index: 3,
    type: QuestionType.FILL_BLANK,
    chapterId: 7,
    questionText: "Cümledeki bir zamirin, cinsiyet, sayı veya şahıs gibi özellikler yönünden kendisine gönderge yapılan varlıkla tam uyumlu olması durumuna __________ adı verilir.",
    correctAnswer: "Uyum",
    expectedAnswerDetail: "Uyum (Agreement), cinsiyet (gender), sayı (number) veya şahıs (person) yönüyle zamir-gönderilen arasındaki eşleşmelerdir."
  },
  {
    id: "ch7_fill_4",
    index: 4,
    type: QuestionType.FILL_BLANK,
    chapterId: 7,
    questionText: "Söylem ve eşgönderim çözümlemesinde, bir ifadenin veya zamirin göndermede bulunabileceği, o bağlamda geçen olası isimlendirilmiş varlıklardan her birine __________ denir.",
    correctAnswer: "Gönderge adayı",
    expectedAnswerDetail: "Gönderge adayları (Referring Candidates / Antecedent Candidates), zamirin işaret edebileceği potansiyel isim öbekleridir."
  },
  {
    id: "ch7_fill_5",
    index: 5,
    type: QuestionType.FILL_BLANK,
    chapterId: 7,
    questionText: "Sözdizimsel bir ayrıştırma ağacı üzerinde, belirli dilbilgisel sol-sağ kurallarını takip ederek zamirin göndergesini arayan klasik kural tabanlı yönteme __________ adı verilir.",
    correctAnswer: "Hobbs algoritması",
    expectedAnswerDetail: "Hobbs algoritması, zamir çözümlemek için ayrıştırma ağacı üzerinde arama yapan ünlü kural tabanlı yöntemdir."
  },
  {
    id: "ch7_fill_6",
    index: 6,
    type: QuestionType.FILL_BLANK,
    chapterId: 7,
    questionText: "Merkezleme kuramında, bir cümlenin söylemin bir sonraki adımındaki dikkati devredeceğini tahmin ettiği en olası odak adayına __________ adı verilir.",
    correctAnswer: "Tercih edilen merkez",
    expectedAnswerDetail: "Tercih edilen merkez (Preferred Center - Cp), hiyerarşide en yüksek önceliğe sahip olan ve bir sonraki cümlenin dikkat merkezi olmaya en yakın adaydır."
  },
  {
    id: "ch7_fill_7",
    index: 7,
    type: QuestionType.FILL_BLANK,
    chapterId: 7,
    questionText: "Uzun dokümanlarda konu değişimlerini yakalamak için ardışık kelime bloklarının vektör benzerliğini ölçüp sınır çizgileri belirleyen yönteme __________ denir.",
    correctAnswer: "TextTiling",
    expectedAnswerDetail: "TextTiling yöntemi, doküman bölütleme için kelime sıklıklarını blok benzerliğiyle ölçen klasik algoritmadır."
  },
  {
    id: "ch7_fill_8",
    index: 8,
    type: QuestionType.FILL_BLANK,
    chapterId: 7,
    questionText: "Bir cümle veya ifadenin, arka plandaki dünya bilgisine dayanan ve konuşanın doğrudan söylemediği ama ima ettiği gizli anlama __________ adı verilir.",
    correctAnswer: "Sezdirim",
    expectedAnswerDetail: "Sezdirim (Implicature), Grice'ın işbirliği ilkeleri altında dilde doğrudan söylenmeyen ama dolaylıca aktarılan edimbilimsel imadır."
  },
  {
    id: "ch7_fill_9",
    index: 9,
    type: QuestionType.FILL_BLANK,
    chapterId: 7,
    questionText: "Metinde, bir zamirin kendisinden önce geçen ve onun niteliklerini tamamlayan gönderge kaynağına __________ adı verilir.",
    correctAnswer: "Öncel",
    expectedAnswerDetail: "Öncel (Antecedent), zamirin gönderimde bulunduğu ve hiyerarşide kendisinden önce yer alan isim veya isim öbeğidir."
  },
  {
    id: "ch7_fill_10",
    index: 10,
    type: QuestionType.FILL_BLANK,
    chapterId: 7,
    questionText: "Bir dilde, 'özür dilemek', 'tebrik etmek', 'söz vermek' gibi eylemleri sadece söyleyerek gerçekleştiren ifadelere edimbilimde __________ adı verilir.",
    correctAnswer: "Sözce eylem",
    expectedAnswerDetail: "Sözce eylem (Speech Act), Austin ve Searle tarafından geliştirilen, sadece dil kullanılarak bir eylemin gerçekleştirilmesini ifade eden kuramdır."
  },

  // MULTIPLE_CHOICE (1 to 10)
  {
    id: "ch7_mc_1",
    index: 1,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 7,
    questionText: "Metnin bir konudan başka bir konuya geçiş yaptığı noktadır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Konu değişimi (Topic Shift)",
      "B) Fiil çekimi (Verb Conjugation)",
      "C) Biçimbilimsel ek (Morphological Affix)",
      "D) Sözlükçe araması (Lexicon Search)",
      "E) Heceleme hatası (Syllabic Error)"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Konu değişimi (Topic Shift veya Topic Boundary), söylemde veya metinde tematik odağın bir alt başlıktan veya konudan diğerine geçtiği sınırdır."
  },
  {
    id: "ch7_mc_2",
    index: 2,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 7,
    questionText: "Bir zamirin veya gönderim ifadesinin işaret edebileceği aday varlıktır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Sözdizimsel yüklem sembolü (Syntactic Predicate Symbol)",
      "B) Potansiyel gönderilen (Potential Referent)",
      "C) Rastgele harf kümesi (Random Letter Cluster)",
      "D) Dil modeli perplex değeri (Language Model Perplexity)",
      "E) Düzleştirme katsayısı (Smoothing Coefficient)"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Potansiyel gönderilen (Potential Referent / Antecedent), metinde zamirden önce veya sonra geçen ve zamirin doldurabileceği aday nitelikteki isim öbekleridir."
  },
  {
    id: "ch7_mc_3",
    index: 3,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 7,
    questionText: "Zamirin bağlamdaki uygun gönderilenini bulma sürecidir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Unigram sıklık analizi (Unigram Frequency Analysis)",
      "B) Heceleme kuralı tayini (Syllable Rule Designation)",
      "C) Zamir yorumlama (Pronoun Interpretation)",
      "D) Olasılıksal dil üretimi (Probabilistic Language Generation)",
      "E) Ayrıştırma ağacı budaması (Parsing Tree Pruning)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Zamir yorumlama veya zamir çözümleme (Pronoun Resolution / Interpretation), zamir ögesinin hangi öncel isme bağlandığını belirleme işlemidir."
  },
  {
    id: "ch7_mc_4",
    index: 4,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 7,
    questionText: "Zamirlerin göndergesini bulmak için ayrıştırma ağacı üzerinde arama yapan kural tabanlı algoritmadır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Viterbi algoritması (Viterbi Algorithm)",
      "B) K-Nearest Neighbors modeli (KNN Model)",
      "C) Lesk algoritması (Lesk Algorithm)",
      "D) Hobbs algoritması (Hobbs’ Algorithm)",
      "E) Resnik yöntemi (Resnik Method)"
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Hobbs algoritması, sözdizimsel bir ayrıştırma ağacı üzerinde sola ve yukarıya doğru belirli kurallar uygulayarak zamirin işaret ettiği ismi arar."
  },
  {
    id: "ch7_mc_5",
    index: 5,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 7,
    questionText: "Söylemde dikkat merkezlerini izleyerek zamir ve gönderim ilişkilerini çözen algoritmadır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Rastgele unigram seçimi (Random Unigram Selection)",
      "B) Shannon belirsizlik kuralı (Shannon Uncertainty Rule)",
      "C) Birinci derece mantıksal sistem (First-Order Logical System)",
      "D) Sözlükçe haritalama düzeni (Lexicon Mapping Order)",
      "E) Merkezleme algoritması (Centering Algorithm)"
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Merkezleme algoritması (Grosz, Joshi, Weinstein), söylemdeki yerel tutarlılığı ve dikkat geçiş tiplerini izleyerek zamirleri çözer."
  },
  {
    id: "ch7_mc_6",
    index: 6,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 7,
    questionText: "Eşgönderim veya söylem görevlerinde etiketli örneklerden karar kuralları öğrenen yaklaşımdır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Makine öğrenmesi yöntemi (Machine-Learning Method)",
      "B) Kural tabanlı ontolojik sistem (Rule-Based Ontological System)",
      "C) Kelime anlamı belirsizliğini giderme (WSD)",
      "D) Biçimbilimsel kök ayrıştırma (Morphological Root Parsing)",
      "E) Sesbilimsel ses gruplandırma (Phonetic Voice Grouping)"
    ],
    correctAnswer: "A",
    expectedAnswerDetail: "Eşgönderim çözümlemesinde makine öğrenmesi yaklaşımları, etiketli derlemlerden yararlanarak hangi adayların zamire bağlanacağını istatistiksel özniteliklerle öğrenir."
  },
  {
    id: "ch7_mc_7",
    index: 7,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 7,
    questionText: "Söylem işleme algoritmalarının doğruluk ve başarı düzeyini ölçme sürecidir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Sözlük tanımlaması (Dictionary Defining)",
      "B) Söylem değerlendirmesi (Discourse Evaluation)",
      "C) Cümle uzunluğu hesabı (Sentence Length Evaluation)",
      "D) Niceleyici kapsam düzeyi (Quantifier Scope Level)",
      "E) Ses dalgası analizi (Audio Wave Analysis)"
    ],
    correctAnswer: "B",
    expectedAnswerDetail: "Söylem değerlendirmesi, eşgönderim çözümleyiciler veya söylem bölümleyicilerin başarım düzeylerini standart test verileri üzerinden ölçmektir (MUC, B-CUBED metrics)."
  },
  {
    id: "ch7_mc_8",
    index: 8,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 7,
    questionText: "Metindeki bölümlerin ve aralarındaki ilişkilerin hiyerarşik veya doğrusal örgütlenmesidir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Hece hiyerarşisi (Syllabic Hierarchy)",
      "B) Sözlükçe listesi (Lexicon List)",
      "C) Söylem yapısı (Discourse Structure)",
      "D) Niceleyici listesi (Quantifier List)",
      "E) Ses frekans grafiği (Phonetic Frequency Chart)"
    ],
    correctAnswer: "C",
    expectedAnswerDetail: "Söylem yapısı, metindeki bölümlerin, cümlelerin ve paragrafların doğrusal ya da hiyerarşik organizasyonunu ve aralarındaki anlamsal ilişkileri ifade eder."
  },
  {
    id: "ch7_mc_9",
    index: 9,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 7,
    questionText: "Söylem bölütleme sonucunda elde edilen anlamlı metin parçasıdır. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Kelime harfi (Word Letter)",
      "B) Ses birimi (Phoneme)",
      "C) Yüklem argümanı (Predicate Argument)",
      "D) Söylem bölütü (Discourse Segment)",
      "E) Durum rolü (Case Role)"
    ],
    correctAnswer: "D",
    expectedAnswerDetail: "Söylem bölütü (Discourse Segment), bölütleme sonucunda ortaya çıkan, kendi içinde tematik bir bütünlüğü olan metin bloğudur."
  },
  {
    id: "ch7_mc_10",
    index: 10,
    type: QuestionType.MULTIPLE_CHOICE,
    chapterId: 7,
    questionText: "Anaforik ifadenin gönderimde bulunduğu önceki öğeyi belirleme işlemidir. Bu açıklamaya karşılık gelen en uygun kavram hangisidir?",
    options: [
      "A) Bilgi içeriği hesaplama yöntemi (IC Calculation Method)",
      "B) Biçimbilimsel kök çıkarma yöntemi (Stemming Method)",
      "C) Rastgele unigram kelime seçimi (Random Unigram Word Selection)",
      "D) Mantıksal çıkarım formülü (Logical Inference)",
      "E) Anafora çözümleme (Anaphora Resolution)"
    ],
    correctAnswer: "E",
    expectedAnswerDetail: "Anafora çözümleme (Anaphora Resolution), zamir veya diğer anaforik öğelerin hiyerarşide kendisinden önce yer alan asıl kaynağını bulma sürecidir."
  },

  // SHORT_ANSWER (1 to 10)
  {
    id: "ch7_sa_1",
    index: 1,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 7,
    questionText: "Eşgönderim çözümleme neden yalnızca zamirleri bulmaktan ibaret değildir?",
    correctAnswer: "Eşgönderim çözümleme (Coreference Resolution), metinde geçen ve aynı gerçek dünya varlığına işaret eden tüm dilsel birimleri eşlemektir. Bu görevde sadece 'o', 'ona' gibi zamirler rol almaz. Aynı zamanda özel isimler ('Donald Trump'), sıradan isim öbekleri ('eski başkan', 'ABD lideri') ve ünvanlar da doğrudan aynı varlığı işaret edebilir. Dolayısıyla eşgönderim çözme, zamir çözümlemeyi de kapsayan ve dildeki farklı öbek yapılarını aynı anlamsal konsepte bağlayan geniş çaplı bir dilsel bağ kurma işlemidir.",
    expectedAnswerDetail: "Eşgönderim çözümleme (Coreference Resolution), metinde geçen ve aynı gerçek dünya varlığına işaret eden tüm dilsel birimleri eşlemektir. Bu görevde sadece 'o', 'ona' gibi zamirler rol almaz. Aynı zamanda özel isimler ('Donald Trump'), sıradan isim öbekleri ('eski başkan', 'ABD lideri') ve ünvanlar da doğrudan aynı varlığı işaret edebilir. Dolayısıyla eşgönderim çözme, zamir çözümlemeyi de kapsayan ve dildeki farklı öbek yapılarını aynı anlamsal konsepte bağlayan geniş çaplı bir dilsel bağ kurma işlemidir."
  },
  {
    id: "ch7_sa_2",
    index: 2,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 7,
    questionText: "Söylem tutarlılığı ile yerel ve küresel bağdaşıklık arasındaki ilişkiyi açıklayınız.",
    correctAnswer: "Bağdaşıklık (Cohesion), cümlelerin dilbilgisel, zamirsel ve bağlaçsal gibi dildeki yüzeyel öğelerle birbirine mekanik olarak bağlanmasıdır. Bu bağdaşıklık yan yana cümlelerde olunca yerel (local), bütün metin hiyerarşisinde olunca küresel (global) olarak adlandırılır. Tutarlılık (Coherence) ise metnin derin anlamsal yapısında mantıklı, tutarlı ve çelişkisiz bir plan izlemesidir. Bağdaşıklık dilsel yüzeyi birleştirirken, tutarlılık bu birleşimlerin arkasında yatan düşünsel ve anlamsal bütünlüğü kurar.",
    expectedAnswerDetail: "Bağdaşıklık (Cohesion), cümlelerin dilbilgisel, zamirsel ve bağlaçsal gibi dildeki yüzeyel öğelerle birbirine mekanik olarak bağlanmasıdır. Bu bağdaşıklık yan yana cümlelerde olunca yerel (local), bütün metin hiyerarşisinde olunca küresel (global) olarak adlandırılır. Tutarlılık (Coherence) ise metnin derin anlamsal yapısında mantıklı, tutarlı ve çelişkisiz bir plan izlemesidir. Bağdaşıklık dilsel yüzeyi birleştirirken, tutarlılık bu birleşimlerin arkasında yatan düşünsel ve anlamsal bütünlüğü kurar."
  },
  {
    id: "ch7_sa_3",
    index: 3,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 7,
    questionText: "TextTiling yöntemi söylem bölütlemede hangi sezgiyi kullanır?",
    correctAnswer: "TextTiling yöntemi, bir metinde aynı alt konudan bahsedilirken benzer kelime veya kelime ailelerinin tekrar tekrar kullanılacağı sezgisine dayanır. Algoritma metni ardışık sabit kelime bloklarına böler ve bu bloklar arasındaki kelime benzerliğini (örneğin Cosine similarity) ölçer. Benzerliğin yüksek olduğu ardışık bloklar aynı bölüntüye ait kabul edilirken, benzerliğin ani şekilde düşüş gösterip vadi oluşturduğu (low similarity peaks) noktalar, konu sınırlarını (topic borders) ve söylem bölütlerini belirler.",
    expectedAnswerDetail: "TextTiling yöntemi, bir metinde aynı alt konudan bahsedilirken benzer kelime veya kelime ailelerinin tekrar tekrar kullanılacağı sezgisine dayanır. Algoritma metni ardışık sabit kelime bloklarına böler ve bu bloklar arasındaki kelime benzerliğini (örneğin Cosine similarity) ölçer. Benzerliğin yüksek olduğu ardışık bloklar aynı bölüntüye ait kabul edilirken, benzerliğin ani şekilde düşüş gösterip vadi oluşturduğu (low similarity peaks) noktalar, konu sınırlarını (topic borders) ve söylem bölütlerini belirler."
  },
  {
    id: "ch7_sa_4",
    index: 4,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 7,
    questionText: "Hobbs algoritmasının sözdizimsel ayrıştırma ağacıyla ilişkisini açıklayınız.",
    correctAnswer: "Hobbs algoritması, zamirlerin göndergesini bulmak için doğrudan bir cümlenin sözdizimsel ayrıştırma ağacına (syntax parsing tree) ihtiyaç duyan kural tabanlı bir yöntemdir. Algoritma, zamir düğümünün bulunduğu konumdan başlayarak sözdizim ağacı üzerinde sola ve yukarıya doğru belirli bir sırada gezinir. Ağaçtaki isim öbeği (NP) ve cümle (S) düğümlerini inceleyerek, dilbilgisel kurallara ve uyum şartlarına en uygun öncel ismi (antecedents) adeta ağaç dalları üzerinde gezinerek belirler.",
    expectedAnswerDetail: "Hobbs algoritması, zamirlerin göndergesini bulmak için doğrudan bir cümlenin sözdizimsel ayrıştırma ağacına (syntax parsing tree) ihtiyaç duyan kural tabanlı bir yöntemdir. Algoritma, zamir düğümünün bulunduğu konumdan başlayarak sözdizim ağacı üzerinde sola ve yukarıya doğru belirli bir sırada gezinir. Ağaçtaki isim öbeği (NP) ve cümle (S) düğümlerini inceleyerek, dilbilgisel kurallara ve uyum şartlarına en uygun öncel ismi (antecedents) adeta ağaç dalları üzerinde gezinerek belirler."
  },
  {
    id: "ch7_sa_5",
    index: 5,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 7,
    questionText: "Centering algoritması zamir yorumlamada dikkat merkezi fikrini nasıl kullanır?",
    correctAnswer: "Merkezleme algoritması (Centering), her cümle veya sözcede konuşanın dikkatinin yoğunlaştığı odakları 'merkezler' (centers) olarak tanımlar. Her cümlede bir geriye dönük merkez (backward center - Cb) ve tercih edilen merkezleri içeren bir sonraki adım odak adayları (preferred centers - Cp) tanımlanır. Zamirlerin çözülmesinde, iki cümle arasındaki dikkat geçiş tipine (continuation, retaining, shifting) bakılarak, en tutarlı ve dikkat odağını en yumuşak şekilde sürdüren adayın zamirle eşleşmesi tercih edilir.",
    expectedAnswerDetail: "Merkezleme algoritması (Centering), her cümle veya sözcede konuşanın dikkatinin yoğunlaştığı odakları 'merkezler' (centers) olarak tanımlar. Her cümlede bir geriye dönük merkez (backward center - Cb) ve tercih edilen merkezleri içeren bir sonraki adım odak adayları (preferred centers - Cp) tanımlanır. Zamirlerin çözülmesinde, iki cümle arasındaki dikkat geçiş tipine (continuation, retaining, shifting) bakılarak, en tutarlı ve dikkat odağını en yumuşak şekilde sürdüren adayın zamirle eşleşmesi tercih edilir."
  },
  {
    id: "ch7_sa_6",
    index: 6,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 7,
    questionText: "Varlık tabanlı tutarlılık yaklaşımı metin kalitesini nasıl modelleyebilir?",
    correctAnswer: "Varlık tabanlı tutarlılık (Entity-Based Coherence) modeli, metindeki varlıkların cümleler boyunca nasıl rollerde yer aldığını gösteren bir 'varlık gridi' (entity grid) oluşturur. Bir varlık ardışık cümlelerde düzenli olarak özne (Subject) veya nesne (Object) pozisyonlarında kalarak sürdürülüyorsa, o metin daha akıcı ve tutarlı kabul edilir. Grid üzerinde geçiş kalıplarının istatistiksel dağılımı makine öğrenmesi modelleriyle analiz edilerek, otomatik metin kalitesi veya metin akıcılığı başarılı şekilde derecelendirilebilir.",
    expectedAnswerDetail: "Varlık tabanlı tutarlılık (Entity-Based Coherence) modeli, metindeki varlıkların cümleler boyunca nasıl rollerde yer aldığını gösteren bir 'varlık gridi' (entity grid) oluşturur. Bir varlık ardışık cümlelerde düzenli olarak özne (Subject) veya nesne (Object) pozisyonlarında kalarak sürdürülüyorsa, o metin daha akıcı ve tutarlı kabul edilir. Grid üzerinde geçiş kalıplarının istatistiksel dağılımı makine öğrenmesi modelleriyle analiz edilerek, otomatik metin kalitesi veya metin akıcılığı başarılı şekilde derecelendirilebilir."
  },
  {
    id: "ch7_sa_7",
    index: 7,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 7,
    questionText: "Makine öğrenmesi yöntemleri eşgönderim çözümlemede hangi özelliklerden yararlanabilir?",
    correctAnswer: "Makine öğrenmesi yaklaşımları, zamir ile aday öncel isim arasındaki ilişkiyi çözebilmek için mesafe özellikleri (aradaki kelime/cümle sayısı), uyum özellikleri (cinsiyet, sayı, şahıs eşleşmeleri), sözdizimsel özellikler (isim öbeğinin özne mi nesne mi olduğu), anlamsal benzerlikler (kelimelerin WordNet mesafesi veya vektör yakınlığı) ve söylem merkezleri gibi çok boyutlu dilsel öznitelikleri (features) kullanarak bağın doğruluğunu öğrenir.",
    expectedAnswerDetail: "Makine öğrenmesi yaklaşımları, zamir ile aday öncel isim arasındaki ilişkiyi çözebilmek için mesafe özellikleri (aradaki kelime/cümle sayısı), uyum özellikleri (cinsiyet, sayı, şahıs eşleşmeleri), sözdizimsel özellikler (isim öbeğinin özne mi nesne mi olduğu), anlamsal benzerlikler (kelimelerin WordNet mesafesi veya vektör yakınlığı) ve söylem merkezleri gibi çok boyutlu dilsel öznitelikleri (features) kullanarak bağın doğruluğunu öğrenir."
  },
  {
    id: "ch7_sa_8",
    index: 8,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 7,
    questionText: "Potansiyel gönderilenlerin filtrelenmesinde uyum özelliklerinin rolünü tartışınız.",
    correctAnswer: "Uyum özellikleri (Agreement Features), zamir çözme işlemlerinde arama uzayını ve aday sayısını daraltan en kritik filtrelerdir. Bir dilde zamir ile gönderildiği ismin dilbilgisel cinsiyet (erkek, dişi, cansız) ve sayı (tekil, çoğul) uyumu taşıması şarttır. Örneğin, tekil ve cansız olan 'it' zamiri için adaylar filtrelenirken, çoğul isimler veya insan isimleri elenir. Bu uyum kısıtları, hatalı eşleşmeleri hızlıca eleyerek algoritmaların performansını ve doğruluk oranını doğrudan yükseltir.",
    expectedAnswerDetail: "Uyum özellikleri (Agreement Features), zamir çözme işlemlerinde arama uzayını ve aday sayısını daraltan en kritik filtrelerdir. Bir dilde zamir ile gönderildiği ismin dilbilgisel cinsiyet (erkek, dişi, cansız) ve sayı (tekil, çoğul) uyumu taşıması şarttır. Örneğin, tekil ve cansız olan 'it' zamiri için adaylar filtrelenirken, çoğul isimler veya insan isimleri elenir. Bu uyum kısıtları, hatalı eşleşmeleri hızlıca eleyerek algoritmaların performansını ve doğruluk oranını doğrudan yükseltir."
  },
  {
    id: "ch7_sa_9",
    index: 9,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 7,
    questionText: "Söylem ilişkileri metin anlamının yorumlanmasına nasıl katkı sağlar?",
    correctAnswer: "Söylem ilişkileri (Discourse Relations; RST, PDTB çerçeveleri gibi), cümleler arası anlamsal bağları (açıklama, neden-sonuç, karşıtlık, koşul, detaylandırma) tanımlayarak metne bir iskelet kazandırır. Bu ilişkilerin doğru yorumlanması, 'Neden bu olay gerçekleşti?' sorusunu yanıtlarken sistemin doğru cümleleri eşlemesini sağlar. Ayrıca, özetleme veya fikir analizi gibi üst düzey görevlerde, ikincil öneme sahip (satellite) bölümlerin elenip ana fikri taşıyan (nucleus) bölümlerin korunmasına destek sunar.",
    expectedAnswerDetail: "Söylem ilişkileri (Discourse Relations; RST, PDTB çerçeveleri gibi), cümleler arası anlamsal bağları (açıklama, neden-sonuç, karşıtlık, koşul, detaylandırma) tanımlayarak metne bir iskelet kazandırır. Bu ilişkilerin doğru yorumlanması, 'Neden bu olay gerçekleşti?' sorusunu yanıtlarken sistemin doğru cümleleri eşlemesini sağlar. Ayrıca, özetleme veya fikir analizi gibi üst düzey görevlerde, ikincil öneme sahip (satellite) bölümlerin elenip ana fikri taşıyan (nucleus) bölümlerin korunmasına destek sunar."
  },
  {
    id: "ch7_sa_10",
    index: 10,
    type: QuestionType.SHORT_ANSWER,
    chapterId: 7,
    questionText: "Söylem işleme algoritmalarının değerlendirilmesinde hangi ölçütler dikkate alınmalıdır?",
    correctAnswer: "Söylem işleme algoritmaları, özellikle eşgönderim çözümleyiciler, standart veri kümelerindeki altın standart (gold standard) etiketlerle karşılaştırılarak değerlendirilir. Precision (kesinlik), Recall (geri çağırma) ve F1-skor ölçütleri kullanılır. Eşgönderimde zincirlerin doğruluğu için MUC, B-CUBED, CEAF ve BLANC gibi özelleşmiş grafik ve küme tabanlı karşılaştırma metrikleri dikkate alınarak sistemlerin kalitesi ve hata oranları nesnel biçimde değerlendirilir.",
    expectedAnswerDetail: "Söylem işleme algoritmaları, özellikle eşgönderim çözümleyiciler, standart veri kümelerindeki altın standart (gold standard) etiketlerle karşılaştırılarak değerlendirilir. Precision (kesinlik), Recall (geri çağırma) ve F1-skor ölçütleri kullanılır. Eşgönderimde zincirlerin doğruluğu için MUC, B-CUBED, CEAF ve BLANC gibi özelleşmiş grafik ve küme tabanlı karşılaştırma metrikleri dikkate alınarak sistemlerin kalitesi ve hata oranları nesnel biçimde değerlendirilir."
  }
];
