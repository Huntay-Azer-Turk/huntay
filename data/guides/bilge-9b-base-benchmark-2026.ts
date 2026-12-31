import {
  groundedTable,
  knowledgeTable,
  languageGapTable,
  modelsTable,
  openEndedTable,
  speedTable,
  tokenTable,
  turkishSpeedBars,
  turkishTokenBars,
} from "../research/bilge-benchmark";
import { sources } from "./sources";
import type { Guide, GuideTable } from "./types";

const whichModelTable: GuideTable = {
  caption: { en: "Which model for which job, by these measurements", tr: "Bu ölçümlere göre hangi iş için hangi model" },
  columns: [
    { en: "Job", tr: "İş" },
    { en: "Model that stands out", tr: "Öne çıkan model" },
    { en: "Why", tr: "Dayanak" },
  ],
  textColumns: [1, 2],
  rows: [
    [
      { en: "Writing Turkish text where cost and speed matter", tr: "Türkçe metin üretimi, maliyet ve hız önemliyse" },
      { en: "Bilge-9B-base", tr: "Bilge-9B-base" },
      {
        en: "Fewest tokens per Turkish word, joint first on open-ended Turkish questions, second in Turkish words per second",
        tr: "Kelime başına en az token, Türkçe açık uçlu sorularda ilk sıra, Türkçe kelime hızında ikinci",
      },
    ],
    [
      { en: "Knowledge, reasoning and math, in Turkish or in both languages", tr: "Bilgi, akıl yürütme ve matematik, Türkçe ya da iki dilli" },
      { en: "Qwen3.5-9B-Base", tr: "Qwen3.5-9B-Base" },
      {
        en: "First in math, in RAG and on the Turkish standard benchmarks; the slowest model under load",
        tr: "Matematikte, RAG'da ve Türkçe standart testlerde ilk sıra; yük altında en yavaş model",
      },
    ],
    [
      { en: "A balance of quality and speed", tr: "Kalite ve hız dengesi" },
      { en: "Ministral-3-8B-Base", tr: "Ministral-3-8B-Base" },
      {
        en: "In the top three on most tests, shortest wait for the first word under load",
        tr: "Çoğu testte ilk üçte; yük altında ilk kelimeyi en kısa sürede veren model",
      },
    ],
    [
      { en: "Highest speed", tr: "En yüksek hız" },
      { en: "Gemma-4-E4B", tr: "Gemma-4-E4B" },
      {
        en: "About 1.5 times the token speed of the others; Turkish quality in the middle and lower ranks",
        tr: "Token hızı diğerlerinin yaklaşık 1,5 katı; Türkçe kalitesi orta ve alt sıralarda",
      },
    ],
    [
      { en: "Short question answering in English", tr: "İngilizce kısa soru-cevap" },
      { en: "Granite-4.1-8B-base", tr: "Granite-4.1-8B-base" },
      {
        en: "Best scores on English closed-book and passage questions; last on most Turkish tests",
        tr: "İngilizce kapalı kitap sorularda ve bağlamdan cevapta en yüksek puanlar; Türkçe testlerin çoğunda son sırada",
      },
    ],
  ],
};

export const bilgeBenchmarkResearch: Guide = {
  slug: "bilge-9b-base-benchmark-2026",
  topic: "basics",
  serviceSlug: "ai-agents",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  title: {
    en: "Where does TÜBİTAK's Bilge stand next to five open models of its size? We measured all six on one machine",
    tr: "TÜBİTAK'ın Bilge modeli, eşdeğer beş açık modelin yanında nerede duruyor? Altısını aynı makinede ölçtük",
  },
  metaTitle: {
    en: "Bilge-9B vs Five Open 8–9B Models, Measured",
    tr: "Bilge-9B ve Beş Açık Model: Türkçe Karşılaştırma",
  },
  metaDescription: {
    en: "Bilge-9B-base, Qwen3, Qwen3.5, Gemma 4, Ministral 3 and Granite 4.1 on one GPU, in Turkish and English: token cost, quality, math, RAG and speed. Open data.",
    tr: "Bilge-9B-base, Qwen3, Qwen3.5, Gemma 4, Ministral 3 ve Granite 4.1 aynı GPU'da, Türkçe ve İngilizce: token maliyeti, kalite, matematik, RAG ve hız. Veri açık.",
  },
  answer: {
    en: "On 30–31 December 2026 we ran Bilge-9B-base and five open models of the same size on one machine, with the same questions in Turkish and in English. It is base model against base model: none of the six is a chat or fine-tuned version. Bilge handles Turkish with far fewer tokens than the others (1.46 per word against 2.17–2.95) and is one of the two best at writing Turkish free text. It trails the group on facts from memory, on math and in English.",
    tr: "30–31 Aralık 2026'da Bilge-9B-base'i ve aynı büyüklükteki beş açık modeli tek bir makinede, aynı sorularla, Türkçe ve İngilizce ölçtük. Karşılaştırma temel modelle temel model arasında: altısından hiçbiri sohbet sürümü ya da ince ayarlı sürüm değil. Bilge Türkçeyi diğerlerinden çok daha az tokenla işliyor (kelime başına 1,46; diğerlerinde 2,17–2,95) ve Türkçe serbest metinde en iyi iki modelden biri. Ezberden bilgi, matematik ve İngilizcede ise grubun gerisinde kalıyor.",
  },
  highlights: [
    {
      value: { en: "1.46", tr: "1,46" },
      label: {
        en: "tokens Bilge needs per Turkish word; the other five need 2.17 to 2.95",
        tr: "Bilge'nin bir Türkçe kelime için harcadığı token; diğer beş model 2,17 ile 2,95 arasında harcıyor",
      },
    },
    {
      value: { en: "3.47 / 5", tr: "3,47 / 5" },
      label: {
        en: "Bilge's score on open-ended Turkish questions, level with Qwen3.5 at the top",
        tr: "Bilge'nin açık uçlu Türkçe sorulardaki puanı; Qwen3.5 ile birlikte en yüksek",
      },
    },
    {
      value: { en: "56%", tr: "%56" },
      label: {
        en: "of the Turkish math problems solved by Bilge; the two Qwen models solve 74–75%",
        tr: "Bilge'nin çözdüğü Türkçe matematik problemleri; iki Qwen modeli %74–75'ini çözüyor",
      },
    },
    {
      value: { en: "924", tr: "924" },
      label: {
        en: "Turkish words per second from Bilge under load, second of the six",
        tr: "Bilge'nin yük altında saniyede yazdığı Türkçe kelime; altı model içinde ikinci",
      },
    },
  ],
  sections: [
    {
      id: "setup",
      title: { en: "Base against base: six models, one machine, the same questions", tr: "Temel modele karşı temel model: altı model, tek makine, aynı sorular" },
      body: [
        {
          en: "Bilge-9B-base is a 9-billion-parameter language model trained from scratch and released by TÜBİTAK BİLGEM on 11 December 2026. We put it next to five current open models of the same class, 8 to 9 billion parameters: Qwen3-8B, Qwen3.5-9B, Gemma-4-E4B, Ministral-3-8B and Granite-4.1-8B.",
          tr: "Bilge-9B-base, TÜBİTAK BİLGEM'in 11 Aralık 2026'da yayımladığı, sıfırdan eğitilmiş 9 milyar parametreli bir dil modeli. Yanına aynı sınıftan, 8–9 milyar parametreli beş güncel açık modeli koyduk: Qwen3-8B, Qwen3.5-9B, Gemma-4-E4B, Ministral-3-8B ve Granite-4.1-8B.",
        },
        {
          en: "All six are base models: the versions before any tuning for chat. Comparing a base model with someone else's fine-tuned or chat version would not be a fair test, so we compared like with like. We did not chat with the models. Every question was given as a short text to complete, after a few solved examples. The results do not carry over to the chat versions of these models.",
          tr: "Altısı da temel model, yani sohbet için ince ayar yapılmadan önceki sürümler. Bir temel modeli başkasının ince ayarlı ya da sohbet sürümüyle karşılaştırmak adil olmazdı; biz aynı türü aynı türle karşılaştırdık. Modellerle sohbet etmedik. Her soruyu, birkaç çözülmüş örneğin ardından tamamlanacak kısa bir metin olarak verdik. Sonuçlar bu modellerin sohbet sürümlerine aktarılamaz.",
        },
        {
          en: "The conditions were the same for all: one NVIDIA RTX 6000 Ada with 48 GB, the same server software (vLLM 0.36.0), full-precision BF16 weights, the same prompts and examples, temperature 0. Each question was asked once in Turkish and once in English.",
          tr: "Şartlar hepsi için aynıydı: 48 GB'lık tek bir NVIDIA RTX 6000 Ada, aynı sunucu yazılımı (vLLM 0.36.0), nicemlenmemiş BF16 ağırlıklar, aynı istemler ve örnekler, sıcaklık 0. Her soru bir kez Türkçe, bir kez İngilizce soruldu.",
        },
      ],
      table: modelsTable,
    },
    {
      id: "tokens",
      title: { en: "The same Turkish text for about half the tokens", tr: "Aynı Türkçe metin, yaklaşık yarısı kadar token" },
      body: [
        {
          en: "A model does not read words; it reads tokens, and both price and speed are counted in tokens. Bilge splits a Turkish word into 1.46 tokens on average. The other five need between 2.17 and 2.95. Bilge's tokenizer is also the only one of the six for which a Turkish text takes fewer tokens than its English translation.",
          tr: "Bir model kelime okumaz, token okur; fiyat da hız da token üzerinden hesaplanır. Bilge bir Türkçe kelimeyi ortalama 1,46 tokena böler. Diğer beş model 2,17 ile 2,95 arasında token harcar. Altı model içinde Türkçe metnin İngilizce çevirisinden daha az token tuttuğu tek tokenizer da Bilge'ninki.",
        },
        {
          en: "This shows up in three places. Cost: where you pay per token, the same Turkish job is cheaper. Context: more Turkish documents fit in the same window; in our RAG test Bilge's prompt was 32–47% shorter than the others'. Speed: a model that writes fewer tokens for the same sentence finishes sooner.",
          tr: "Bu fark üç yerde görünür. Maliyet: token başına ödediğiniz her yerde aynı Türkçe iş daha ucuza gelir. Bağlam: aynı pencereye daha çok Türkçe belge sığar; RAG testimizde Bilge'nin istemi diğerlerinden %32–47 kısaydı. Hız: aynı cümleyi daha az tokenla yazan model işi daha erken bitirir.",
        },
      ],
      bars: turkishTokenBars,
      table: tokenTable,
    },
    {
      id: "turkish-text",
      title: { en: "Best at Turkish free text, last in English", tr: "Türkçe serbest metinde en üstte, İngilizcede en altta" },
      body: [
        {
          en: "We asked 30 open-ended questions in each language: science, practical knowledge, reasoning, Türkiye, general culture and writing. The answers were scored from 1 to 5 by a judge model (Claude Opus 5.5) that could not see which model had written them.",
          tr: "Her dilde 30 açık uçlu soru sorduk: bilim, pratik bilgi, akıl yürütme, Türkiye, genel kültür ve yazma. Cevapları, hangi modelin yazdığını görmeyen bir hakem model (Claude Opus 5.5) 1 ile 5 arasında puanladı.",
        },
        {
          en: "In Turkish, Bilge and Qwen3.5 share first place and the other four are clearly behind. The main reason the others lose points is repetition: the model repeats the same sentence until the answer runs out of room. In English the picture turns around and Bilge has the lowest score.",
          tr: "Türkçede Bilge ile Qwen3.5 ilk sırayı paylaşıyor, diğer dördü belirgin biçimde geride. Diğerlerinin puan kaybetmesinin başlıca nedeni tekrar: model aynı cümleyi cevap sınırı dolana kadar yineliyor. İngilizcede tablo tersine dönüyor ve en düşük puan Bilge'nin.",
        },
        {
          en: "A second blind reading of the same 360 answers agrees with the judge (correlation 0.91). Thirty questions is a small set, so differences below half a point should not be read as certain.",
          tr: "Aynı 360 cevabın ikinci bir kör okuması hakemle uyumlu (korelasyon 0,91). Otuz soru küçük bir settir; yarım puanın altındaki farklar kesin sayılmamalı.",
        },
      ],
      table: openEndedTable,
    },
    {
      id: "knowledge",
      title: { en: "Facts and math: Bilge is behind", tr: "Bilgi ve matematik: Bilge geride" },
      body: [
        {
          en: "On short factual questions answered from memory, Bilge is last in both languages. Standard exam-style benchmarks say the same. The widest gap is on TurkishMMLU, which is drawn from the Turkish high-school curriculum: Bilge answers 35.7% correctly, the best model 67.3%.",
          tr: "Ezberden cevaplanan kısa bilgi sorularında Bilge iki dilde de son sırada. Sınav tipi standart testler de aynı şeyi söylüyor. En büyük açık, Türkiye'deki lise müfredatından derlenen TurkishMMLU'da: Bilge soruların %35,7'sini, en iyi model %67,3'ünü doğru cevaplıyor.",
        },
        {
          en: "In math Bilge solves 56.4% of the Turkish problems, in the lower half of the group. It is the only model that does better in Turkish than in English; for the other five, Turkish is 6 to 17 points behind.",
          tr: "Matematikte Bilge Türkçe problemlerin %56,4'ünü çözüyor ve grubun alt yarısında. Türkçede İngilizceden daha iyi olan tek model o; diğer beşinde Türkçe 6–17 puan geride.",
        },
        {
          en: "We did not measure why. Bilge was trained from scratch, and the amount and mix of its training data is the most likely explanation.",
          tr: "Nedenini ölçmedik. Bilge sıfırdan eğitilmiş bir model; en olası açıklama eğitim verisinin hacmi ve bileşimi.",
        },
      ],
      table: knowledgeTable,
    },
    {
      id: "grounded",
      title: { en: "When the answer is in the text, the gap closes", tr: "Cevap metinde yazıyorsa fark kapanıyor" },
      body: [
        {
          en: "Most business use does not rely on what a model remembers; the model is handed the document and asked to answer from it. With the right passage in the prompt, the six models are close together in Turkish (F1 between 68.0 and 74.5).",
          tr: "Firmalardaki kullanımın çoğu modelin ezberine dayanmaz; modele belge verilir ve cevabı oradan bulması istenir. Doğru paragraf istemde verildiğinde altı model Türkçede birbirine yakın (F1 68,0 ile 74,5 arasında).",
        },
        {
          en: "In the RAG test the model first receives the three passages a search returned from 8,240 Turkish passages. Here Bilge is in the lower half in Turkish and last when the question is in English and the documents are in Turkish.",
          tr: "RAG testinde modele önce 8.240 Türkçe paragraf içinden aramanın getirdiği üç paragraf veriliyor. Burada Bilge Türkçe soruda alt yarıda; soru İngilizce, belgeler Türkçe olduğunda son sırada.",
        },
        {
          en: "The larger lesson is about search, not about the model. When the search did not bring the right passage, every model failed (F1 below 9 in Turkish). In a Turkish RAG system the first place to invest is retrieval quality.",
          tr: "Asıl ders modelle değil aramayla ilgili. Arama doğru paragrafı getirmediğinde bütün modeller başarısız oldu (Türkçede F1 9'un altında). Türkçe bir RAG sisteminde ilk yatırım yapılacak yer getirme kalitesidir.",
        },
      ],
      table: groundedTable,
    },
    {
      id: "language-gap",
      title: { en: "The other five lose 10 to 16 points in Turkish", tr: "Diğer beş model Türkçede 10–16 puan kaybediyor" },
      body: [
        {
          en: "Six of the standard benchmarks we ran exist with the same items in both languages: ARC-Challenge, PIQA, Belebele, XNLI, Global-MMLU and GSM8K. Averaged over them, Bilge scores the same in Turkish as in English. Every other model is 10 to 16 points worse in Turkish, on all six.",
          tr: "Koşturduğumuz standart testlerin altısı iki dilde de aynı maddelerle var: ARC-Challenge, PIQA, Belebele, XNLI, Global-MMLU ve GSM8K. Ortalamada Bilge Türkçede ve İngilizcede aynı puanı alıyor. Diğer bütün modeller Türkçede 10–16 puan daha kötü, altı testin altısında da.",
        },
        {
          en: "Read this both ways. Someone who works in Turkish loses quality and pays for more tokens with the other models, and does not with Bilge. But the balance comes from Bilge's lower English scores, not from a lead in Turkish: on the Turkish average it is still behind Qwen3.5, Ministral and Qwen3.",
          tr: "Bunu iki yönlü okumak gerekiyor. Türkçe çalışan biri diğer modellerde hem kaliteden kaybediyor hem daha çok token ödüyor; Bilge'de bu kayıp yok. Öte yandan denge, Bilge'nin Türkçede öne geçmesinden değil, İngilizcede geride kalmasından geliyor: Türkçe ortalamada hâlâ Qwen3.5, Ministral ve Qwen3'ün gerisinde.",
        },
        {
          en: "On Turkish commonsense tasks (PIQA, HellaSwag, XCOPA) Bilge is in the top two.",
          tr: "Türkçe sağduyu testlerinde (PIQA, HellaSwag, XCOPA) Bilge ilk iki model arasında.",
        },
      ],
      table: languageGapTable,
    },
    {
      id: "speed",
      title: { en: "Speed: count words, not tokens", tr: "Hız: token değil, kelime sayın" },
      body: [
        {
          en: "In tokens per second Bilge is in the middle of the group. But a reader waits for words. Because Bilge needs fewer tokens for a Turkish word, it writes 924 Turkish words per second under load, just behind Gemma-4-E4B and well ahead of the other four (435 to 618).",
          tr: "Token hızında Bilge grubun ortasında. Ama okuyan kişi kelimeyi bekler. Bilge bir Türkçe kelimeyi daha az tokenla yazdığı için yük altında saniyede 924 Türkçe kelime üretiyor; Gemma-4-E4B'nin hemen ardında ve diğer dört modelin (435–618) epey önünde.",
        },
        {
          en: "Word speed is derived: the measured token speed divided by the tokens each tokenizer needs per Turkish word. The figures hold for this GPU, this server software and full-precision weights.",
          tr: "Kelime hızı türetilmiş bir değer: ölçülen token hızının, her tokenizer'ın bir Türkçe kelime için harcadığı tokena bölümü. Rakamlar bu GPU, bu sunucu yazılımı ve nicemlenmemiş ağırlıklar için geçerli.",
        },
        {
          en: "Gemma-4-E4B is the fastest by a wide margin. Google counts 4.5 billion of its 7.5 billion parameters as “effective”, which fits its speed.",
          tr: "Gemma-4-E4B açık farkla en hızlı model. Google, 7,5 milyar parametresinin 4,5 milyarını “etkin” sayıyor; hızı bununla uyumlu.",
        },
      ],
      bars: turkishSpeedBars,
      table: speedTable,
    },
    {
      id: "which-model",
      title: { en: "Which model for which job", tr: "Hangi iş için hangi model" },
      body: [
        {
          en: "There is no single winner. The choice depends on the work, and these are base models: a company would use a version tuned for its own task.",
          tr: "Tek bir kazanan yok. Seçim yapılacak işe bağlı; üstelik bunlar temel modeller, bir firma kendi işi için ince ayarlanmış bir sürüm kullanır.",
        },
      ],
      table: whichModelTable,
    },
    {
      id: "how-to-use",
      title: { en: "If you use Bilge: seven suggestions from the measurements", tr: "Bilge'yi kullanacaksanız: ölçümlerden çıkan yedi öneri" },
      body: [
        {
          en: "These are not opinions; each follows from a number above. They apply to the base model.",
          tr: "Bunlar görüş değil; her biri yukarıdaki bir sayıdan çıkıyor. Temel model için geçerliler.",
        },
      ],
      list: [
        {
          en: "Do not rely on its memory; give it the document. From memory, 26.5% of Bilge's short Turkish answers were correct. With the right passage in the prompt, 87.5% were.",
          tr: "Bilgiyi ezberine bırakmayın, belgeyi verin. Ezberden sorulan kısa Türkçe sorularda Bilge'nin cevaplarının %26,5'i doğruydu. Doğru paragraf istemde verildiğinde bu oran %87,5 oldu.",
        },
        {
          en: "Fix the search first. When the right passage was retrieved, Bilge's F1 was 62.8; when it was not, below 9.",
          tr: "Önce aramayı düzeltin. Doğru paragraf getirildiğinde Bilge'nin F1 puanı 62,8; getirilmediğinde 9'un altında.",
        },
        {
          en: "Ask in the language of the documents. Over Turkish documents, 72.5% of the answers to Turkish questions were correct, against 66.0% when the same questions were asked in English.",
          tr: "Soruyu belgelerin diliyle sorun. Türkçe belgeler üzerinde Türkçe sorulan soruların %72,5'i doğru cevaplandı; aynı sorular İngilizce sorulduğunda %66,0'ı.",
        },
        {
          en: "Use the room the tokenizer gives you. The same Turkish prompt took 32–47% fewer tokens than with the other models, so more documents fit in one request.",
          tr: "Tokenizer'ın açtığı yeri kullanın. Aynı Türkçe istem diğer modellere göre %32–47 daha az token tuttu; tek istekte daha çok belge verebilirsiniz.",
        },
        {
          en: "Do not let it do the arithmetic. It solved 56% of the Turkish math problems. Where numbers matter, calculate outside the model or pick a model that is stronger at math.",
          tr: "Hesabı modele bırakmayın. Türkçe matematik problemlerinin %56'sını çözdü. Sayının önemli olduğu işte hesabı modelin dışında yapın ya da matematikte daha güçlü bir model seçin.",
        },
        {
          en: "Put a ceiling on answer length. In 6.7% of the open-ended Turkish answers Bilge kept repeating a sentence until it hit our 512-token limit. We ran every model without a repetition penalty; Bilge's own default settings include one (1.1), and with it this share may be different.",
          tr: "Cevap uzunluğuna üst sınır koyun. Açık uçlu Türkçe cevapların %6,7'sinde Bilge aynı cümleyi yineleyerek 512 tokenlık sınırımıza kadar yazdı. Biz bütün modelleri tekrar cezası olmadan çalıştırdık; Bilge'nin kendi varsayılan ayarında tekrar cezası (1,1) var ve o ayarla bu oran farklı olabilir.",
        },
        {
          en: "Choose another model for English work. Bilge was last on most of the English tests.",
          tr: "İngilizce işler için başka bir model seçin. Bilge İngilizce testlerin çoğunda son sıradaydı.",
        },
      ],
    },
    {
      id: "limits",
      title: { en: "What this measurement does not show", tr: "Bu ölçümün sınırları" },
      body: [
        {
          en: "We publish the limits with the results, so that the numbers are not read for more than they are.",
          tr: "Sayılar olduğundan fazlası gibi okunmasın diye sınırları da sonuçlarla birlikte yazıyoruz.",
        },
      ],
      list: [
        {
          en: "Base models with few-shot prompts only. Chat and instruction-tuned versions were not tested.",
          tr: "Yalnız temel modeller, az örnekli istemlerle. Sohbet ve talimat sürümleri ölçülmedi.",
        },
        {
          en: "One run per model with a fixed seed. A repeated run moved one score by about half a point.",
          tr: "Her model sabit tohumla bir kez koşturuldu. Tekrarlanan bir koşuda bir puan yaklaşık yarım puan oynadı.",
        },
        {
          en: "The same decoding for all six: the most likely word at every step, with each model's own default sampling settings switched off. A model may do better with the settings its publisher recommends.",
          tr: "Altı modelde de aynı kod çözme: her adımda en olası kelime; modellerin kendi varsayılan örnekleme ayarları kapalı. Bir model, yayıncısının önerdiği ayarlarla daha iyi sonuç verebilir.",
        },
        {
          en: "Several Turkish test sets are translations from English, which can pull Turkish scores down for every model.",
          tr: "Türkçe test setlerinin birkaçı İngilizceden çeviri; bu, bütün modellerde Türkçe puanları aşağı çekebilir.",
        },
        {
          en: "The open-ended set has 30 questions, written with AI assistance, and was scored by a model. No human rating was done.",
          tr: "Açık uçlu set 30 soru; sorular yapay zekâ yardımıyla hazırlandı ve cevapları bir model puanladı. İnsan değerlendirmesi yapılmadı.",
        },
        {
          en: "Our ARC-Challenge-TR scores are about ten points below those on BİLGEM's model card. The difference is the test setting: with 25 examples in the prompt and length-normalised scoring we get BİLGEM's numbers back (Qwen3 52.9 against 52.9 on the card, Bilge 54.9 against 54.4). Our tables keep the setting without examples, the same for all six models.",
          tr: "ARC-Challenge-TR puanlarımız BİLGEM'in model kartındaki değerlerin yaklaşık on puan altında. Fark test ayarından geliyor: istemde 25 örnekle ve uzunluğa göre normalize edilmiş puanlamayla BİLGEM'in değerlerini yeniden elde ediyoruz (Qwen3 52,9; kartta 52,9. Bilge 54,9; kartta 54,4). Tablolarımızda altı model için de aynı olan örneksiz ayarı koruduk.",
        },
        {
          en: "Code generation, long documents, multi-turn dialogue, tool use and safety behaviour were not measured.",
          tr: "Kod üretimi, uzun belgeler, çok turlu diyalog, araç kullanımı ve güvenlik davranışı ölçülmedi.",
        },
      ],
    },
    {
      id: "external-replication",
      title: { en: "An outside test: Bilge does not say “contradicted”", tr: "Dışarıdan bir test: Bilge “çelişiyor” demiyor" },
      body: [
        {
          en: "After publication Murat Güney Larranaga of KODA AI Research sent us a Turkish set of his own: 48 statements, each read against a short passage and answered with one of three labels (supported, contradicted, not enough evidence). He had tried it on a 4-bit build of Bilge. We ran it on the published weights of all six models.",
          tr: "Yayından sonra KODA AI Research'ten Murat Güney Larranaga kendi hazırladığı Türkçe bir seti gönderdi: her biri kısa bir metne göre okunan ve üç etiketten biriyle yanıtlanan 48 önerme (destekleniyor, çelişiyor, kanıt yetersiz). Seti Bilge'nin 4 bitlik bir sürümünde denemişti. Biz altı modelin de yayımlanan ağırlıklarında koşturduk.",
        },
        {
          en: "Bilge did not answer “contradicted” on any of the 16 statements that contradict their passage; it called all of them “not enough evidence”. It also never claimed support that was not in the text. Qwen3 recognised 12 of the 16. Bilge gave no “contradicted” answer on the 4-bit build either, so compression alone does not explain it.",
          tr: "Bilge, metniyle çelişen 16 önermenin hiçbirine “çelişiyor” demedi; hepsine “kanıt yetersiz” dedi. Metinde olmayan bir desteği de hiç öne sürmedi. Qwen3 16 çelişkinin 12'sini tanıdı. Bilge 4 bitlik sürümde de hiç “çelişiyor” dememişti; yani bunu yalnızca sıkıştırma açıklamıyor.",
        },
        {
          en: "The set is small and its items are not public, so it stays out of the tables above. Four of the six models did not stop at a one-label answer and cannot be scored under the set's strict rule. The scores, the method and the limits are on a separate page of the repository (linked under Sources).",
          tr: "Set küçük ve maddeleri herkese açık değil; bu yüzden yukarıdaki tablolara girmiyor. Altı modelin dördü tek etiketlik bir yanıtla durmadı; setin sıkı kuralıyla puanlanamıyorlar. Puanlar, yöntem ve sınırlar depoda ayrı bir sayfada (bağlantısı Kaynaklar'da).",
        },
      ],
    },
    {
      id: "open-data",
      title: { en: "Everything is open", tr: "Her şey açık" },
      body: [
        {
          en: "The code, every answer the models gave, the judge's verdicts and the scores are on GitHub (Huntay-Azer-Turk/bilge-llm-benchmark, linked under Sources). A fresh copy of the repository reproduces the summary file byte for byte. A fixed copy of the version behind this article is archived on Zenodo (DOI 10.5281/zenodo.25836110). If you find an error, open an issue with the file name and the item number.",
          tr: "Kodun tamamı, modellerin verdiği bütün cevaplar, hakem kararları ve puanlar GitHub'da (Huntay-Azer-Turk/bilge-llm-benchmark; bağlantısı Kaynaklar'da). Depo sıfırdan indirildiğinde özet dosyası bayt bayt aynı üretiliyor. Bu yazının dayandığı sürümün değişmeyen bir kopyası Zenodo'da arşivli (DOI 10.5281/zenodo.25836110). Hata bulursanız dosya adı ve madde numarasıyla bir kayıt açmanız yeterli.",
        },
      ],
    },
  ],
  dataset: {
    name: {
      en: "Bilge-9B-base and five open 8–9B base models in Turkish and English, December 2026",
      tr: "Bilge-9B-base ve beş açık 8–9B temel model, Türkçe ve İngilizce, Aralık 2026",
    },
    description: {
      en: "Tokens per word, closed-book QA, open-ended judge scores, GSM8K, context QA, RAG, standard benchmarks and throughput for six base language models measured on one GPU under identical settings.",
      tr: "Aynı GPU'da aynı ayarlarla ölçülen altı temel dil modeli için kelime başına token, kapalı kitap soru-cevap, açık uçlu hakem puanları, GSM8K, bağlamdan cevap, RAG, standart testler ve hız.",
    },
    csv: "/data/bilge-9b-base-benchmark-2026.csv",
    temporalCoverage: "2026-12-30/2026-12-31",
    country: null,
  },
  faq: [
    {
      id: "guide-bilge-own-server",
      question: { en: "Should we run Bilge on our own server?", tr: "Bilge'yi kendi sunucumuzda kullanmalı mıyız?" },
      answer: {
        en: "It depends on the work. If the job is mostly writing or rewriting Turkish text and cost or speed matters, Bilge is a strong candidate. If the job needs knowledge, reasoning or math, Qwen3.5 or Ministral scored higher. In every case these are base models; for a chat assistant you would need a tuned version and a test on your own documents.",
        tr: "Yapılacak işe bağlı. İş ağırlıklı olarak Türkçe metin yazmak ya da yeniden yazmaksa ve maliyet ya da hız önemliyse Bilge güçlü bir aday. İş bilgi, akıl yürütme ya da matematik gerektiriyorsa Qwen3.5 ve Ministral daha yüksek puan aldı. Her durumda bunlar temel modeller; bir sohbet asistanı için ince ayarlı bir sürüm ve kendi belgelerinizle bir deneme gerekir.",
      },
    },
    {
      id: "guide-bilge-chat-versions",
      question: { en: "Do these results hold for chat versions of the models?", tr: "Bu sonuçlar modellerin sohbet sürümleri için de geçerli mi?" },
      answer: {
        en: "No. We tested the base versions with few-shot prompts. What comes from the tokenizer (token cost, context use, words per second) stays the same in a tuned version; answer quality has to be measured again.",
        tr: "Hayır. Temel sürümleri az örnekli istemlerle ölçtük. Tokenizer'dan gelen farklar (token maliyeti, bağlam kullanımı, kelime hızı) ince ayarlı sürümde de aynı kalır; cevap kalitesinin ise yeniden ölçülmesi gerekir.",
      },
    },
    {
      id: "guide-bilge-independent",
      question: { en: "Is this study connected to TÜBİTAK or to any of the model publishers?", tr: "Bu çalışmanın TÜBİTAK ya da model yayıncılarıyla bir bağı var mı?" },
      answer: {
        en: "No. We ran it on our own machine at our own cost and nobody saw the results before publication.",
        tr: "Hayır. Ölçümü kendi makinemizde, kendi imkânımızla yaptık; sonuçları yayından önce kimse görmedi.",
      },
    },
    {
      id: "guide-bilge-use",
      question: { en: "May I use these figures in my article or presentation?", tr: "Bu rakamları yazımda ya da sunumumda kullanabilir miyim?" },
      answer: {
        en: "Yes, free of charge, also for commercial use. Name the source as “Huntay AzerTürk, 2026” and link to this page (CC BY 4.0 licence).",
        tr: "Evet, ücretsiz; ticari kullanım da dahil. Kaynağı “Huntay AzerTürk, 2026” diye yazıp bu sayfaya bağlantı vermeniz yeterli (CC BY 4.0 lisansı).",
      },
    },
  ],
  sources: [
    sources.bilgeBenchmarkRepo,
    sources.bilgeBenchmarkZenodo,
    sources.bilgeBenchmarkKodaReplication,
    sources.kodaBilgeReport,
    sources.bilgeModelCard,
    sources.lmEvaluationHarness,
    sources.vllm,
  ],
};
