import type { GuideBars, GuideTable } from "../guides/types";
import type { Localized } from "../types";
import { formatNumber } from "@/lib/number-format";

/**
 * Bilge-9B-base ve eşdeğer beş açık temel modelin 30–31 Aralık 2026 ölçümü.
 * Sayıların kaynağı: github.com/Huntay-Azer-Turk/bilge-llm-benchmark, results/summary.json.
 * Rehberdeki grafikler ve tablolar buradan çizilir; cümlelerin içindeki sayılar elle yazılıdır,
 * ölçüm yenilenirse onlar da değişir. İndirilen dosya: public/data/bilge-9b-base-benchmark-2026.csv.
 */
type Lang = "en" | "tr";
type Pair = { tr: number; en: number };

type ModelResult = {
  name: string;
  publisher: string;
  parameters: Localized;
  /** Kelime başına token (XQuAD paragrafları) ve aynı metnin Türkçe / İngilizce token oranı */
  tokensPerWord: Pair;
  turkishToEnglishTokens: number;
  /** MKQA, 500 soru, F1 */
  closedBook: Pair;
  /** 30 açık uçlu soru, kör hakem puanı (1–5) */
  openEnded: Pair;
  /** GSM8K, 1.319 problem, doğruluk % */
  math: Pair;
  /** XQuAD, doğru paragraf istemde, F1 */
  context: Pair;
  /** Türkçe belgeler üzerinde RAG, F1; `en`: soru İngilizce */
  rag: Pair;
  /** İki dilde de aynı maddelerle sorulan altı standart görevin ortalama doğruluğu % */
  parallelBenchmarks: Pair;
  /** Aynı altı görevde Türkçe eksi İngilizce; yuvarlanmamış puanlardan hesaplanmıştır */
  parallelGap: number;
  /** 32 eş zamanlı istekte token/sn ve Türkçe kelime/sn */
  tokensPerSecond: number;
  turkishWordsPerSecond: number;
};

export const benchmarkModels: ModelResult[] = [
  {
    name: "Bilge-9B-base",
    publisher: "TÜBİTAK BİLGEM",
    parameters: { en: "9.0 billion", tr: "9,0 milyar" },
    tokensPerWord: { tr: 1.463, en: 1.282 },
    turkishToEnglishTokens: 0.934,
    closedBook: { tr: 27.9, en: 29.6 },
    openEnded: { tr: 3.47, en: 3.27 },
    math: { tr: 56.4, en: 48.4 },
    context: { tr: 69.3, en: 80.6 },
    rag: { tr: 57.3, en: 46.3 },
    parallelBenchmarks: { tr: 56.5, en: 57.1 },
    parallelGap: -0.7,
    tokensPerSecond: 1352,
    turkishWordsPerSecond: 924,
  },
  {
    name: "Qwen3.5-9B-Base",
    publisher: "Alibaba Cloud",
    parameters: { en: "9.2 billion", tr: "9,2 milyar" },
    tokensPerWord: { tr: 2.285, en: 1.354 },
    turkishToEnglishTokens: 1.381,
    closedBook: { tr: 31.0, en: 38.4 },
    openEnded: { tr: 3.43, en: 4.2 },
    math: { tr: 75.4, en: 87.5 },
    context: { tr: 74.5, en: 80.2 },
    rag: { tr: 65.0, en: 64.0 },
    parallelBenchmarks: { tr: 62.7, en: 72.9 },
    parallelGap: -10.3,
    tokensPerSecond: 995,
    turkishWordsPerSecond: 435,
  },
  {
    name: "Ministral-3-8B-Base",
    publisher: "Mistral AI",
    parameters: { en: "8.5 billion", tr: "8,5 milyar" },
    tokensPerWord: { tr: 2.335, en: 1.357 },
    turkishToEnglishTokens: 1.408,
    closedBook: { tr: 37.1, en: 44.9 },
    openEnded: { tr: 2.9, en: 3.9 },
    math: { tr: 70.2, en: 78.8 },
    context: { tr: 71.5, en: 83.6 },
    rag: { tr: 59.9, en: 59.1 },
    parallelBenchmarks: { tr: 61.9, en: 72.3 },
    parallelGap: -10.4,
    tokensPerSecond: 1442,
    turkishWordsPerSecond: 618,
  },
  {
    name: "Qwen3-8B-Base",
    publisher: "Alibaba Cloud",
    parameters: { en: "8.2 billion", tr: "8,2 milyar" },
    tokensPerWord: { tr: 2.572, en: 1.36 },
    turkishToEnglishTokens: 1.548,
    closedBook: { tr: 32.5, en: 43.7 },
    openEnded: { tr: 2.73, en: 3.97 },
    math: { tr: 74.4, en: 84.8 },
    context: { tr: 73.7, en: 83.7 },
    rag: { tr: 62.4, en: 52.0 },
    parallelBenchmarks: { tr: 59.6, en: 71.6 },
    parallelGap: -12.0,
    tokensPerSecond: 1463,
    turkishWordsPerSecond: 569,
  },
  {
    name: "Gemma-4-E4B",
    publisher: "Google DeepMind",
    parameters: { en: "7.5 billion", tr: "7,5 milyar" },
    tokensPerWord: { tr: 2.166, en: 1.327 },
    turkishToEnglishTokens: 1.336,
    closedBook: { tr: 36.1, en: 42.8 },
    openEnded: { tr: 2.63, en: 3.37 },
    math: { tr: 48.1, en: 54.0 },
    context: { tr: 68.0, en: 83.3 },
    rag: { tr: 58.4, en: 58.9 },
    parallelBenchmarks: { tr: 55.1, en: 65.5 },
    parallelGap: -10.3,
    tokensPerSecond: 2163,
    turkishWordsPerSecond: 999,
  },
  {
    name: "Granite-4.1-8B-base",
    publisher: "IBM",
    parameters: { en: "8.4 billion", tr: "8,4 milyar" },
    tokensPerWord: { tr: 2.951, en: 1.315 },
    turkishToEnglishTokens: 1.837,
    closedBook: { tr: 33.1, en: 54.0 },
    openEnded: { tr: 1.83, en: 4.07 },
    math: { tr: 58.1, en: 75.5 },
    context: { tr: 68.1, en: 86.7 },
    rag: { tr: 56.2, en: 51.3 },
    parallelBenchmarks: { tr: 48.0, en: 63.9 },
    parallelGap: -15.8,
    tokensPerSecond: 1320,
    turkishWordsPerSecond: 447,
  },
];

const both = (format: (lang: Lang) => string): Localized => ({ en: format("en"), tr: format("tr") });
const same = (text: string): Localized => ({ en: text, tr: text });

/** Sabit ondalık basamaklı sayı: 3,47 ve 3,90 aynı genişlikte yazılır. */
const fixed = (value: number, digits: number): Localized =>
  both((lang) =>
    new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-GB", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value),
  );

const whole = (value: number): Localized => both((lang) => formatNumber(Math.round(value), lang));

/** Artı ya da eksi işaretiyle fark; eksi için tipografik eksi kullanılır. */
const signed = (value: number): Localized => {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  const size = fixed(Math.abs(value), 1);
  return { en: `${sign}${size.en}`, tr: `${sign}${size.tr}` };
};

const MODEL_COLUMN: Localized = same("Model");
const TURKISH: Localized = { en: "Turkish", tr: "Türkçe" };
const ENGLISH: Localized = { en: "English", tr: "İngilizce" };

const SUBJECT = "Bilge-9B-base";
/** Model tablolarının ortak görünümü: Bilge'nin satırı vurgulu, model adları tek satırda. */
const modelRows = { emphasisRow: SUBJECT, rowTitlesOnOneLine: true } as const;

const sortedBy = (value: (model: ModelResult) => number, descending = true) =>
  [...benchmarkModels].sort((a, b) => (descending ? value(b) - value(a) : value(a) - value(b)));

export const modelsTable: GuideTable = {
  caption: { en: "The six models", tr: "Altı model" },
  columns: [MODEL_COLUMN, { en: "Publisher", tr: "Yayıncı" }, { en: "Parameters", tr: "Parametre" }],
  rows: benchmarkModels.map((model) => [same(model.name), same(model.publisher), model.parameters]),
  textColumns: [1, 2],
  ...modelRows,
};

export const turkishTokenBars: GuideBars = {
  caption: {
    en: "Tokens needed for 100 Turkish words (fewer is cheaper and faster)",
    tr: "100 Türkçe kelime için gereken token (az olan daha ucuz ve daha hızlı)",
  },
  rows: sortedBy((model) => model.tokensPerWord.tr, false).map((model) => ({
    label: same(model.name),
    value: Math.round(model.tokensPerWord.tr * 100),
    emphasis: model.name === SUBJECT,
  })),
};

export const tokenTable: GuideTable = {
  caption: {
    en: "Tokens per 100 words, and the Turkish text measured against its English translation",
    tr: "100 kelime başına token ve Türkçe metnin İngilizce çevirisine oranı",
  },
  columns: [
    MODEL_COLUMN,
    { en: "100 Turkish words", tr: "100 Türkçe kelime" },
    { en: "100 English words", tr: "100 İngilizce kelime" },
    { en: "Turkish text ÷ English text", tr: "Türkçe metin ÷ İngilizce metin" },
  ],
  rows: sortedBy((model) => model.tokensPerWord.tr, false).map((model) => [
    same(model.name),
    whole(model.tokensPerWord.tr * 100),
    whole(model.tokensPerWord.en * 100),
    fixed(model.turkishToEnglishTokens, 2),
  ]),
  ...modelRows,
};

export const openEndedTable: GuideTable = {
  caption: {
    en: "Open-ended questions, blind judge score from 1 to 5 (30 questions per language)",
    tr: "Açık uçlu sorular, kör hakem puanı, 1–5 (dil başına 30 soru)",
  },
  columns: [MODEL_COLUMN, TURKISH, ENGLISH],
  rows: sortedBy((model) => model.openEnded.tr).map((model) => [same(model.name), fixed(model.openEnded.tr, 2), fixed(model.openEnded.en, 2)]),
  ...modelRows,
};

export const knowledgeTable: GuideTable = {
  caption: {
    en: "Facts from memory (MKQA, F1) and math (GSM8K, % solved)",
    tr: "Ezberden bilgi (MKQA, F1) ve matematik (GSM8K, çözülen %)",
  },
  columns: [
    MODEL_COLUMN,
    { en: "Facts, Turkish", tr: "Bilgi, Türkçe" },
    { en: "Facts, English", tr: "Bilgi, İngilizce" },
    { en: "Math, Turkish", tr: "Matematik, Türkçe" },
    { en: "Math, English", tr: "Matematik, İngilizce" },
  ],
  rows: sortedBy((model) => model.math.tr).map((model) => [
    same(model.name),
    fixed(model.closedBook.tr, 1),
    fixed(model.closedBook.en, 1),
    fixed(model.math.tr, 1),
    fixed(model.math.en, 1),
  ]),
  ...modelRows,
};

export const groundedTable: GuideTable = {
  caption: {
    en: "Answering from given text (F1): the right passage in the prompt, and RAG over 8,240 Turkish passages",
    tr: "Verilen metinden cevap (F1): doğru paragraf istemde ve 8.240 Türkçe paragraf üzerinde RAG",
  },
  columns: [
    MODEL_COLUMN,
    { en: "Passage given, Turkish", tr: "Paragraf verili, Türkçe" },
    { en: "Passage given, English", tr: "Paragraf verili, İngilizce" },
    { en: "RAG, Turkish question", tr: "RAG, Türkçe soru" },
    { en: "RAG, English question", tr: "RAG, İngilizce soru" },
  ],
  rows: sortedBy((model) => model.rag.tr).map((model) => [
    same(model.name),
    fixed(model.context.tr, 1),
    fixed(model.context.en, 1),
    fixed(model.rag.tr, 1),
    fixed(model.rag.en, 1),
  ]),
  ...modelRows,
};

export const languageGapTable: GuideTable = {
  caption: {
    en: "Six standard benchmarks asked with the same items in both languages, average accuracy (%)",
    tr: "İki dilde aynı maddelerle sorulan altı standart test, ortalama doğruluk (%)",
  },
  columns: [MODEL_COLUMN, TURKISH, ENGLISH, { en: "Turkish minus English", tr: "Türkçe eksi İngilizce" }],
  rows: sortedBy((model) => model.parallelGap).map((model) => [
    same(model.name),
    fixed(model.parallelBenchmarks.tr, 1),
    fixed(model.parallelBenchmarks.en, 1),
    signed(model.parallelGap),
  ]),
  ...modelRows,
};

export const turkishSpeedBars: GuideBars = {
  caption: {
    en: "Turkish words written per second, 32 requests at once on one RTX 6000 Ada",
    tr: "Saniyede yazılan Türkçe kelime, tek RTX 6000 Ada üzerinde 32 eş zamanlı istek",
  },
  rows: sortedBy((model) => model.turkishWordsPerSecond).map((model) => ({
    label: same(model.name),
    value: model.turkishWordsPerSecond,
    emphasis: model.name === SUBJECT,
  })),
};

export const speedTable: GuideTable = {
  caption: { en: "Speed at 32 requests at once", tr: "32 eş zamanlı istekte hız" },
  columns: [MODEL_COLUMN, { en: "Tokens per second", tr: "Token/saniye" }, { en: "Turkish words per second", tr: "Türkçe kelime/saniye" }],
  rows: sortedBy((model) => model.turkishWordsPerSecond).map((model) => [
    same(model.name),
    whole(model.tokensPerSecond),
    whole(model.turkishWordsPerSecond),
  ]),
  ...modelRows,
};
