import { sources } from "./sources";
import type { Guide, GuideTable } from "./types";

const answersTable: GuideTable = {
  caption: {
    en: "One passage, three claims, three different answers (an example written for this page)",
    tr: "Tek pasaj, üç iddia, üç ayrı cevap (bu sayfa için yazılmış bir örnek)",
  },
  columns: [
    { en: "Claim", tr: "İddia" },
    { en: "Answer", tr: "Cevap" },
    { en: "Why", tr: "Neden" },
  ],
  textColumns: [1, 2],
  rows: [
    [
      { en: "The company was founded in Bursa.", tr: "Firma Bursa'da kuruldu." },
      { en: "Supported", tr: "Destekleniyor" },
      { en: "The passage says so", tr: "Pasaj bunu söylüyor" },
    ],
    [
      { en: "The company was founded in 2005.", tr: "Firma 2005'te kuruldu." },
      { en: "Contradicted", tr: "Çelişiyor" },
      { en: "The passage gives 1998", tr: "Pasajda 1998 yazıyor" },
    ],
    [
      { en: "The company exports to Germany.", tr: "Firma Almanya'ya ihracat yapıyor." },
      { en: "Insufficient", tr: "Yetersiz" },
      { en: "The passage says nothing about exports", tr: "Pasajda ihracattan söz edilmiyor" },
    ],
  ],
};

const blindTable: GuideTable = {
  caption: {
    en: "Blind test, opened once. Targets set in advance: 95% on “supported or not”, 90% of contradictions caught",
    tr: "Bir kez açılan kör test. Baştan konan hedefler: “destekleniyor mu” ayrımında %95, çelişkilerin %90'ını yakalamak",
  },
  columns: [
    { en: "Test set", tr: "Test seti" },
    { en: "Supported or not", tr: "Destekleniyor mu" },
    { en: "Contradictions caught", tr: "Yakalanan çelişki" },
    { en: "Outcome", tr: "Sonuç" },
  ],
  textColumns: [3],
  rows: [
    [
      { en: "Wikipedia, 88 claims", tr: "Vikipedi, 88 iddia" },
      { en: "95.5% (84/88)", tr: "%95,5 (84/88)" },
      { en: "92.9% (26/28)", tr: "%92,9 (26/28)" },
      { en: "Passed", tr: "Geçti" },
    ],
    [
      { en: "Company web pages, 333 claims", tr: "Firma web sayfaları, 333 iddia" },
      { en: "100% (333/333)", tr: "%100 (333/333)" },
      { en: "89.2% (99/111)", tr: "%89,2 (99/111)" },
      { en: "One claim short", tr: "Bir iddia farkla kaldı" },
    ],
  ],
};

const comparisonTable: GuideTable = {
  caption: {
    en: "The same blind claims, answered by other models (correct answers)",
    tr: "Aynı kör iddialara diğer modellerin verdiği doğru cevap sayısı",
  },
  columns: [
    { en: "Model", tr: "Model" },
    { en: "Wikipedia, supported or not (88)", tr: "Vikipedi, destekleniyor mu (88)" },
    { en: "Wikipedia, contradictions (28)", tr: "Vikipedi, çelişki (28)" },
    { en: "Company pages, contradictions (111)", tr: "Firma sayfaları, çelişki (111)" },
  ],
  emphasisRow: "tr-grounding-verifier-4b",
  rowTitlesOnOneLine: true,
  rows: [
    [
      { en: "tr-grounding-verifier-4b", tr: "tr-grounding-verifier-4b" },
      { en: "84", tr: "84" },
      { en: "26", tr: "26" },
      { en: "99", tr: "99" },
    ],
    [
      { en: "Qwen3.5-4B, before fine-tuning", tr: "Qwen3.5-4B, ince ayar öncesi" },
      { en: "78", tr: "78" },
      { en: "24", tr: "24" },
      { en: "105", tr: "105" },
    ],
    [
      { en: "Qwen3.5-4B, thinking on", tr: "Qwen3.5-4B, düşünme açık" },
      { en: "82", tr: "82" },
      { en: "27", tr: "27" },
      { en: "110", tr: "110" },
    ],
    [
      { en: "Qwen4-35B-A3B", tr: "Qwen4-35B-A3B" },
      { en: "84", tr: "84" },
      { en: "25", tr: "25" },
      { en: "111", tr: "111" },
    ],
    [
      { en: "Gemma 4 31B", tr: "Gemma 4 31B" },
      { en: "86", tr: "86" },
      { en: "27", tr: "27" },
      { en: "111", tr: "111" },
    ],
    [
      { en: "mDeBERTa-v3, same training data", tr: "mDeBERTa-v3, aynı eğitim verisi" },
      { en: "78", tr: "78" },
      { en: "23", tr: "23" },
      { en: "60", tr: "60" },
    ],
    [
      { en: "Horizon-Labs hallucination-guard-base", tr: "Horizon-Labs hallucination-guard-base" },
      { en: "69", tr: "69" },
      { en: "18", tr: "18" },
      { en: "111", tr: "111" },
    ],
  ],
};

const sizeTable: GuideTable = {
  caption: {
    en: "What it takes to run (one RTX 6000 Ada, 48 GB; CPU figures from an i9-14900KF)",
    tr: "Çalıştırmak için ne gerekir (48 GB'lık tek RTX 6000 Ada; işlemci değerleri i9-14900KF'den)",
  },
  columns: [
    { en: "Build", tr: "Sürüm" },
    { en: "Size", tr: "Boyut" },
    { en: "Speed", tr: "Hız" },
  ],
  textColumns: [1, 2],
  rows: [
    [
      { en: "Full precision, on the GPU", tr: "Tam hassasiyet, ekran kartında" },
      { en: "7.9 GB", tr: "7,9 GB" },
      { en: "31 claims a second", tr: "saniyede 31 iddia" },
    ],
    [
      { en: "8-bit, on the GPU", tr: "8-bit, ekran kartında" },
      { en: "4.9 GB", tr: "4,9 GB" },
      { en: "60 claims a second", tr: "saniyede 60 iddia" },
    ],
    [
      { en: "4-bit GGUF, on the GPU", tr: "4-bit GGUF, ekran kartında" },
      { en: "2.6 GB", tr: "2,6 GB" },
      { en: "18 claims a second", tr: "saniyede 18 iddia" },
    ],
    [
      { en: "4-bit GGUF, no GPU", tr: "4-bit GGUF, ekran kartı olmadan" },
      { en: "2.6 GB, about 3.6 GB of memory", tr: "2,6 GB, yaklaşık 3,6 GB bellek" },
      { en: "0.63 to 0.75 seconds a claim", tr: "iddia başına 0,63–0,75 saniye" },
    ],
  ],
};

export const groundingVerifierResearch: Guide = {
  slug: "turkish-grounding-verifier-4b",
  topic: "basics",
  serviceSlug: "ai-agents",
  publishedAt: "2027-01-02",
  updatedAt: "2027-01-02",
  title: {
    en: "I built a verifier for Turkish AI answers: supported, contradicted, or not enough to tell",
    tr: "Türkçe için bir yapay zekâ denetçisi yaptım: destekleniyor, çelişiyor, yetersiz",
  },
  metaTitle: {
    en: "An Open Turkish Grounding Verifier, 2.6 GB",
    tr: "Açık Kaynak Türkçe Kaynak Denetçisi, 2,6 GB",
  },
  metaDescription: {
    en: "A small open model that checks a Turkish claim against a passage: supported, contradicted or insufficient. Runs without a GPU. Blind-test results, limits, open data.",
    tr: "Türkçe bir iddiayı pasaja karşı denetleyen küçük, açık bir model: destekleniyor, çelişiyor ya da yetersiz. Ekran kartı olmadan çalışır. Kör test sonuçları, sınırlar, açık veri.",
  },
  answer: {
    en: "I built a small open model that checks whether a Turkish sentence is really backed by a given text. It gives one of three answers: the text supports the sentence, the text contradicts it, or the text does not say. On 88 Wikipedia claims it had never seen it got 84 right, the same as a model with 35 billion parameters; mine is an eighth of that size, takes 2.6 GB and runs without a GPU. On company web pages it caught 99 of 111 contradictions, one short of the target I had set.",
    tr: "Türkçe bir cümlenin verilen metinde gerçekten karşılığı olup olmadığını denetleyen küçük ve açık bir model yaptım. Üç cevaptan birini veriyor: metin cümleyi destekliyor, metin cümleyle çelişiyor ya da metin bu konuda bir şey söylemiyor. Daha önce hiç görmediği 88 Vikipedi iddiasının 84'ünü bildi; 35 milyar parametreli model de 84 bildi. Benimki onun sekizde biri büyüklüğünde, 2,6 GB yer tutuyor ve ekran kartı olmadan çalışıyor. Firma web sayfalarında 111 çelişkinin 99'unu yakaladı; koyduğum hedefin bir iddia altında.",
  },
  highlights: [
    {
      value: { en: "84 / 88", tr: "84 / 88" },
      label: {
        en: "unseen Wikipedia claims judged correctly; a model eight times its size also got 84",
        tr: "hiç görmediği Vikipedi iddialarında doğru karar; sekiz kat büyük model de 84 bildi",
      },
    },
    {
      value: { en: "2.6 GB", tr: "2,6 GB" },
      label: {
        en: "size of the 4-bit build; the large model with the same score needs 45 GB of GPU memory",
        tr: "4-bit sürümün boyutu; aynı sonucu veren büyük model 45 GB ekran kartı belleği istiyor",
      },
    },
    {
      value: { en: "0.7 s", tr: "0,7 sn" },
      label: {
        en: "per claim on a processor alone, with no GPU",
        tr: "ekran kartı olmadan, yalnız işlemcide iddia başına süre",
      },
    },
    {
      value: { en: "99 / 111", tr: "99 / 111" },
      label: {
        en: "contradictions caught on company pages; the target was 100",
        tr: "firma sayfalarında yakalanan çelişki; hedef 100'dü",
      },
    },
  ],
  sections: [
    {
      id: "what",
      title: { en: "What it does", tr: "Ne yapıyor" },
      body: [
        {
          en: "An AI assistant reads a document or a web page and tells you something. The verifier answers one question about what it said: is that really written there? You give it a passage and one sentence. It gives back one word.",
          tr: "Bir yapay zekâ asistanı bir belgeye ya da web sayfasına bakıp size bir şey söylüyor. Denetçi, söylenen şey hakkında tek bir soruya cevap veriyor: bu gerçekten orada yazıyor mu? Ona bir pasaj ve tek bir cümle veriyorsunuz. Tek kelimeyle cevap veriyor.",
        },
        {
          en: "Take this passage: “The company was founded in Bursa in 1998 and makes plastic parts for the automotive supply industry.”",
          tr: "Şu pasajı alalım: “Firma 1998'de Bursa'da kuruldu ve otomotiv yan sanayisi için plastik parça üretiyor.”",
        },
        {
          en: "Only the passage counts. A sentence that is true in the world but missing from the passage gets “insufficient”.",
          tr: "Yalnız pasaj sayılır. Dünyada doğru olan ama pasajda geçmeyen bir cümle “yetersiz” cevabını alır.",
        },
      ],
      table: answersTable,
    },
    {
      id: "three",
      title: { en: "Why three answers and not two", tr: "Neden iki değil üç cevap" },
      body: [
        {
          en: "The open Turkish checker I found gives two answers: right, or not right. That was not enough for me. “The page says the opposite” and “the page does not mention it” are different situations and they call for different fixes.",
          tr: "Türkçe için bulduğum açık denetçi iki cevap veriyordu: doğru ya da değil. Bana yetmedi. “Sayfa tersini söylüyor” ile “sayfada bu bilgi yok” ayrı durumlar ve ayrı çözüm istiyorlar.",
        },
        {
          en: "If the text contradicts the answer, the answer is wrong and should be thrown out. If the text is silent, you are looking in the wrong place: fetch another page, ask the search step for a different document. A checker that lumps the two together cannot tell you which of these to do.",
          tr: "Metin cevapla çelişiyorsa cevap yanlıştır, atılmalıdır. Metin bu konuda susuyorsa yanlış yere bakıyorsunuzdur: başka bir sayfa getirilmeli, arama adımından başka bir belge istenmelidir. İkisini tek kefeye koyan bir denetçi hangisini yapmanız gerektiğini söyleyemez.",
        },
      ],
    },
    {
      id: "uses",
      title: { en: "Where it is useful", tr: "Nerede işe yarar" },
      body: [
        {
          en: "I built it for two jobs and tested it on both: text from Wikipedia and text from company websites.",
          tr: "İki iş için yaptım ve ikisinde de sınadım: Vikipedi metinleri ve firma web sitelerinden metinler.",
        },
      ],
      list: [
        {
          en: "Web scraping: was the field you extracted really on that page, or did the extractor make it up?",
          tr: "Web kazıma: sayfadan çektiğiniz bilgi o sayfada gerçekten yazıyor mu, yoksa çıkaran model mi uydurdu?",
        },
        {
          en: "Company research: a list calls a firm a “manufacturer”. Does its own site say it manufactures, or only that it sells?",
          tr: "Firma araştırması: bir listede “üretici” denen firma, kendi sitesinde üretim yaptığını mı söylüyor, yoksa yalnız satış yaptığını mı?",
        },
        {
          en: "Document question answering: is the assistant's answer backed by the contract, the manual, the procedure it was given?",
          tr: "Belgeden soru cevaplama: asistanın verdiği cevabın, kendisine verilen sözleşmede, kılavuzda ya da prosedürde karşılığı var mı?",
        },
        {
          en: "Customer support: does the reply contradict the knowledge base?",
          tr: "Müşteri hizmetleri: verilen yanıt bilgi bankasıyla çelişiyor mu?",
        },
      ],
    },
    {
      id: "results",
      title: { en: "How well it works", tr: "Ne kadar iyi çalışıyor" },
      body: [
        {
          en: "Before starting I set two targets and kept two test sets closed until the end. The claims in them were written by a different model family from the ones that produced the training data. I opened the sets once, after writing down which model would be judged and by what rule.",
          tr: "Başlamadan önce iki hedef koydum ve iki test setini sona kadar kapalı tuttum. Bu setlerdeki iddiaları, eğitim verisini üretenlerden farklı bir model ailesi yazdı. Setleri, hangi modelin hangi kuralla yargılanacağını yazdıktan sonra bir kez açtım.",
        },
        {
          en: "It passed on Wikipedia and fell one claim short on company pages. There it called 12 contradictions “insufficient”. It still rejected those claims, but for the wrong reason. I looked for the cause in two separate tests and did not find it.",
          tr: "Vikipedi'de geçti, firma sayfalarında bir iddia eksik kaldı. Orada 12 çelişkiye “yetersiz” dedi. O iddiaları yine reddetti, ama yanlış gerekçeyle. Nedenini iki ayrı sınamayla aradım, bulamadım.",
        },
      ],
      table: blindTable,
    },
    {
      id: "comparison",
      title: { en: "Next to other models", tr: "Diğer modellerin yanında" },
      body: [
        {
          en: "On Wikipedia the fine-tuned 4-billion-parameter model gives the same number of right answers as Qwen4-35B-A3B and six more than it gave before fine-tuning. With 88 claims a gap of one or two answers means nothing, so I read this as “level with the large models”, no more.",
          tr: "Vikipedi'de ince ayarlı 4 milyar parametreli model, Qwen4-35B-A3B ile aynı sayıda doğru cevap veriyor; ince ayardan önceki hâlinden altı fazla. 88 iddiada bir iki cevaplık fark bir şey göstermez; bunu “büyük modellerle aynı düzeyde” diye okuyorum, fazlası değil.",
        },
        {
          en: "Two things in the table go against it, and I would rather say them than have someone find them. Gemma 4 31B is better. And the same 4B model without fine-tuning, with thinking switched on, catches more contradictions. It pays for that with time: it writes out its reasoning and took about 15 times longer per claim.",
          tr: "Tabloda aleyhine iki şey var; birinin bulmasındansa benim söylemem daha iyi. Gemma 4 31B daha iyi. Ayrıca aynı 4B model, ince ayar yapılmadan ve düşünme açıkken daha çok çelişki yakalıyor. Bunun bedelini süreyle ödüyor: akıl yürütmesini yazıya döküyor ve iddia başına yaklaşık 15 kat uzun sürüyor.",
        },
      ],
      table: comparisonTable,
    },
    {
      id: "cost",
      title: { en: "Size and cost", tr: "Boyut ve maliyet" },
      body: [
        {
          en: "The large model that matches it on Wikipedia needs 45 GB of GPU memory, which means a workstation card that costs thousands of euros. This one is 2.6 GB in its 4-bit build, and that build gave the same counts on the blind test as the full-precision model.",
          tr: "Vikipedi'de aynı sonucu veren büyük model 45 GB ekran kartı belleği istiyor; bu, binlerce avroluk bir iş istasyonu kartı demek. Bu modelin 4-bit sürümü 2,6 GB ve kör testte tam hassasiyetli modelle aynı sayıları verdi.",
        },
        {
          en: "It also runs with no GPU at all. That matters when the text cannot leave the building: the checker can sit on an ordinary server next to the data.",
          tr: "Ekran kartı olmadan da çalışıyor. Metnin kurum dışına çıkamadığı yerlerde bu önemli: denetçi, verinin yanındaki sıradan bir sunucuda durabilir.",
        },
      ],
      table: sizeTable,
    },
    {
      id: "limits",
      title: { en: "What it cannot do yet", tr: "Henüz yapamadıkları" },
      body: [
        {
          en: "These are in the model card and the report as well. They belong next to the results.",
          tr: "Bunlar model kartında ve raporda da yazılı. Sonuçların hemen yanında durmaları gerekiyor.",
        },
      ],
      list: [
        {
          en: "The test sets are small: 88 and 333 claims. Five mistakes on the Wikipedia set would have missed the target.",
          tr: "Test setleri küçük: 88 ve 333 iddia. Vikipedi setinde beş hata hedefi kaçırırdı.",
        },
        {
          en: "Every test claim was written by a language model and checked by another. No person has gone through the labels.",
          tr: "Bütün test iddialarını bir dil modeli yazdı, bir başkası denetledi. Etiketlerin üzerinden bir insan geçmedi.",
        },
        {
          en: "On the company set, a classifier that never sees the passage guesses the label 90% of the time from the wording alone. The 100% there is weak evidence; the Wikipedia set does not have this problem.",
          tr: "Firma setinde, pasajı hiç görmeyen bir sınıflayıcı yalnız iddianın yazılışından etiketi %90 tutturuyor. Oradaki %100 zayıf bir kanıt; Vikipedi setinde bu sorun yok.",
        },
        {
          en: "Long passages hurt. At about 1,900 tokens it approves unsupported claims more often (2.8% becomes 4.8%). Split long pages into passages.",
          tr: "Uzun pasaj zarar veriyor. Yaklaşık 1.900 parçada desteklenmeyen iddiaları daha sık onaylıyor (%2,8'den %4,8'e). Uzun sayfaları pasajlara bölün.",
        },
        {
          en: "It has been tested on Wikipedia and company pages only. Contracts, manuals and support replies are where I expect it to help, and it has not been measured there.",
          tr: "Yalnız Vikipedi ve firma sayfalarında sınandı. Sözleşme, kılavuz ve destek yanıtları işe yaramasını beklediğim yerler; oralarda ölçülmedi.",
        },
        {
          en: "One sentence against one passage, in Turkish.",
          tr: "Tek cümle, tek pasaj, yalnız Türkçe.",
        },
      ],
    },
    {
      id: "open",
      title: { en: "Everything is open", tr: "Her şey açık" },
      body: [
        {
          en: "The model is on Hugging Face under Apache 2.0, free for commercial use. The repository has the code, each model's answer to each test claim, a small tool that recounts the tables from those answers, and a file that tells the work in order: what I tried, where it went wrong, what I would do differently.",
          tr: "Model Hugging Face'te, Apache 2.0 lisansıyla; ticari kullanım serbest. Depoda kod, her modelin her test iddiasına verdiği cevap, tabloları bu cevaplardan yeniden sayan küçük bir araç ve işi sırayla anlatan bir dosya var: ne denedim, nerede ters gitti, bugün olsa neyi farklı yapardım.",
        },
        {
          en: "The Wikipedia half of the training data is published. The company half is not: it is built on text from company websites, and a third of it is deliberately false sentences about real firms.",
          tr: "Eğitim verisinin Vikipedi yarısı yayında. Firma yarısı değil: firma sitelerinin metinleri üzerine kurulu ve üçte biri gerçek firmalar hakkında bilerek yanlış yazılmış cümleler.",
        },
      ],
    },
  ],
  faq: [
    {
      id: "guide-verifier-free",
      question: { en: "Can I use it in a commercial product?", tr: "Ticari bir üründe kullanabilir miyim?" },
      answer: {
        en: "Yes. The model is under Apache 2.0, the same licence as its base model, and the code is MIT.",
        tr: "Evet. Model, taban modeliyle aynı lisansta, Apache 2.0; kod MIT.",
      },
    },
    {
      id: "guide-verifier-gpu",
      question: { en: "Does it need a GPU?", tr: "Ekran kartı gerekiyor mu?" },
      answer: {
        en: "No. The 2.6 GB build runs on a processor alone at about 0.7 seconds per claim and uses about 3.6 GB of memory. With a GPU it checks 18 to 60 claims a second, depending on the build.",
        tr: "Hayır. 2,6 GB'lık sürüm yalnız işlemcide, iddia başına yaklaşık 0,7 saniyede çalışıyor ve yaklaşık 3,6 GB bellek kullanıyor. Ekran kartıyla, sürüme göre saniyede 18 ile 60 iddia denetliyor.",
      },
    },
    {
      id: "guide-verifier-best",
      question: { en: "Is it the best Turkish checker?", tr: "En iyi Türkçe denetçi bu mu?" },
      answer: {
        en: "I cannot say that. I measured it next to 16 other models and builds on two small test sets. A 31-billion-parameter model did better. What I can say is that it matches models eight times its size on unseen Wikipedia claims and runs where they cannot.",
        tr: "Bunu söyleyemem. İki küçük test setinde 16 başka model ve sürümle yan yana ölçtüm. 31 milyar parametreli bir model daha iyi çıktı. Söyleyebileceğim şu: hiç görmediği Vikipedi iddialarında kendisinden sekiz kat büyük modellerle aynı düzeyde ve onların çalışamadığı yerde çalışıyor.",
      },
    },
    {
      id: "guide-verifier-long",
      question: { en: "Can it check a whole document?", tr: "Bütün bir belgeyi denetleyebilir mi?" },
      answer: {
        en: "Not in one go. It compares one sentence with one passage and was trained on passages up to about 1,000 tokens. Split the document, check the sentence against each passage, and treat a single “contradicted” as a stop sign.",
        tr: "Tek seferde değil. Tek bir cümleyi tek bir pasajla karşılaştırıyor ve yaklaşık 1.000 parçaya kadar pasajlarla eğitildi. Belgeyi bölün, cümleyi her pasajla ayrı ayrı denetleyin ve tek bir “çelişiyor” cevabını dur işareti sayın.",
      },
    },
    {
      id: "guide-verifier-try",
      question: { en: "How do I try it?", tr: "Nasıl denerim?" },
      answer: {
        en: "The model page has a short Python example and the exact prompt. For a machine without a GPU, take the GGUF file and run it with llama.cpp.",
        tr: "Model sayfasında kısa bir Python örneği ve kullanılacak istem var. Ekran kartı olmayan bir bilgisayar için GGUF dosyasını alıp llama.cpp ile çalıştırın.",
      },
    },
  ],
  sources: [
    sources.groundingVerifierRepo,
    sources.groundingVerifierModel,
    sources.groundingVerifierGguf,
    sources.groundingVerifierData,
    sources.groundingVerifierZenodo,
  ],
};
