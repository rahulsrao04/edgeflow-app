// EdgeFlow skill-based scoring — calibrated to actual level stock data

export interface AnalysisSection {
  title: string;
  color: 'green' | 'yellow' | 'red';
  icon: '✓' | '△' | '✗';
  verdict: string;
  whatHappened: string;
  whyItMatters: string;
  whatToDoInstead: string;
  scoreImpact: string;
}

export interface Analysis {
  sections: AnalysisSection[];
  overallVerdict: string;
  retryFocus: string;
  attemptNumber?: number;
  improvementNote?: string;
  hintCard?: { title: string; body: string; reelId?: string };
}

export interface ScoreBreakdownItem {
  label: string;
  score: number;
  max: number;
}

export const PASS_THRESHOLD = 65;

export const LEVEL_PRICES = {
  1: [116.50, 121.10, 115.75, 108.86, 119.26, 118.64, 119.26, 113.85, 119.05, 123.75, 121.78, 128.23, 132.69, 129.41, 128.98, 127.14, 143.16, 134.14, 136.76, 133.19, 120.96, 127.79, 121.09, 125.12, 122.15, 127.90, 133.00, 134.43, 133.11, 134.84, 132.54, 125.41, 125.43, 124.61, 125.28, 124.28, 127.35, 130.46, 132.30, 136.96],
  2: [130.28, 135.94, 135.87, 141.11, 144.29, 154.65, 153.20, 148.48, 147.92, 151.03, 152.59, 157.65, 157.65, 165.79, 165.21, 166.47, 169.68, 177.57, 173.57, 172.57, 174.20, 177.30, 179.58, 183.31, 185.01, 189.25, 190.54],
  3: [249.44, 222.04, 207.28, 212.41, 227.54, 197.08, 190.76, 167.87, 182.92, 173.00, 156.80, 123.15, 119.18, 123.22, 131.49, 131.93, 143.75, 160.27, 189.98, 196.81, 196.35, 185.97, 172.93, 172.12, 185.38, 194.21, 207.46],
  4: [84.00, 90.48, 94.47, 97.00, 103.39, 112.91, 103.01, 97.43, 103.48, 96.10, 103.29, 102.28, 105.45, 103.17, 105.87, 108.47, 105.88, 108.84, 114.28, 122.03, 124.25, 130.53, 127.12, 129.21, 130.96, 134.75, 133.68, 135.87, 136.62, 138.23, 133.68, 139.91, 138.23, 133.09, 133.27, 138.01, 133.73, 131.69, 127.12, 127.12],
  5: [323.00, 287.11, 220.18, 208.94, 203.85, 193.54, 209.04, 220.57, 233.69, 222.36, 205.73, 196.64, 169.27, 188.63, 198.18, 191.74, 176.22, 193.86, 178.75, 159.86, 155.86, 153.54, 158.48, 155.69, 169.27, 160.60, 169.32, 177.42, 187.48, 170.11, 160.22, 153.56, 144.04, 137.96, 131.90, 127.97, 126.47, 127.97, 88.09],
  6: [213.02, 228.54, 227.07, 232.13, 224.97, 224.05, 241.68, 245.17, 255.14, 249.42, 243.62, 238.49, 239.82, 223.89, 232.90, 235.77, 240.35, 252.75, 267.56, 265.07, 252.26, 248.58, 255.47, 276.20, 275.87, 288.30, 287.18, 307.26, 285.76, 304.21, 303.56, 308.66, 318.49, 316.82, 328.39, 334.21, 340.54, 340.86, 330.11, 337.21, 351.47, 345.24, 337.99, 328.66, 316.02, 307.00, 316.49, 328.19],
  7: [412.00, 428.38, 426.41, 411.64, 392.86, 394.22, 386.26, 374.42, 357.33, 365.88, 352.52, 364.50, 374.78, 384.52, 372.00, 390.94, 397.82, 394.33, 385.83, 393.91, 375.55, 382.41, 380.33, 388.22, 390.59, 399.14, 411.74, 412.35, 409.97, 397.38, 396.44, 390.60, 396.98, 403.84, 411.58, 410.59, 413.07, 414.09, 407.55, 415.00],
} as const;

export type Level1Score = {
  total: number;
  patienceScore: number;
  entryScore: number;
  exitScore: number;
  profitScore: number;
  passed: boolean;
  soldDuringPullback: boolean;
  holdRatio: number;
  actualProfit: string;
  optimalProfit: string;
};

export type Level2Score = {
  total: number;
  trendScore: number;
  directionScore: number;
  entryScore: number;
  profitScore: number;
  passed: boolean;
  identifiedCorrectly: boolean;
  trendAnswer: 'uptrend' | 'downtrend' | null;
  actualProfit: string;
  optimalProfit: string;
  buyIndex: number;
  sellIndex: number;
};

export type Level3Score = {
  total: number;
  disciplineScore: number;
  entryScore: number;
  exitScore: number;
  profitScore: number;
  passed: boolean;
  enteredDuringDowntrend: boolean;
  attemptedEarlyBuy: boolean;
  buyIndex: number;
  sellIndex: number;
  actualProfit: string;
  optimalProfit: string;
};

export type Level4Trade = {
  buyIndex: number;
  sellIndex: number;
  buyPrice: number;
  sellPrice: number;
  profit: number;
};

export type Level4Score = {
  total: number;
  selectivityScore: number;
  decisionScore: number;
  executionScore: number;
  portfolioScore: number;
  passed: boolean;
  tradedB: boolean;
  tradedA: boolean;
  tradedC: boolean;
  trades: Level4Trade[];
  totalProfitPct: string;
};

export type Level5Trade = {
  buyIndex: number;
  sellIndex: number;
  profit: number;
  positionPct: number;
  stopUsed: boolean;
  stopChoice?: string;
};

export type Level5Score = {
  total: number;
  survivalScore: number;
  positionScore: number;
  stopScore: number;
  tradeCountScore: number;
  passed: boolean;
  portfolioRatio: number;
  finalPortfolio: number;
  positionChoice: string;
  usedStopLoss: boolean;
  trades: Level5Trade[];
};

export type Level6Trade = {
  buyIndex: number;
  sellIndex: number;
  profit: number;
  checklistTime: number;
  heldPastTarget: boolean;
  stopTriggered?: boolean;
  targetPct?: number;
  stopUsed?: boolean;
};

export type Level6Score = {
  total: number;
  checklistScore: number;
  targetScore: number;
  riskScore: number;
  consistencyScore: number;
  passed: boolean;
  trades: Level6Trade[];
  finalPortfolio: number;
  portfolioRatio: number;
};

export type Level7Trade = {
  buyIndex: number;
  sellIndex: number;
  profit: number;
  condition?: string;
  positionPct: number;
  checklistTime: number;
  stopUsed?: boolean;
  stopTriggered?: boolean;
  heldPastTarget?: boolean;
};

export type Level7Score = {
  total: number;
  trendScore: number;
  adaptiveScore: number;
  strategyScore: number;
  portfolioScore: number;
  passed: boolean;
  finalPortfolio: number;
  portfolioRatio: number;
  trades: Level7Trade[];
  trendCorrect: boolean;
  tradedDuringDowntrend: boolean;
  tradedDuringSideways: boolean;
};

export type AnyLevelScore =
  | Level1Score
  | Level2Score
  | Level3Score
  | Level4Score
  | Level5Score
  | Level6Score
  | Level7Score;

export function getScoreTier(score: number, level: number): { label: string; color: string } {
  if (score >= 90) return { label: 'Elite execution. Rare.', color: '#FFD700' };
  if (score >= 80) return { label: 'You think like a trader.', color: '#00ff88' };
  if (score >= 70) return { label: 'Solid. Sharpen your edges.', color: '#00ff88' };
  if (score >= 65) return { label: 'Passed. But there\'s room.', color: '#00ff88' };
  if (score >= 55) return { label: 'Close. One thing is holding you back.', color: '#FFD700' };
  if (score >= 40) return { label: 'You understand the concept. The execution needs work.', color: '#FFD700' };
  if (score >= 25) return { label: 'The lesson isn\'t landing yet. Read the analysis carefully.', color: 'rgba(255,80,80,0.9)' };
  return { label: 'Start from the reels. The foundation needs rebuilding.', color: 'rgba(255,80,80,0.9)' };
}

export function getBreakdownColor(score: number, max: number): 'green' | 'yellow' | 'red' {
  const ratio = score / max;
  if (ratio >= 0.75) return 'green';
  if (ratio >= 0.45) return 'yellow';
  return 'red';
}

export function calculateLevel1Score(
  buyIndex: number,
  sellIndex: number,
  buyPrice: number,
  sellPrice: number,
): Level1Score {
  const PRICES = LEVEL_PRICES[1];
  const PULLBACK_INDICES = [7, 20, 31];
  let patienceScore = 40;

  const soldDuringPullback = PULLBACK_INDICES.some(
    (dipIdx) => sellIndex >= dipIdx - 1 && sellIndex <= dipIdx + 2,
  );
  if (soldDuringPullback) patienceScore -= 30;

  const holdDuration = sellIndex - buyIndex;
  const totalPeriod = Math.max(1, 39 - buyIndex);
  const holdRatio = holdDuration / totalPeriod;
  if (holdRatio < 0.3) patienceScore -= 20;
  else if (holdRatio < 0.5) patienceScore -= 10;
  else if (holdRatio < 0.7) patienceScore -= 5;
  patienceScore = Math.max(0, patienceScore);

  const allTimeLow = Math.min(...PRICES);
  const allTimeHigh = Math.max(...PRICES);
  const priceRange = allTimeHigh - allTimeLow;
  const entryPositionInRange = (buyPrice - allTimeLow) / priceRange;

  let entryScore = 0;
  if (entryPositionInRange <= 0.2) entryScore = 25;
  else if (entryPositionInRange <= 0.35) entryScore = 20;
  else if (entryPositionInRange <= 0.5) entryScore = 14;
  else if (entryPositionInRange <= 0.65) entryScore = 7;
  else entryScore = 2;

  const priceAtExit = PRICES[sellIndex] ?? sellPrice;
  const exitPositionInRange = (priceAtExit - allTimeLow) / priceRange;
  let exitScore = 0;
  if (exitPositionInRange >= 0.85) exitScore = 20;
  else if (exitPositionInRange >= 0.7) exitScore = 15;
  else if (exitPositionInRange >= 0.55) exitScore = 9;
  else if (exitPositionInRange >= 0.4) exitScore = 4;
  else exitScore = 1;

  const OPTIMAL_BUY = 108.86;
  const OPTIMAL_SELL = 136.96;
  const optimalProfit = ((OPTIMAL_SELL - OPTIMAL_BUY) / OPTIMAL_BUY) * 100;
  const actualProfit = ((sellPrice - buyPrice) / buyPrice) * 100;
  const profitRatio = Math.max(0, actualProfit) / optimalProfit;

  let profitScore = 0;
  if (!soldDuringPullback) {
    if (profitRatio >= 0.75) profitScore = 15;
    else if (profitRatio >= 0.5) profitScore = 10;
    else if (profitRatio >= 0.25) profitScore = 5;
    else profitScore = 2;
  } else {
    profitScore = 2;
  }

  const total = patienceScore + entryScore + exitScore + profitScore;
  return {
    total: Math.min(100, total),
    patienceScore,
    entryScore,
    exitScore,
    profitScore,
    passed: total >= PASS_THRESHOLD,
    soldDuringPullback,
    holdRatio,
    actualProfit: actualProfit.toFixed(1),
    optimalProfit: optimalProfit.toFixed(1),
  };
}

export function calculateLevel2Score(
  buyIndex: number,
  sellIndex: number,
  buyPrice: number,
  sellPrice: number,
  trendAnswer: 'uptrend' | 'downtrend' | null,
): Level2Score {
  const identifiedCorrectly = trendAnswer === 'uptrend';
  let trendScore = identifiedCorrectly ? 35 : 0;

  let directionScore = 20;
  if (!identifiedCorrectly && trendAnswer !== null) directionScore = 5;

  const PULLBACK_ZONE_START = 6;
  const PULLBACK_ZONE_END = 9;
  const LATE_ENTRY_THRESHOLD = 14;
  let entryScore = 0;
  if (buyIndex >= PULLBACK_ZONE_START && buyIndex <= PULLBACK_ZONE_END) entryScore = 25;
  else if (buyIndex < PULLBACK_ZONE_START) entryScore = 18;
  else if (buyIndex <= PULLBACK_ZONE_END + 3) entryScore = 15;
  else if (buyIndex <= LATE_ENTRY_THRESHOLD) entryScore = 8;
  else entryScore = 2;

  const OPTIMAL_BUY = 148.48;
  const OPTIMAL_SELL = 190.54;
  const optimalProfit = ((OPTIMAL_SELL - OPTIMAL_BUY) / OPTIMAL_BUY) * 100;
  const actualProfit = ((sellPrice - buyPrice) / buyPrice) * 100;
  const profitRatio = Math.max(0, actualProfit) / optimalProfit;

  let profitScore = 0;
  if (profitRatio >= 0.7) profitScore = 20;
  else if (profitRatio >= 0.5) profitScore = 14;
  else if (profitRatio >= 0.3) profitScore = 8;
  else if (profitRatio >= 0.1) profitScore = 3;

  const total = trendScore + directionScore + entryScore + profitScore;
  return {
    total: Math.min(100, total),
    trendScore,
    directionScore,
    entryScore,
    profitScore,
    passed: total >= PASS_THRESHOLD,
    identifiedCorrectly,
    trendAnswer,
    actualProfit: actualProfit.toFixed(1),
    optimalProfit: optimalProfit.toFixed(1),
    buyIndex,
    sellIndex,
  };
}

export function calculateLevel3Score(
  buyIndex: number,
  sellIndex: number,
  buyPrice: number,
  sellPrice: number,
  attemptedEarlyBuy: boolean,
): Level3Score {
  let disciplineScore = 0;
  if (buyIndex <= 11) disciplineScore = 0;
  else if (buyIndex >= 12 && buyIndex <= 16) {
    disciplineScore = attemptedEarlyBuy ? 30 : 40;
  } else if (buyIndex >= 17 && buyIndex <= 21) disciplineScore = 25;
  else disciplineScore = 10;

  let entryScore = 0;
  if (buyIndex >= 12 && buyIndex <= 13) entryScore = 25;
  else if (buyIndex >= 14 && buyIndex <= 16) entryScore = 20;
  else if (buyIndex >= 17 && buyIndex <= 20) entryScore = 12;
  else if (buyIndex <= 11) entryScore = Math.round(5 * (1 - buyIndex / 11));
  else entryScore = 4;

  const sellPriceVal = sellPrice;
  const priceRange = 207.46 - 119.18;
  const exitPositionInRecovery = (sellPriceVal - 119.18) / priceRange;
  let exitScore = 0;
  if (buyIndex > 11) {
    if (exitPositionInRecovery >= 0.8) exitScore = 20;
    else if (exitPositionInRecovery >= 0.6) exitScore = 14;
    else if (exitPositionInRecovery >= 0.4) exitScore = 8;
    else exitScore = 3;
  } else {
    const actualProfit = ((sellPrice - buyPrice) / buyPrice) * 100;
    exitScore = actualProfit > 0 ? 8 : 0;
  }

  const actualProfit = ((sellPrice - buyPrice) / buyPrice) * 100;
  const OPTIMAL_PROFIT = ((207.46 - 119.18) / 119.18) * 100;
  let profitScore = 0;
  if (buyIndex > 11) {
    const profitRatio = Math.max(0, actualProfit) / OPTIMAL_PROFIT;
    if (profitRatio >= 0.6) profitScore = 15;
    else if (profitRatio >= 0.4) profitScore = 10;
    else if (profitRatio >= 0.2) profitScore = 5;
    else profitScore = 1;
  } else {
    if (actualProfit > 5) profitScore = 5;
    else if (actualProfit > 0) profitScore = 2;
  }

  const total = disciplineScore + entryScore + exitScore + profitScore;
  return {
    total: Math.min(100, total),
    disciplineScore,
    entryScore,
    exitScore,
    profitScore,
    passed: total >= PASS_THRESHOLD,
    enteredDuringDowntrend: buyIndex <= 11,
    attemptedEarlyBuy,
    buyIndex,
    sellIndex,
    actualProfit: actualProfit.toFixed(1),
    optimalProfit: OPTIMAL_PROFIT.toFixed(1),
  };
}

export function calculateLevel4Score(
  trades: Level4Trade[],
  _tradedDuringSideways: boolean,
  _skippedSidewaysWindow?: boolean,
): Level4Score {
  const WINDOW_A_START = 0;
  const WINDOW_A_END = 12;
  const WINDOW_B_START = 13;
  const WINDOW_B_END = 20;
  const WINDOW_C_START = 21;

  const tradesInWindowA = trades.filter((t) => t.buyIndex >= WINDOW_A_START && t.buyIndex <= WINDOW_A_END);
  const tradesInWindowB = trades.filter((t) => t.buyIndex >= WINDOW_B_START && t.buyIndex <= WINDOW_B_END);
  const tradesInWindowC = trades.filter((t) => t.buyIndex >= WINDOW_C_START);

  const tradedA = tradesInWindowA.length > 0;
  const tradedB = tradesInWindowB.length > 0;
  const tradedC = tradesInWindowC.length > 0;

  let selectivityScore = 0;
  if (!tradedB && (tradedA || tradedC)) selectivityScore = 40;
  else if (tradedB && (tradedA || tradedC)) selectivityScore = 15;
  else if (tradedB && !tradedA && !tradedC) selectivityScore = 5;
  else selectivityScore = 0;

  let decisionScore = 0;
  if (trades.length > 0) {
    const goodTradeCount = trades.filter(
      (t) => t.profit > 2 && (t.buyIndex <= 12 || t.buyIndex >= 21),
    ).length;
    const badTradeCount = trades.filter(
      (t) => t.buyIndex >= 13 && t.buyIndex <= 20,
    ).length;
    if (goodTradeCount > 0 && badTradeCount === 0) decisionScore = 25;
    else if (goodTradeCount > badTradeCount) decisionScore = 15;
    else if (badTradeCount > 0) decisionScore = 5;
  }

  let executionScore = 0;
  if (trades.length > 0) {
    const profitableTrades = trades.filter((t) => t.profit > 0).length;
    const winRate = profitableTrades / trades.length;
    const avgProfit = trades.reduce((sum, t) => sum + t.profit, 0) / trades.length;
    if (winRate >= 0.75 && avgProfit > 5) executionScore = 20;
    else if (winRate >= 0.5 && avgProfit > 0) executionScore = 12;
    else if (winRate >= 0.33) executionScore = 6;
    else executionScore = 2;
  }

  const totalProfitPct = trades.reduce((sum, t) => sum + t.profit, 0);
  let portfolioScore = 0;
  if (totalProfitPct >= 15) portfolioScore = 15;
  else if (totalProfitPct >= 8) portfolioScore = 10;
  else if (totalProfitPct >= 3) portfolioScore = 6;
  else if (totalProfitPct >= 0) portfolioScore = 3;

  const total = selectivityScore + decisionScore + executionScore + portfolioScore;
  return {
    total: Math.min(100, total),
    selectivityScore,
    decisionScore,
    executionScore,
    portfolioScore,
    passed: total >= PASS_THRESHOLD,
    tradedB,
    tradedA,
    tradedC,
    trades,
    totalProfitPct: totalProfitPct.toFixed(1),
  };
}

export function calculateLevel5Score(
  trades: Level5Trade[],
  finalPortfolio: number,
  positionChoice: string,
  stopChoice?: string,
): Level5Score {
  const STARTING_PORTFOLIO = 10000;
  const portfolioRatio = finalPortfolio / STARTING_PORTFOLIO;

  let survivalScore = 0;
  if (portfolioRatio >= 0.95) survivalScore = 40;
  else if (portfolioRatio >= 0.88) survivalScore = 32;
  else if (portfolioRatio >= 0.8) survivalScore = 22;
  else if (portfolioRatio >= 0.7) survivalScore = 12;
  else if (portfolioRatio >= 0.5) survivalScore = 5;

  const avgPositionPct =
    trades.length > 0
      ? trades.reduce((sum, t) => sum + t.positionPct, 0) / trades.length
      : 0;

  let positionScore = 0;
  if (positionChoice === 'Conservative' || avgPositionPct <= 0.1) positionScore = 25;
  else if (positionChoice === 'Moderate' || avgPositionPct <= 0.25) positionScore = 15;
  else positionScore = 0;

  const globalStopOk = stopChoice !== undefined && stopChoice !== 'None';
  const usedStopLoss =
    trades.some((t) => t.stopUsed) || globalStopOk;
  const alwaysUsedStop =
    trades.length > 0 &&
    (globalStopOk || trades.every((t) => t.stopUsed));

  let stopScore = 0;
  if (alwaysUsedStop) stopScore = 20;
  else if (usedStopLoss) stopScore = 12;

  let tradeCountScore = 0;
  if (trades.length === 0) tradeCountScore = 10;
  else if (trades.length === 1) tradeCountScore = 15;
  else if (trades.length === 2) tradeCountScore = 10;
  else tradeCountScore = 3;

  const total = survivalScore + positionScore + stopScore + tradeCountScore;
  return {
    total: Math.min(100, total),
    survivalScore,
    positionScore,
    stopScore,
    tradeCountScore,
    passed: total >= PASS_THRESHOLD,
    portfolioRatio,
    finalPortfolio,
    positionChoice,
    usedStopLoss,
    trades,
  };
}

function normalizeLevel6Trades(raw: Level6Trade[]): Level6Trade[] {
  return raw.map((t) => ({
    ...t,
    stopUsed: t.stopUsed ?? true,
    targetPct: t.targetPct ?? 10,
  }));
}

export function calculateLevel6Score(
  trades: Level6Trade[],
  finalPortfolio: number,
): Level6Score {
  const normalized = normalizeLevel6Trades(trades);

  let checklistScore = 0;
  if (normalized.length === 0) checklistScore = 0;
  else {
    const avgChecklistTime =
      normalized.reduce((sum, t) => sum + t.checklistTime, 0) / normalized.length;
    const allCompletedChecklist = normalized.every((t) => t.checklistTime > 0);
    if (!allCompletedChecklist) checklistScore = 0;
    else if (avgChecklistTime >= 8) checklistScore = 30;
    else if (avgChecklistTime >= 5) checklistScore = 22;
    else if (avgChecklistTime >= 3) checklistScore = 14;
    else checklistScore = 5;
  }

  let targetScore = 0;
  if (normalized.length > 0) {
    const followedTarget = normalized.filter((t) => !t.heldPastTarget).length;
    const heldPastAndGotMore = normalized.filter(
      (t) => t.heldPastTarget && t.profit > (t.targetPct ?? 10),
    ).length;
    const heldPastAndGaveBack = normalized.filter(
      (t) => t.heldPastTarget && t.profit <= (t.targetPct ?? 10),
    ).length;
    if (followedTarget === normalized.length) targetScore = 25;
    else if (heldPastAndGotMore > 0 && heldPastAndGaveBack === 0) targetScore = 15;
    else if (heldPastAndGaveBack > 0) targetScore = 5;
    else targetScore = 12;
  }

  const portfolioRatio = finalPortfolio / 10000;
  let riskScore = 0;
  if (portfolioRatio >= 1.1) riskScore = 25;
  else if (portfolioRatio >= 1.03) riskScore = 18;
  else if (portfolioRatio >= 0.97) riskScore = 12;
  else riskScore = 3;

  let consistencyScore = 0;
  if (normalized.length >= 2) {
    const checklistTimes = normalized.map((t) => t.checklistTime);
    const avgTime = checklistTimes.reduce((a, b) => a + b, 0) / checklistTimes.length;
    const variance =
      checklistTimes.reduce((sum, t) => sum + Math.abs(t - avgTime), 0) / checklistTimes.length;
    if (variance <= 2) consistencyScore = 20;
    else if (variance <= 4) consistencyScore = 14;
    else consistencyScore = 6;
  } else if (normalized.length === 1) {
    consistencyScore = 14;
  }

  const total = checklistScore + targetScore + riskScore + consistencyScore;
  return {
    total: Math.min(100, total),
    checklistScore,
    targetScore,
    riskScore,
    consistencyScore,
    passed: total >= PASS_THRESHOLD,
    trades: normalized,
    finalPortfolio,
    portfolioRatio,
  };
}

export function calculateLevel7Score(
  trades: Level7Trade[],
  finalPortfolio: number,
  trendCorrect: boolean,
): Level7Score {
  const DOWNTREND_END = 10;
  const SIDEWAYS_START = 17;
  const SIDEWAYS_END = 22;
  const UPTREND_START = 22;

  let trendScore = trendCorrect ? 25 : 0;
  const tradesDuringDowntrend = trades.filter((t) => t.buyIndex <= DOWNTREND_END);
  const tradesDuringSideways = trades.filter(
    (t) => t.buyIndex >= SIDEWAYS_START && t.buyIndex <= SIDEWAYS_END,
  );
  if (tradesDuringDowntrend.length > 0) trendScore = Math.max(0, trendScore - 10);
  if (tradesDuringSideways.length > 0) trendScore = Math.max(0, trendScore - 8);

  let adaptiveScore = 0;
  const downtrendTrades = trades.filter((t) => t.buyIndex <= DOWNTREND_END);
  const uptrendTrades = trades.filter((t) => t.buyIndex >= UPTREND_START);
  const usedSmallSizeInBadConditions = downtrendTrades.every((t) => t.positionPct <= 0.1);
  const usedNormalSizeInGoodConditions = uptrendTrades.some((t) => t.positionPct >= 0.1);
  const alwaysUsedStops = trades.length === 0 || trades.every((t) => t.stopUsed ?? !t.stopTriggered);

  if (alwaysUsedStops) adaptiveScore += 10;
  if (usedSmallSizeInBadConditions || downtrendTrades.length === 0) adaptiveScore += 8;
  if (usedNormalSizeInGoodConditions) adaptiveScore += 7;

  let strategyScore = 0;
  const avgChecklistTime =
    trades.length > 0
      ? trades.reduce((sum, t) => sum + t.checklistTime, 0) / trades.length
      : 0;
  const followedTargets = trades.filter((t) => !t.heldPastTarget).length;
  const targetFollowRate = trades.length > 0 ? followedTargets / trades.length : 0;
  if (avgChecklistTime >= 5 && targetFollowRate >= 0.75) strategyScore = 25;
  else if (avgChecklistTime >= 3 && targetFollowRate >= 0.5) strategyScore = 16;
  else if (avgChecklistTime >= 1) strategyScore = 8;

  const portfolioRatio = finalPortfolio / 10000;
  let portfolioScore = 0;
  if (portfolioRatio >= 1.15) portfolioScore = 25;
  else if (portfolioRatio >= 1.08) portfolioScore = 19;
  else if (portfolioRatio >= 1.03) portfolioScore = 13;
  else if (portfolioRatio >= 0.97) portfolioScore = 7;

  const total = trendScore + adaptiveScore + strategyScore + portfolioScore;
  return {
    total: Math.min(100, total),
    trendScore,
    adaptiveScore,
    strategyScore,
    portfolioScore,
    passed: total >= PASS_THRESHOLD,
    finalPortfolio,
    portfolioRatio,
    trades,
    trendCorrect,
    tradedDuringDowntrend: tradesDuringDowntrend.length > 0,
    tradedDuringSideways: tradesDuringSideways.length > 0,
  };
}

export function generateLevel1Analysis(score: Level1Score): Analysis {
  const sections: AnalysisSection[] = [];

  if (score.soldDuringPullback) {
    sections.push({
      title: 'PATIENCE — FAILED',
      color: 'red',
      icon: '✗',
      verdict: 'You sold during a normal pullback.',
      whatHappened:
        'The price dipped temporarily — exactly as it always does in an uptrend. You sold. Then the price recovered and went higher.',
      whyItMatters:
        'In an uptrend every single dip is temporary. Selling during a dip locks in a reduced gain while the trend continues upward without you. This is the #1 mistake beginners make and it is exactly what Level 1 teaches you to avoid.',
      whatToDoInstead:
        'When a stock you hold dips, ask: is the overall uptrend still intact? Are peaks and valleys still rising? If yes — hold. Do not sell until the trend itself breaks.',
      scoreImpact: '-30 points from your Patience Score',
    });
  } else if (score.holdRatio < 0.5) {
    sections.push({
      title: 'PATIENCE — PARTIAL',
      color: 'yellow',
      icon: '△',
      verdict: 'You exited too early and left significant profit behind.',
      whatHappened: `You held for ${Math.round(score.holdRatio * 100)}% of the available trend. The stock continued climbing after you sold.`,
      whyItMatters:
        'Buy and Hold is about riding the full trend. Exiting at the first sign of profit misses the compounding gains that make this strategy powerful.',
      whatToDoInstead:
        'Set a clear exit criteria before you enter: a price target, percentage gain, or trend break signal. Exit on your criteria, not on impatience.',
      scoreImpact: '-10 points from your Patience Score',
    });
  } else {
    sections.push({
      title: 'PATIENCE — PASSED ✓',
      color: 'green',
      icon: '✓',
      verdict: 'You demonstrated the core skill of this level.',
      whatHappened: 'You held through the volatility and let the trend work in your favour.',
      whyItMatters:
        'This discipline — holding through noise — is what separates profitable Buy and Hold traders from beginners who constantly trade in and out.',
      whatToDoInstead:
        'Continue applying this patience in Level 2, but now you will need to actively identify trends before applying patience.',
      scoreImpact: 'Full Patience Score awarded',
    });
  }

  const entryGrade =
    score.entryScore >= 20 ? 'EXCELLENT' : score.entryScore >= 14 ? 'ACCEPTABLE' : 'POOR';
  sections.push({
    title: `ENTRY TIMING — ${entryGrade}`,
    color: score.entryScore >= 20 ? 'green' : score.entryScore >= 14 ? 'yellow' : 'red',
    icon: score.entryScore >= 20 ? '✓' : score.entryScore >= 14 ? '△' : '✗',
    verdict:
      score.entryScore >= 20
        ? 'You entered during a pullback — smart positioning.'
        : score.entryScore >= 14
          ? 'Your entry was acceptable but not optimal.'
          : 'You bought near the top. Most of the move was already gone.',
    whatHappened: `Your entry captured ${score.entryScore}/25 on entry quality.`,
    whyItMatters:
      'In any uptrend the best entries are during temporary pullbacks when price is cheaper. Chasing near recent highs dramatically reduces profit potential.',
    whatToDoInstead:
      'Wait for the price to dip below its recent average before entering. The dip is your opportunity, not a warning sign.',
    scoreImpact: `${score.entryScore}/25 Entry Score`,
  });

  const exitGrade =
    score.exitScore >= 15 ? 'EXCELLENT' : score.exitScore >= 9 ? 'ACCEPTABLE' : 'POOR';
  sections.push({
    title: `EXIT TIMING — ${exitGrade}`,
    color: score.exitScore >= 15 ? 'green' : score.exitScore >= 9 ? 'yellow' : 'red',
    icon: score.exitScore >= 15 ? '✓' : score.exitScore >= 9 ? '△' : '✗',
    verdict:
      score.exitScore >= 15
        ? 'Good exit. You captured most of the upward move.'
        : score.exitScore >= 9
          ? 'You exited mid-trend. The stock had more room to run.'
          : 'You sold too early or near a local low.',
    whatHappened: `Your exit captured ${score.actualProfit}% vs the optimal ${score.optimalProfit}%.`,
    whyItMatters:
      'Exiting too early in an uptrend leaves substantial profit on the table. The trend continues regardless of whether you are in it.',
    whatToDoInstead:
      'Look for signs the trend is ending — lower highs, lower lows, price breaking below the trend line — not just a small temporary dip.',
    scoreImpact: `${score.exitScore}/20 Exit Score`,
  });

  return {
    sections,
    overallVerdict: score.passed
      ? 'You understand the foundation of Buy and Hold. Proceed to Level 2.'
      : 'You need to demonstrate patience in the simulation before advancing. Retry with one goal: hold through every dip until the trend actually breaks.',
    retryFocus: score.soldDuringPullback
      ? 'FOCUS ON THIS: When the price dips — do nothing. Watch it recover. Feel the discipline. That is the skill.'
      : score.holdRatio < 0.5
        ? 'FOCUS ON THIS: Let the trend run longer before exiting. Do not sell until the price makes lower lows.'
        : 'FOCUS ON THIS: Enter earlier in the trend to maximise your profit potential.',
  };
}

export function generateLevel2Analysis(score: Level2Score): Analysis {
  const sections: AnalysisSection[] = [];

  if (!score.identifiedCorrectly) {
    sections.push({
      title: 'TREND IDENTIFICATION — FAILED ✗',
      color: 'red',
      icon: '✗',
      verdict: score.trendAnswer === 'downtrend'
        ? 'You identified the trend as downtrend. It was an uptrend.'
        : 'You did not correctly identify the uptrend.',
      whatHappened:
        'AAPL from January to June 2023 rose from $130 to $190. Each pullback found support at a higher level. Every peak was higher than the last.',
      whyItMatters:
        'Misidentifying the trend is the most fundamental error in trading. If you call an uptrend a downtrend you will avoid profitable trades or fight the market.',
      whatToDoInstead:
        'Look at the last 10 candles. Are peaks getting higher? Are valleys getting higher? If both yes — uptrend. Period.',
      scoreImpact: '0/35 on Trend Identification — this alone makes passing nearly impossible',
    });
  } else {
    sections.push({
      title: 'TREND IDENTIFICATION — CORRECT ✓',
      color: 'green',
      icon: '✓',
      verdict: 'You correctly identified the uptrend.',
      whatHappened:
        'The chart showed consistent higher highs and higher lows from January to June 2023.',
      whyItMatters:
        'Identifying trend direction before entering is the foundation of Level 2. Everything else depends on getting this right.',
      whatToDoInstead:
        'Continue applying this in Level 3, where the chart will be more complex with multiple phases.',
      scoreImpact: 'Full 35/35 Trend Identification Score',
    });
  }

  const entryZoneDesc =
    score.buyIndex >= 6 && score.buyIndex <= 9
      ? 'the pullback zone — excellent'
      : score.buyIndex < 6
        ? 'before the main pullback — slightly early'
        : score.buyIndex <= 14
          ? 'after the pullback — you missed the optimal entry'
          : 'very late in the trend — most of the move was already over';

  sections.push({
    title: `ENTRY TIMING — ${score.entryScore >= 20 ? 'GOOD' : score.entryScore >= 12 ? 'ACCEPTABLE' : 'POOR'}`,
    color: score.entryScore >= 20 ? 'green' : score.entryScore >= 12 ? 'yellow' : 'red',
    icon: score.entryScore >= 20 ? '✓' : score.entryScore >= 12 ? '△' : '✗',
    verdict: `You entered at data point ${score.buyIndex + 1} — ${entryZoneDesc}.`,
    whatHappened:
      score.buyIndex >= 6 && score.buyIndex <= 9
        ? 'You entered during the pullback when price dipped from $154 to $147. This was the optimal window.'
        : `The ideal entry was between data points 7-9 (around $147-$152).`,
    whyItMatters:
      'In an uptrend the best entries are during pullbacks — temporarily cheaper prices before the trend continues.',
    whatToDoInstead:
      'Identify the trend first. Then wait for the pullback. Enter when price stabilises.',
    scoreImpact: `${score.entryScore}/25 Entry Score`,
  });

  return {
    sections,
    overallVerdict: score.passed
      ? `EdgeFlow Score ${score.total}/100. You demonstrated trend identification and correct trade execution. Proceed to Level 3.`
      : `EdgeFlow Score ${score.total}/100. ${!score.identifiedCorrectly ? 'Correctly identifying the trend is worth 35 points alone.' : 'Your entry timing needs improvement.'} Retry the simulation.`,
    retryFocus: !score.identifiedCorrectly
      ? 'FOCUS: Study the chart before answering the trend question. Look for higher highs and higher lows.'
      : 'FOCUS: Wait for a pullback before entering. That dip is your entry.',
  };
}

export function generateLevel3Analysis(score: Level3Score): Analysis {
  const sections: AnalysisSection[] = [];
  const PRICES = LEVEL_PRICES[3];

  if (score.enteredDuringDowntrend) {
    const entryPrice = PRICES[score.buyIndex];
    const lowestPrice = 119.18;
    const dropAfterEntry = ((lowestPrice - entryPrice) / entryPrice) * 100;
    sections.push({
      title: 'DISCIPLINE — FAILED ✗',
      color: 'red',
      icon: '✗',
      verdict: 'You entered during the downtrend.',
      whatHappened: `You bought TSLA at data point ${score.buyIndex + 1} ($${entryPrice.toFixed(2)}). The stock continued falling to $119.18 — a ${Math.abs(dropAfterEntry).toFixed(1)}% drop after your entry.`,
      whyItMatters:
        'Entering a downtrend thinking you are catching a cheap price is catching a falling knife. Cheap is not a reason to buy. Direction is.',
      whatToDoInstead:
        'Wait for two consecutive higher lows. In this dataset the reversal became clear around data points 12-15 ($119-$143).',
      scoreImpact: '0/40 Discipline Score — this alone makes passing impossible',
    });
  } else if (score.attemptedEarlyBuy) {
    sections.push({
      title: 'DISCIPLINE — VERY GOOD △',
      color: 'yellow',
      icon: '△',
      verdict: 'You felt the urge to enter early but controlled it.',
      whatHappened:
        'You attempted to buy during the downtrend phase but stopped yourself, then entered at the correct time.',
      whyItMatters:
        'Recognising the urge to chase a falling stock and overriding it is advanced discipline.',
      whatToDoInstead:
        'Make it automatic: price making lower lows = no entry. Period.',
      scoreImpact: '30/40 Discipline Score',
    });
  } else {
    sections.push({
      title: 'DISCIPLINE — PERFECT ✓',
      color: 'green',
      icon: '✓',
      verdict: 'Exceptional discipline. You waited for the reversal.',
      whatHappened:
        'You watched TSLA fall from $249 to $119 without entering, then bought during the recovery.',
      whyItMatters:
        'Not trading preserved your capital for when the actual opportunity arrived.',
      whatToDoInstead: 'Carry this discipline into Level 4.',
      scoreImpact: '40/40 Perfect Discipline Score',
    });
  }

  sections.push({
    title: `ENTRY TIMING — ${score.entryScore >= 20 ? 'EXCELLENT' : score.entryScore >= 12 ? 'ACCEPTABLE' : 'POOR'}`,
    color: score.entryScore >= 20 ? 'green' : score.entryScore >= 12 ? 'yellow' : 'red',
    icon: score.entryScore >= 20 ? '✓' : score.entryScore >= 12 ? '△' : '✗',
    verdict: `You entered at data point ${score.buyIndex + 1}.`,
    whatHappened:
      score.buyIndex <= 11
        ? 'The stock was still in a clear downtrend when you entered.'
        : score.buyIndex >= 12 && score.buyIndex <= 16
          ? 'You entered in the optimal zone near the bottom as the reversal began.'
          : 'You entered after the recovery was well underway.',
    whyItMatters:
      'Entry timing in a recovery is balancing too early (still downtrend) vs too late (missed the move).',
    whatToDoInstead:
      'Look for two consecutive higher lows after a downtrend. That is your reversal signal.',
    scoreImpact: `${score.entryScore}/25 Entry Score`,
  });

  return {
    sections,
    overallVerdict: score.passed
      ? `EdgeFlow Score ${score.total}/100. You demonstrated entry timing discipline. Proceed to Level 4.`
      : `EdgeFlow Score ${score.total}/100. ${score.enteredDuringDowntrend ? 'Entering during a downtrend will fail this level every time.' : 'Your entry timing needs improvement.'} Retry.`,
    retryFocus: score.enteredDuringDowntrend
      ? 'ABSOLUTE RULE: Do not buy during the first 12 data points. Wait until price stops making lower lows.'
      : 'FOCUS: The reversal zone is around data points 12-16. Enter there.',
  };
}

export function generateLevel4Analysis(score: Level4Score): Analysis {
  const sections: AnalysisSection[] = [];

  if (!score.tradedB && (score.tradedA || score.tradedC)) {
    sections.push({
      title: 'SELECTIVITY — PASSED ✓',
      color: 'green',
      icon: '✓',
      verdict: 'You skipped the sideways trap and traded the clear setups.',
      whatHappened:
        'Window A ($84-$105 uptrend) and Window C ($130-$140 uptrend) were tradeable. Window B ($103-$108 sideways) was not. You avoided the trap.',
      whyItMatters:
        'Knowing what NOT to trade is as important as knowing what to trade. Sideways markets eat profits through false signals.',
      whatToDoInstead: 'Keep this filter: if you cannot define direction in one word, do not trade.',
      scoreImpact: `${score.selectivityScore}/40 Selectivity Score`,
    });
  } else if (score.tradedB) {
    sections.push({
      title: 'SELECTIVITY — FAILED ✗',
      color: 'red',
      icon: '✗',
      verdict: 'You traded during the sideways consolidation window.',
      whatHappened:
        'Between data points 14-21, AMZN bounced between $103 and $108 with no clear direction. Trading here is overtrading noise.',
      whyItMatters:
        'The entire Level 4 lesson is selective decision making. Trading sideways markets is how beginners turn good ideas into mediocre results.',
      whatToDoInstead:
        'Trade Window A and Window C only. When price stops making higher highs and higher lows — wait.',
      scoreImpact: 'Major deduction from Selectivity Score',
    });
  } else {
    sections.push({
      title: 'SELECTIVITY — NO TRADES',
      color: 'red',
      icon: '✗',
      verdict: 'You did not take any trades in tradeable windows.',
      whatHappened: 'Window A and Window C offered clear uptrend setups that you missed entirely.',
      whyItMatters: 'Selectivity means skipping bad setups, not skipping all setups.',
      whatToDoInstead: 'Enter during Window A (early uptrend) or Window C (second leg up). Skip Window B.',
      scoreImpact: '0/40 Selectivity Score',
    });
  }

  sections.push({
    title: `DECISION QUALITY — ${score.decisionScore >= 20 ? 'STRONG' : score.decisionScore >= 12 ? 'MIXED' : 'WEAK'}`,
    color: score.decisionScore >= 20 ? 'green' : score.decisionScore >= 12 ? 'yellow' : 'red',
    icon: score.decisionScore >= 20 ? '✓' : score.decisionScore >= 12 ? '△' : '✗',
    verdict:
      score.trades.length === 0
        ? 'No trades executed.'
        : `${score.trades.length} trade(s) — ${score.tradedB ? 'included a bad-window trade' : 'only in valid windows'}.`,
    whatHappened: `Total portfolio gain from trades: ${score.totalProfitPct}%.`,
    whyItMatters: 'Each trade should pass the setup checklist: clear trend, pullback entry, acceptable risk-reward.',
    whatToDoInstead: 'Before every trade ask: is this Window A or C? If not — skip.',
    scoreImpact: `${score.decisionScore}/25 Decision Score`,
  });

  return {
    sections,
    overallVerdict: score.passed
      ? `EdgeFlow Score ${score.total}/100. You demonstrated selective decision making. Proceed to Level 5.`
      : `EdgeFlow Score ${score.total}/100. Trade good setups. Skip sideways markets. Retry.`,
    retryFocus: score.tradedB
      ? 'FOCUS: Do not trade between data points 14-21. That sideways window is a trap.'
      : 'FOCUS: Take one trade in Window A and one in Window C. Skip everything in between.',
  };
}

export function generateLevel5Analysis(score: Level5Score): Analysis {
  const sections: AnalysisSection[] = [];
  const pctKept = (score.portfolioRatio * 100).toFixed(0);

  sections.push({
    title: `CAPITAL SURVIVAL — ${score.survivalScore >= 32 ? 'PASSED ✓' : score.survivalScore >= 22 ? 'PARTIAL △' : 'FAILED ✗'}`,
    color: score.survivalScore >= 32 ? 'green' : score.survivalScore >= 22 ? 'yellow' : 'red',
    icon: score.survivalScore >= 32 ? '✓' : score.survivalScore >= 22 ? '△' : '✗',
    verdict:
      score.portfolioRatio >= 0.88
        ? `You preserved ${pctKept}% of your capital in a 73% bear market.`
        : `You lost ${(100 - score.portfolioRatio * 100).toFixed(0)}% of your capital. Risk management failed.`,
    whatHappened: `META fell from $323 to $88. Your portfolio ended at $${score.finalPortfolio.toFixed(0)}.`,
    whyItMatters:
      'Level 5 is intentionally a losing market. The skill is survival — not profit. Conservative sizing and stop losses limit damage.',
    whatToDoInstead:
      'In bear markets: smallest positions, tight stops, fewer trades. Preservation beats prediction.',
    scoreImpact: `${score.survivalScore}/40 Survival Score`,
  });

  sections.push({
    title: `POSITION SIZING — ${score.positionScore >= 20 ? 'CORRECT ✓' : 'NEEDS WORK ✗'}`,
    color: score.positionScore >= 20 ? 'green' : score.positionScore >= 12 ? 'yellow' : 'red',
    icon: score.positionScore >= 20 ? '✓' : '✗',
    verdict:
      score.positionChoice === 'Conservative'
        ? 'Conservative sizing in a bear market — correct.'
        : score.positionChoice === 'Moderate'
          ? 'Moderate sizing — acceptable but risky in this environment.'
          : 'Aggressive sizing in a bear market exposed you to catastrophic loss.',
    whatHappened: `You chose ${score.positionChoice} position sizing.`,
    whyItMatters: 'Position size determines whether a bad trade is a scratch or an account killer.',
    whatToDoInstead: 'In declining markets, risk 1-2% per trade maximum. Conservative is correct here.',
    scoreImpact: `${score.positionScore}/25 Position Score`,
  });

  sections.push({
    title: `STOP LOSS — ${score.usedStopLoss ? 'USED ✓' : 'MISSING ✗'}`,
    color: score.stopScore >= 15 ? 'green' : 'red',
    icon: score.stopScore >= 15 ? '✓' : '✗',
    verdict: score.usedStopLoss
      ? 'You used stop losses to cap downside.'
      : 'No stop loss in a bear market is how accounts blow up.',
    whatHappened: `${score.trades.length} trade(s) executed with ${score.usedStopLoss ? 'stops active' : 'no stop protection'}.`,
    whyItMatters: 'Stop losses remove emotional decisions when price moves against you.',
    whatToDoInstead: 'Set your stop before every entry. Never trade META-style bear markets without one.',
    scoreImpact: `${score.stopScore}/20 Stop Loss Score`,
  });

  return {
    sections,
    overallVerdict: score.passed
      ? `EdgeFlow Score ${score.total}/100. You survived a brutal bear market. Proceed to Level 6.`
      : `EdgeFlow Score ${score.total}/100. This level tests survival, not profit. Use conservative sizing and stops. Retry.`,
    retryFocus:
      score.positionScore < 15
        ? 'FOCUS: Choose Conservative position size. This market destroys aggressive traders.'
        : 'FOCUS: Use a stop loss on every trade. Cap your loss before you enter.',
  };
}

export function generateLevel6Analysis(score: Level6Score): Analysis {
  const sections: AnalysisSection[] = [];
  const avgChecklist =
    score.trades.length > 0
      ? score.trades.reduce((s, t) => s + t.checklistTime, 0) / score.trades.length
      : 0;

  sections.push({
    title: `CHECKLIST DISCIPLINE — ${score.checklistScore >= 22 ? 'PASSED ✓' : 'FAILED ✗'}`,
    color: score.checklistScore >= 22 ? 'green' : score.checklistScore >= 14 ? 'yellow' : 'red',
    icon: score.checklistScore >= 22 ? '✓' : '✗',
    verdict:
      avgChecklist >= 5
        ? 'You completed the pre-trade checklist thoughtfully.'
        : 'You rushed or bypassed the checklist.',
    whatHappened: `Average checklist time: ${avgChecklist.toFixed(1)}s per trade.`,
    whyItMatters:
      'Level 6 tests full strategy execution. The checklist removes impulsive trades.',
    whatToDoInstead: 'Spend at least 5 seconds on each checklist item. Every trade. No exceptions.',
    scoreImpact: `${score.checklistScore}/30 Checklist Score`,
  });

  sections.push({
    title: `TARGET DISCIPLINE — ${score.targetScore >= 20 ? 'PASSED ✓' : 'GREED DETECTED ✗'}`,
    color: score.targetScore >= 20 ? 'green' : score.targetScore >= 12 ? 'yellow' : 'red',
    icon: score.targetScore >= 20 ? '✓' : '✗',
    verdict:
      score.targetScore >= 20
        ? 'You exited at your predetermined target.'
        : 'You held past your target — discipline broke down.',
    whatHappened: score.trades.some((t) => t.heldPastTarget)
      ? 'At least one trade was held past the profit target.'
      : 'You followed your exit plan on every trade.',
    whyItMatters: 'Greed after hitting target often gives profits back to the market.',
    whatToDoInstead: 'When target is hit — exit. The plan was made with a clear head.',
    scoreImpact: `${score.targetScore}/25 Target Score`,
  });

  return {
    sections,
    overallVerdict: score.passed
      ? `EdgeFlow Score ${score.total}/100. You executed the full EdgeFlow strategy. Proceed to Level 7.`
      : `EdgeFlow Score ${score.total}/100. Follow the checklist and your targets completely. Retry.`,
    retryFocus:
      score.checklistScore < 22
        ? 'FOCUS: Complete every checklist item before each trade. Slow down.'
        : 'FOCUS: Exit when your target is reached. Do not hold for more.',
  };
}

export function generateLevel7Analysis(score: Level7Score): Analysis {
  const sections: AnalysisSection[] = [];

  sections.push({
    title: `TREND AWARENESS — ${score.trendCorrect ? 'CORRECT ✓' : 'FAILED ✗'}`,
    color: score.trendCorrect && !score.tradedDuringDowntrend ? 'green' : 'red',
    icon: score.trendCorrect ? '✓' : '✗',
    verdict: score.trendCorrect
      ? 'You identified the initial downtrend correctly.'
      : 'You misread the opening market phase.',
    whatHappened: score.tradedDuringDowntrend
      ? 'You also traded during the downtrend phase — compounding the error.'
      : score.tradedDuringSideways
        ? 'You traded during the sideways consolidation phase.'
        : 'You adapted behaviour to different market phases.',
    whyItMatters: 'Level 7 combines every skill. Reading the environment comes first.',
    whatToDoInstead:
      'Phase 1: stay out or smallest size. Phase 4: trade pullbacks in the uptrend.',
    scoreImpact: `${score.trendScore}/25 Trend Awareness Score`,
  });

  sections.push({
    title: `ADAPTIVE RISK — ${score.adaptiveScore >= 20 ? 'STRONG ✓' : 'NEEDS WORK'}`,
    color: score.adaptiveScore >= 20 ? 'green' : score.adaptiveScore >= 12 ? 'yellow' : 'red',
    icon: score.adaptiveScore >= 20 ? '✓' : '△',
    verdict:
      score.adaptiveScore >= 20
        ? 'You adjusted position size and stops to conditions.'
        : 'You used the same approach in every market phase.',
    whatHappened: `Portfolio finished at $${score.finalPortfolio.toFixed(0)} (${((score.portfolioRatio - 1) * 100).toFixed(1)}%).`,
    whyItMatters: 'The same strategy must behave differently in downtrends vs uptrends.',
    whatToDoInstead: 'Small size in danger. Normal size in clear uptrends. Stops always.',
    scoreImpact: `${score.adaptiveScore}/25 Adaptive Risk Score`,
  });

  return {
    sections,
    overallVerdict: score.passed
      ? `EdgeFlow Score ${score.total}/100. You navigated all market conditions. EdgeFlow complete.`
      : `EdgeFlow Score ${score.total}/100. Adapt your approach to each phase. Retry.`,
    retryFocus: score.tradedDuringDowntrend
      ? 'FOCUS: Do not trade during the first downtrend phase. Preserve capital.'
      : 'FOCUS: Use the checklist on every trade and adapt size to market conditions.',
  };
}

export function getScoreBreakdown(level: number, score: AnyLevelScore): ScoreBreakdownItem[] {
  switch (level) {
    case 1: {
      const s = score as Level1Score;
      return [
        { label: 'Patience', score: s.patienceScore, max: 40 },
        { label: 'Entry Quality', score: s.entryScore, max: 25 },
        { label: 'Exit Quality', score: s.exitScore, max: 20 },
        { label: 'Profit Validation', score: s.profitScore, max: 15 },
      ];
    }
    case 2: {
      const s = score as Level2Score;
      return [
        { label: 'Trend Identification', score: s.trendScore, max: 35 },
        { label: 'Trade Direction', score: s.directionScore, max: 20 },
        { label: 'Entry Quality', score: s.entryScore, max: 25 },
        { label: 'Profit Quality', score: s.profitScore, max: 20 },
      ];
    }
    case 3: {
      const s = score as Level3Score;
      return [
        { label: 'Discipline', score: s.disciplineScore, max: 40 },
        { label: 'Entry Quality', score: s.entryScore, max: 25 },
        { label: 'Exit Quality', score: s.exitScore, max: 20 },
        { label: 'Profit Quality', score: s.profitScore, max: 15 },
      ];
    }
    case 4: {
      const s = score as Level4Score;
      return [
        { label: 'Selectivity', score: s.selectivityScore, max: 40 },
        { label: 'Decision Quality', score: s.decisionScore, max: 25 },
        { label: 'Execution', score: s.executionScore, max: 20 },
        { label: 'Portfolio Result', score: s.portfolioScore, max: 15 },
      ];
    }
    case 5: {
      const s = score as Level5Score;
      return [
        { label: 'Capital Survival', score: s.survivalScore, max: 40 },
        { label: 'Position Sizing', score: s.positionScore, max: 25 },
        { label: 'Stop Loss Usage', score: s.stopScore, max: 20 },
        { label: 'Trade Count Wisdom', score: s.tradeCountScore, max: 15 },
      ];
    }
    case 6: {
      const s = score as Level6Score;
      return [
        { label: 'Checklist Discipline', score: s.checklistScore, max: 30 },
        { label: 'Target Discipline', score: s.targetScore, max: 25 },
        { label: 'Risk Management', score: s.riskScore, max: 25 },
        { label: 'Consistency', score: s.consistencyScore, max: 20 },
      ];
    }
    case 7: {
      const s = score as Level7Score;
      return [
        { label: 'Trend Awareness', score: s.trendScore, max: 25 },
        { label: 'Adaptive Risk', score: s.adaptiveScore, max: 25 },
        { label: 'Strategy Consistency', score: s.strategyScore, max: 25 },
        { label: 'Portfolio Performance', score: s.portfolioScore, max: 25 },
      ];
    }
    default:
      return [];
  }
}

export type SimulationInput = {
  level: number;
  buyIndex?: number;
  sellIndex?: number;
  buyPrice?: number;
  sellPrice?: number;
  trendAnswer?: 'uptrend' | 'downtrend' | null;
  trendCorrect?: boolean;
  attemptedEarly?: boolean;
  trades?: string;
  finalPortfolio?: number;
  tradedDuringSideways?: boolean;
  positionChoice?: string;
  stopChoice?: string;
  attemptNumber?: number;
  previousScore?: number;
};

export function evaluateSimulation(input: SimulationInput): {
  score: AnyLevelScore;
  analysis: Analysis;
  breakdown: ScoreBreakdownItem[];
  tier: { label: string; color: string };
  total: number;
  passed: boolean;
} {
  const level = input.level;
  let score: AnyLevelScore;

  switch (level) {
    case 1: {
      const prices = LEVEL_PRICES[1];
      const buyIndex = input.buyIndex ?? 3;
      const sellIndex = input.sellIndex ?? 39;
      const buyPrice = input.buyPrice ?? prices[buyIndex];
      const sellPrice = input.sellPrice ?? prices[sellIndex];
      score = calculateLevel1Score(buyIndex, sellIndex, buyPrice, sellPrice);
      break;
    }
    case 2: {
      const trendAnswer =
        input.trendAnswer ??
        (input.trendCorrect ? 'uptrend' : input.trendCorrect === false ? 'downtrend' : null);
      score = calculateLevel2Score(
        input.buyIndex ?? 7,
        input.sellIndex ?? 26,
        input.buyPrice ?? 148.48,
        input.sellPrice ?? 190.54,
        trendAnswer ?? null,
      );
      break;
    }
    case 3:
      score = calculateLevel3Score(
        input.buyIndex ?? 12,
        input.sellIndex ?? 26,
        input.buyPrice ?? 119.18,
        input.sellPrice ?? 207.46,
        input.attemptedEarly ?? false,
      );
      break;
    case 4:
      score = calculateLevel4Score(
        JSON.parse(input.trades ?? '[]') as Level4Trade[],
        input.tradedDuringSideways ?? false,
      );
      break;
    case 5:
      score = calculateLevel5Score(
        JSON.parse(input.trades ?? '[]') as Level5Trade[],
        input.finalPortfolio ?? 10000,
        input.positionChoice ?? 'Moderate',
        input.stopChoice,
      );
      break;
    case 6:
      score = calculateLevel6Score(
        JSON.parse(input.trades ?? '[]') as Level6Trade[],
        input.finalPortfolio ?? 10000,
      );
      break;
    case 7: {
      const l7Trades = (JSON.parse(input.trades ?? '[]') as Level7Trade[]).map((t) => ({
        ...t,
        stopUsed: t.stopUsed ?? true,
      }));
      score = calculateLevel7Score(
        l7Trades,
        input.finalPortfolio ?? 10000,
        input.trendCorrect ?? false,
      );
      break;
    }
    default:
      throw new Error(`Unknown level: ${level}`);
  }

  const total = score.total;
  const passed = score.passed;
  const generators = [
    generateLevel1Analysis,
    generateLevel2Analysis,
    generateLevel3Analysis,
    generateLevel4Analysis,
    generateLevel5Analysis,
    generateLevel6Analysis,
    generateLevel7Analysis,
  ];
  const analysis = generators[level - 1](score as never);
  analysis.attemptNumber = input.attemptNumber;

  if (input.previousScore !== undefined && total > input.previousScore) {
    analysis.improvementNote = `You improved ${total - input.previousScore} points from your last attempt.`;
  }

  if ((input.attemptNumber ?? 0) >= 3 && !passed) {
    const hints: Record<number, string> = {
      1: 'You keep selling during pullbacks. The dips at weeks 8, 21, and 32 all recovered. Hold.',
      2: 'Check higher highs and higher lows before answering the trend question.',
      3: 'Do not buy before data point 12. The downtrend must finish first.',
      4: 'Window B (data points 14-21) is sideways. Skip it entirely.',
      5: 'Use Conservative sizing and a stop loss. Survival is the goal.',
      6: 'Complete the checklist slowly. Exit at your target.',
      7: 'Avoid trading the opening downtrend. Wait for Phase 4 uptrend.',
    };
    analysis.hintCard = {
      title: `Attempt ${input.attemptNumber} — Pattern detected`,
      body: hints[level] ?? 'Review the analysis and focus on the primary skill for this level.',
    };
  }

  if ((input.attemptNumber ?? 0) >= 5 && !passed) {
    const reelHints: Record<number, string> = {
      1: 'L1_2',
      2: 'L2_1',
      3: 'L3_2',
      4: 'L4_2',
      5: 'L5_3',
      6: 'L6_2',
      7: 'L7_4',
    };
    analysis.hintCard = {
      title: 'Watch this reel again',
      body: 'Your repeated failure pattern matches a specific lesson. Review the reel before retrying.',
      reelId: reelHints[level],
    };
  }

  return {
    score,
    analysis,
    breakdown: getScoreBreakdown(level, score),
    tier: getScoreTier(total, level),
    total,
    passed,
  };
}

export function buildAnalysisParams(input: SimulationInput): Record<string, string> {
  const params: Record<string, string> = { level: String(input.level) };
  if (input.buyIndex !== undefined) params.buyIndex = String(input.buyIndex);
  if (input.sellIndex !== undefined) params.sellIndex = String(input.sellIndex);
  if (input.buyPrice !== undefined) params.buyPrice = String(input.buyPrice);
  if (input.sellPrice !== undefined) params.sellPrice = String(input.sellPrice);
  if (input.trendAnswer) params.trendAnswer = input.trendAnswer;
  if (input.trendCorrect !== undefined) params.trendCorrect = String(input.trendCorrect);
  if (input.attemptedEarly !== undefined) params.attemptedEarly = String(input.attemptedEarly);
  if (input.trades) params.trades = input.trades;
  if (input.finalPortfolio !== undefined) params.finalPortfolio = String(input.finalPortfolio);
  if (input.tradedDuringSideways !== undefined)
    params.tradedDuringSideways = String(input.tradedDuringSideways);
  if (input.positionChoice) params.positionChoice = input.positionChoice;
  if (input.stopChoice) params.stopChoice = input.stopChoice;
  if (input.attemptNumber !== undefined) params.attemptNumber = String(input.attemptNumber);
  if (input.previousScore !== undefined) params.previousScore = String(input.previousScore);
  return params;
}
