
export type Provider =
  | "OpenAI"
  | "Anthropic"
  | "Google"
  | "Mistral"
  | "DeepSeek"
  | "Together AI";

export type ModelTier =
  | "Flagship"
  | "Upper Mid-tier"
  | "Mid-tier"
  | "Lower-cost"
  | "Third tier";

export interface ModelPricing {
  id: string;
  name: string;
  provider: Provider;
  tier: ModelTier;

  // USD per 1 million tokens
  inputPrice: number;
  outputPrice: number;

  // null means the price is not separately listed
  cacheReadPrice: number | null;
  cacheWritePrice: number | null;

  // 0.5 means 50% discount; null means not listed
  batchDiscount: number | null;

  // Optional DeepSeek peak-period pricing
  peakInputPrice?: number;
  peakOutputPrice?: number;
  peakCacheReadPrice?: number;
}

export const models: ModelPricing[] = [
  // OpenAI
  {
    id: "gpt-6.3-astra",
    name: "GPT-6.3 Astra",
    provider: "OpenAI",
    tier: "Flagship",
    inputPrice: 8,
    outputPrice: 40,
    cacheReadPrice: 0.4,
    cacheWritePrice: 10,
    batchDiscount: 0.5,
  },
  {
    id: "gpt-6.2-sol",
    name: "GPT-6.2 Sol",
    provider: "OpenAI",
    tier: "Upper Mid-tier",
    inputPrice: 2,
    outputPrice: 10,
    cacheReadPrice: 0.1,
    cacheWritePrice: 2.5,
    batchDiscount: 0.5,
  },
  {
    id: "gpt-6.1-terra",
    name: "GPT-6.1 Terra",
    provider: "OpenAI",
    tier: "Mid-tier",
    inputPrice: 1,
    outputPrice: 5,
    cacheReadPrice: 0.05,
    cacheWritePrice: 1.25,
    batchDiscount: 0.5,
  },
  {
    id: "gpt-6-luna",
    name: "GPT-6 Luna",
    provider: "OpenAI",
    tier: "Lower-cost",
    inputPrice: 0.1,
    outputPrice: 0.5,
    cacheReadPrice: 0.01,
    cacheWritePrice: 0.125,
    batchDiscount: 0.5,
  },

  // Anthropic
  {
    id: "claude-fable-5-2",
    name: "Claude Fable 5.2",
    provider: "Anthropic",
    tier: "Flagship",
    inputPrice: 8,
    outputPrice: 40,
    cacheReadPrice: 0.2,
    cacheWritePrice: 10,
    batchDiscount: 0.5,
  },
  {
    id: "claude-opus-5-6",
    name: "Claude Opus 5.6",
    provider: "Anthropic",
    tier: "Upper Mid-tier",
    inputPrice: 4,
    outputPrice: 20,
    cacheReadPrice: 0.2,
    cacheWritePrice: 5,
    batchDiscount: 0.5,
  },
  {
    id: "claude-sonnet-5-6",
    name: "Claude Sonnet 5.6",
    provider: "Anthropic",
    tier: "Mid-tier",
    inputPrice: 2,
    outputPrice: 10,
    cacheReadPrice: 0.1,
    cacheWritePrice: 2.5,
    batchDiscount: 0.5,
  },
  {
    id: "claude-haiku-5-5",
    name: "Claude Haiku 5.5",
    provider: "Anthropic",
    tier: "Lower-cost",
    inputPrice: 0.1,
    outputPrice: 0.5,
    cacheReadPrice: 0.01,
    cacheWritePrice: 0.125,
    batchDiscount: 0.5,
  },

  // Google Gemini
  {
    id: "gemini-3.1-pro-preview",
    name: "Gemini 3.1 Pro Preview",
    provider: "Google",
    tier: "Flagship",
    inputPrice: 2,
    outputPrice: 12,
    cacheReadPrice: 0.2,
    cacheWritePrice: null,
    batchDiscount: 0.5,
  },
  {
    id: "gemini-3.8-flash",
    name: "Gemini 3.8 Flash",
    provider: "Google",
    tier: "Mid-tier",
    inputPrice: 0.75,
    outputPrice: 3.75,
    cacheReadPrice: 0.075,
    cacheWritePrice: null,
    batchDiscount: 0.5,
  },
  {
    id: "gemini-3.1-flash-lite",
    name: "Gemini 3.1 Flash-Lite",
    provider: "Google",
    tier: "Lower-cost",
    inputPrice: 0.25,
    outputPrice: 1.5,
    cacheReadPrice: 0.025,
    cacheWritePrice: null,
    batchDiscount: 0.5,
  },

  // Mistral
  {
    id: "mistral-large-latest",
    name: "Mistral Large 4",
    provider: "Mistral",
    tier: "Flagship",
    inputPrice: 0.7,
    outputPrice: 2.1,
    cacheReadPrice: 0.07,
    cacheWritePrice: null,
    batchDiscount: 0.5,
  },
  {
    id: "mistral-5-flash-latest",
    name: "Mistral 5 Flash",
    provider: "Mistral",
    tier: "Mid-tier",
    inputPrice: 0.21,
    outputPrice: 0.6,
    cacheReadPrice: null,
    cacheWritePrice: null,
    batchDiscount: 0.5,
  },
  {
    id: "mistral-small-latest",
    name: "Mistral Small 4",
    provider: "Mistral",
    tier: "Mid-tier",
    inputPrice: 0.15,
    outputPrice: 0.6,
    cacheReadPrice: null,
    cacheWritePrice: null,
    batchDiscount: 0.5,
  },
  {
    id: "mistral-5-nano-latest",
    name: "Mistral 5 Nano",
    provider: "Mistral",
    tier: "Lower-cost",
    inputPrice: 0.105,
    outputPrice: 0.3,
    cacheReadPrice: null,
    cacheWritePrice: null,
    batchDiscount: 0.5,
  },
  {
    id: "ministral-3b-latest",
    name: "Ministral 3 (3B)",
    provider: "Mistral",
    tier: "Lower-cost",
    inputPrice: 0.1,
    outputPrice: 0.1,
    cacheReadPrice: null,
    cacheWritePrice: null,
    batchDiscount: 0.5,
  },

  // DeepSeek: off-peak standard rates
  {
    id: "deepseek-v4-pro",
    name: "DeepSeek V4-Pro",
    provider: "DeepSeek",
    tier: "Flagship",
    inputPrice: 0.66,
    outputPrice: 1.98,
    cacheReadPrice: 0.022,
    cacheWritePrice: null,
    batchDiscount: null,
    peakInputPrice: 1.32,
    peakOutputPrice: 3.96,
    peakCacheReadPrice: 0.044,
  },
  {
    id: "deepseek-flash",
    name: "DeepSeek V4.1 Flash",
    provider: "DeepSeek",
    tier: "Lower-cost",
    inputPrice: 0.15,
    outputPrice: 0.6,
    cacheReadPrice: 0.003,
    cacheWritePrice: null,
    batchDiscount: null,
    peakInputPrice: 0.3,
    peakOutputPrice: 1.2,
    peakCacheReadPrice: 0.006,
  },

  // Together AI
  {
    id: "zai-org/GLM-5.3",
    name: "GLM-5.3",
    provider: "Together AI",
    tier: "Flagship",
    inputPrice: 1.26,
    outputPrice: 3.96,
    cacheReadPrice: 0.234,
    cacheWritePrice: null,
    batchDiscount: null,
  },
  {
    id: "moonshotai/Kimi-K3.1-Pro",
    name: "Kimi K3.1 Pro",
    provider: "Together AI",
    tier: "Mid-tier",
    inputPrice: 2,
    outputPrice: 10,
    cacheReadPrice: 0.2,
    cacheWritePrice: null,
    batchDiscount: null,
  },
  {
    id: "zai-org/GLM-5.3-Flash",
    name: "GLM-5.3 Flash",
    provider: "Together AI",
    tier: "Lower-cost",
    inputPrice: 0.15,
    outputPrice: 0.5,
    cacheReadPrice: 0.03,
    cacheWritePrice: null,
    batchDiscount: null,
  },
];
