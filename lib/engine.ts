
import { models, type ModelPricing } from "./models";

export interface CacheOptions {
  repeatedPrefixShare: number;
  cacheReadPrice: number;
  cacheWritePrice: number;
}

export interface BatchOptions {
  batchShare: number;
  batchDiscount: number;
}

export interface ModelDowngradeOptions {
  downgradeShare: number;
  cheaperInputPrice: number;
  cheaperOutputPrice: number;
}

export interface RoutingOptions {
  routeShare: number;
  routedInputPrice: number;
  routedOutputPrice: number;
}

export interface DiscountOptions {
  discountRate: number;
}

export interface ModelCacheOptions {
  repeatedPrefixShare: number;
}

export interface ModelBatchOptions {
  batchShare: number;
}

export interface ModelDowngradeByIdOptions {
  downgradeShare: number;
  modelId: string;
}

export interface ModelRoutingByIdOptions {
  routeShare: number;
  modelId: string;
}

export interface ModelCostOptions {
  cache?: ModelCacheOptions;
  batch?: ModelBatchOptions;
  downgrade?: ModelDowngradeByIdOptions;
  routing?: ModelRoutingByIdOptions;
  discount?: DiscountOptions;
}

function getModel(modelId: string): ModelPricing {
  const model = models.find((item) => item.id === modelId);

  if (!model) {
    throw new Error(`Model not found: ${modelId}`);
  }

  return model;
}

export function monthlyCost(
  requests: number,
  inputTokens: number,
  outputTokens: number,
  inputPrice: number,
  outputPrice: number,
  cache?: CacheOptions,
  batch?: BatchOptions,
  downgrade?: ModelDowngradeOptions,
  routing?: RoutingOptions,
  discount?: DiscountOptions
): number {
  if (
    !Number.isFinite(requests) ||
    !Number.isFinite(inputTokens) ||
    !Number.isFinite(outputTokens) ||
    !Number.isFinite(inputPrice) ||
    !Number.isFinite(outputPrice) ||
    requests < 0 ||
    inputTokens < 0 ||
    outputTokens < 0 ||
    inputPrice < 0 ||
    outputPrice < 0
  ) {
    throw new Error(
      "Requests, tokens, and prices must be valid non-negative numbers."
    );
  }

  if (cache) {
    if (
      !Number.isFinite(cache.repeatedPrefixShare) ||
      cache.repeatedPrefixShare < 0 ||
      cache.repeatedPrefixShare > 1
    ) {
      throw new Error("Repeated prefix share must be between 0 and 1.");
    }

    if (
      !Number.isFinite(cache.cacheReadPrice) ||
      !Number.isFinite(cache.cacheWritePrice) ||
      cache.cacheReadPrice < 0 ||
      cache.cacheWritePrice < 0
    ) {
      throw new Error("Cache prices must be valid non-negative numbers.");
    }
  }

  if (batch) {
    if (
      !Number.isFinite(batch.batchShare) ||
      !Number.isFinite(batch.batchDiscount) ||
      batch.batchShare < 0 ||
      batch.batchShare > 1 ||
      batch.batchDiscount < 0 ||
      batch.batchDiscount > 1
    ) {
      throw new Error("Batch share and discount must be between 0 and 1.");
    }
  }

  if (downgrade) {
    if (
      !Number.isFinite(downgrade.downgradeShare) ||
      downgrade.downgradeShare < 0 ||
      downgrade.downgradeShare > 1
    ) {
      throw new Error("Downgrade share must be between 0 and 1.");
    }

    if (
      !Number.isFinite(downgrade.cheaperInputPrice) ||
      !Number.isFinite(downgrade.cheaperOutputPrice) ||
      downgrade.cheaperInputPrice < 0 ||
      downgrade.cheaperOutputPrice < 0
    ) {
      throw new Error("Model prices must be valid non-negative numbers.");
    }
  }

  if (routing) {
    if (
      !Number.isFinite(routing.routeShare) ||
      routing.routeShare < 0 ||
      routing.routeShare > 1
    ) {
      throw new Error("Route share must be between 0 and 1.");
    }

    if (
      !Number.isFinite(routing.routedInputPrice) ||
      !Number.isFinite(routing.routedOutputPrice) ||
      routing.routedInputPrice < 0 ||
      routing.routedOutputPrice < 0
    ) {
      throw new Error(
        "Routed model prices must be valid non-negative numbers."
      );
    }
  }

  if (discount) {
    if (
      !Number.isFinite(discount.discountRate) ||
      discount.discountRate < 0 ||
      discount.discountRate > 1
    ) {
      throw new Error("Discount rate must be between 0 and 1.");
    }
  }

  const calculateModelCost = (
    requestCount: number,
    currentInputPrice: number,
    currentOutputPrice: number
  ): number => {
    if (requestCount === 0) {
      return 0;
    }

    let inputCost: number;

    if (cache) {
      const cacheableTokens =
        inputTokens * cache.repeatedPrefixShare;

      const uncachedTokens = inputTokens - cacheableTokens;

      const uncachedInputCost =
        (requestCount * uncachedTokens * currentInputPrice) /
        1_000_000;

      const cacheWriteCost =
        (cacheableTokens * cache.cacheWritePrice) / 1_000_000;

      const cacheReadCost =
        (Math.max(requestCount - 1, 0) *
          cacheableTokens *
          cache.cacheReadPrice) /
        1_000_000;

      inputCost =
        uncachedInputCost + cacheWriteCost + cacheReadCost;
    } else {
      inputCost =
        (requestCount * inputTokens * currentInputPrice) /
        1_000_000;
    }

    const outputCost =
      (requestCount * outputTokens * currentOutputPrice) /
      1_000_000;

    return inputCost + outputCost;
  };

  const routedRequests = routing
    ? requests * routing.routeShare
    : 0;

  const remainingRequests = requests - routedRequests;
  const downgradeShare = downgrade?.downgradeShare ?? 0;

  const normalRequests =
    remainingRequests * (1 - downgradeShare);

  const cheaperRequests =
    remainingRequests * downgradeShare;

  let totalCost = calculateModelCost(
    normalRequests,
    inputPrice,
    outputPrice
  );

  if (downgrade) {
    totalCost += calculateModelCost(
      cheaperRequests,
      downgrade.cheaperInputPrice,
      downgrade.cheaperOutputPrice
    );
  }

  if (routing) {
    totalCost += calculateModelCost(
      routedRequests,
      routing.routedInputPrice,
      routing.routedOutputPrice
    );
  }

  if (batch) {
    totalCost *= 1 - batch.batchShare * batch.batchDiscount;
  }

  if (discount) {
    totalCost *= 1 - discount.discountRate;
  }

  return totalCost;
}

/**
 * Calculates monthly cost using model IDs from the pricing catalogue.
 * Prices are automatically retrieved from models.ts.
 */
export function monthlyModelCost(
  modelId: string,
  requests: number,
  inputTokens: number,
  outputTokens: number,
  options: ModelCostOptions = {}
): number {
  const selectedModel = getModel(modelId);

  let cacheOptions: CacheOptions | undefined;
  let batchOptions: BatchOptions | undefined;
  let downgradeOptions: ModelDowngradeOptions | undefined;
  let routingOptions: RoutingOptions | undefined;

  if (options.cache) {
    if (
      selectedModel.cacheReadPrice === null ||
      selectedModel.cacheWritePrice === null
    ) {
      throw new Error(
        `Caching prices are not fully listed for ${selectedModel.name}.`
      );
    }

    cacheOptions = {
      repeatedPrefixShare: options.cache.repeatedPrefixShare,
      cacheReadPrice: selectedModel.cacheReadPrice,
      cacheWritePrice: selectedModel.cacheWritePrice,
    };
  }

  if (options.batch) {
    if (selectedModel.batchDiscount === null) {
      throw new Error(
        `Batch discount is not listed for ${selectedModel.name}.`
      );
    }

    batchOptions = {
      batchShare: options.batch.batchShare,
      batchDiscount: selectedModel.batchDiscount,
    };
  }

  if (options.downgrade) {
    const cheaperModel = getModel(options.downgrade.modelId);

    downgradeOptions = {
      downgradeShare: options.downgrade.downgradeShare,
      cheaperInputPrice: cheaperModel.inputPrice,
      cheaperOutputPrice: cheaperModel.outputPrice,
    };
  }

  if (options.routing) {
    const routedModel = getModel(options.routing.modelId);

    routingOptions = {
      routeShare: options.routing.routeShare,
      routedInputPrice: routedModel.inputPrice,
      routedOutputPrice: routedModel.outputPrice,
    };
  }

  return monthlyCost(
    requests,
    inputTokens,
    outputTokens,
    selectedModel.inputPrice,
    selectedModel.outputPrice,
    cacheOptions,
    batchOptions,
    downgradeOptions,
    routingOptions,
    options.discount
  );
}
