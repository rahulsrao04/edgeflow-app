export type TextLineStyle = {
  fontSize: number;
  color: string;
  fontWeight?: '400' | '500' | '600' | '700' | 'bold' | 'normal';
  fontStyle?: 'normal' | 'italic';
  letterSpacing?: number;
};

export type TextLine = {
  at: number;
  text: string;
  style: TextLineStyle;
  effect?: 'fade' | 'typewriter';
};

export type CandleData = {
  open: number;
  close: number;
  high: number;
  low: number;
};

export type ReelVisualType =
  | 'emojiStoryLineChart'
  | 'scaleCandlestick'
  | 'comparisonBoxes'
  | 'annotatedCandlestick'
  | 'accountRaceSplit'
  | 'timelineChart'
  | 'twoTraderStory'
  | 'annotatedTrendChart'
  | 'threeTrendCharts'
  | 'threePanelData'
  | 'stepByStepTrend'
  | 'salmonFlow'
  | 'calculatorRace'
  | 'fomoParty'
  | 'entryChecklist'
  | 'countdownEntry'
  | 'dashboardRace'
  | 'questionCards'
  | 'compoundDamage'
  | 'sniperVsMachineGun'
  | 'tightrope'
  | 'positionSizingRace'
  | 'stopLossCompare'
  | 'riskRewardScale'
  | 'brainPsychology'
  | 'chessStrategy'
  | 'pilotChecklist'
  | 'consistencyRace'
  | 'journalBoard'
  | 'systemAssembly'
  | 'winRateDashboard'
  | 'oceanWaves'
  | 'chameleonAdapt'
  | 'pressureGauge'
  | 'journeyMontage';

export type ReelVisual = {
  type: ReelVisualType;
  props?: Record<string, unknown>;
};

export type ReelConfig = {
  id: string;
  title: string;
  duration: number;
  visual: ReelVisual;
  lines: TextLine[];
  goDeeper: string;
};
