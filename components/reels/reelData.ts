import type { ReelConfig, TextLine } from './types';

function line(
  at: number,
  text: string,
  fontSize: number,
  color: string,
  opts?: Partial<TextLine['style']> & { effect?: TextLine['effect'] },
): TextLine {
  return {
    at,
    text,
    style: {
      fontSize,
      color,
      fontWeight: opts?.fontWeight,
      fontStyle: opts?.fontStyle,
      letterSpacing: opts?.letterSpacing,
    },
    effect: opts?.effect,
  };
}

function durationFromLines(lines: TextLine[], buffer = 2000): number {
  const last = Math.max(...lines.map((l) => l.at));
  return last + buffer;
}

const muted = 'rgba(255,255,255,0.6)';
const mutedLight = 'rgba(255,255,255,0.5)';
const mutedDark = 'rgba(255,255,255,0.7)';

export const TutorialReels: ReelConfig[] = [
  {
    id: 'T1',
    title: 'What Is A Stock?',
    visual: { type: 'emojiStoryLineChart' },
    lines: [
      line(0, 'Every company you\'ve ever used', 18, muted),
      line(1200, 'has a price.', 32, '#ffffff', { fontWeight: '700' }),
      line(2400, 'Apple. Tesla. Google.', 22, '#00ff88', { fontWeight: '700' }),
      line(3600, 'When you buy a stock —', 18, 'rgba(255,255,255,0.7)'),
      line(4800, 'you buy a piece.', 36, '#ffffff', { fontWeight: '700' }),
      line(6200, 'When the company grows —', 16, mutedLight),
      line(7200, 'your piece grows.', 32, '#00ff88', { fontWeight: '700' }),
      line(8600, 'That\'s it.', 24, mutedLight, { fontStyle: 'italic' }),
      line(9800, 'Ownership. In something real.', 22, '#ffffff'),
    ],
    duration: 0,
    goDeeper:
      'A stock is a small piece of ownership in a company. When a company wants to raise money it divides itself into millions of tiny pieces called shares or stocks. It sells these pieces to the public. You buy one of those pieces — you now own a tiny fraction of that company. If the company grows and becomes more valuable your piece becomes more valuable too. If the company struggles your piece loses value. This is the fundamental idea behind stocks. Ownership. Participation. Shared outcome. When you hear someone say they bought Apple stock they bought a tiny ownership stake in one of the most valuable companies in history. Every dollar Apple earns makes their stake worth slightly more. That is what you are learning to do.',
  },
  {
    id: 'T2',
    title: 'How Does Price Move?',
    visual: { type: 'scaleCandlestick' },
    lines: [
      line(0, 'Price doesn\'t move because of math.', 20, mutedDark),
      line(1400, 'It moves because of people.', 32, '#ffffff', { fontWeight: '700' }),
      line(2800, 'More buyers than sellers —', 18, muted),
      line(3600, 'price goes UP. ↑', 40, '#00ff88', { fontWeight: '700' }),
      line(5000, 'More sellers than buyers —', 18, muted),
      line(5800, 'price goes DOWN. ↓', 40, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(7200, 'Every news headline.', 16, mutedLight),
      line(8000, 'Every earnings report.', 16, mutedLight),
      line(8800, 'Every rumour.', 16, mutedLight),
      line(9600, 'Human psychology. At scale.', 24, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Stock prices move because of supply and demand. When more people want to buy a stock than sell it the price goes up. When more people want to sell than buy the price goes down. Why do people want to buy? Because they believe the company will be worth more in the future. Why do they sell? Because they need cash, they are worried about the future, or they think the price has peaked. News affects this dramatically. If Apple reports record profits more people want to buy and price rises. If Apple faces a government investigation more people want to sell and price falls. At its core every price movement is just the collective psychology of millions of people playing out in real time. Fear. Greed. Hope. Panic. That is what moves prices. Understanding this is the foundation of everything.',
  },
  {
    id: 'T3',
    title: 'What Is Profit In Trading?',
    visual: { type: 'comparisonBoxes' },
    lines: [
      line(0, 'Buy low.', 40, '#ffffff', { fontWeight: '700' }),
      line(1000, 'Sell high.', 40, '#00ff88', { fontWeight: '700' }),
      line(2200, 'The difference is yours.', 22, mutedDark),
      line(3600, 'Trader A: bought at $100.', 18, muted),
      line(4600, 'Trader B: bought at $130.', 18, muted),
      line(5600, 'Same stock. Same exit at $160.', 18, mutedLight),
      line(7000, '46% difference.', 36, '#ffffff', { fontWeight: '700' }),
      line(8200, 'Entry timing is everything.', 22, '#00ff88'),
      line(9400, 'That\'s the real skill.', 24, '#ffffff', { fontStyle: 'italic' }),
    ],
    duration: 0,
    goDeeper:
      'Profit in trading is simple in theory. You buy something at a low price. You sell it at a higher price. The difference is your profit. If you buy a stock at $100 and sell it at $130 your profit is $30 per share or 30%. But here is what nobody tells beginners — the price you pay when you enter completely determines your maximum profit potential. Two traders buying the same stock at different prices will have completely different results even if they sell at the exact same time. This is why entry timing is as important as picking the right stock. Entering late means you have already missed most of the opportunity. EdgeFlow teaches you to find the right moment to enter so your profit potential is maximised before you even begin.',
  },
  {
    id: 'T4',
    title: 'How To Read A Chart',
    visual: { type: 'annotatedCandlestick' },
    lines: [
      line(0, 'Every candle is a story.', 28, '#ffffff', { fontWeight: '700' }),
      line(1400, 'Green = buyers won that day.', 22, '#00ff88', { fontWeight: '700' }),
      line(2600, 'Red = sellers won that day.', 22, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(3800, 'String them together —', 18, muted),
      line(4800, 'you see who\'s in control.', 28, '#ffffff', { fontWeight: '700' }),
      line(6200, 'Higher highs.', 24, '#00ff88'),
      line(7000, 'Higher lows.', 24, '#00ff88'),
      line(7800, '= UPTREND ↑', 40, '#00ff88', { fontWeight: '700' }),
      line(9200, 'This is the language of money.', 20, mutedDark),
      line(10400, 'You\'re learning to speak it.', 22, '#ffffff', { fontStyle: 'italic' }),
    ],
    duration: 0,
    goDeeper:
      'A price chart shows you the complete history of a stock\'s price over time. The horizontal axis is time — left is older, right is more recent. The vertical axis is price — higher up means higher price. Each candle represents one period — a day, a week, or a month. A green candle means the price closed higher than it opened — buyers were in control. A red candle means the price closed lower than it opened — sellers were in control. The body of the candle shows the opening and closing price. The thin lines above and below called wicks show the highest and lowest price reached during that period. When you can read these patterns you are reading the collective decisions of millions of people. You are seeing fear and greed visualised. Higher highs and higher lows means buyers are consistently in control. Lower highs and lower lows means sellers are consistently winning. This visual language is used by every professional trader in the world every single day.',
  },
  {
    id: 'T5',
    title: 'What Are You Actually Doing When You Trade?',
    visual: { type: 'accountRaceSplit' },
    lines: [
      line(0, 'When you trade —', 20, muted),
      line(1000, 'you make a prediction.', 30, '#ffffff', { fontWeight: '700' }),
      line(2200, 'And put money behind it.', 22, mutedDark),
      line(3400, 'Someone is always on the other side.', 18, mutedLight),
      line(4600, 'One of you is right.', 26, '#ffffff', { fontWeight: '700' }),
      line(5800, 'But being right isn\'t enough.', 20, muted),
      line(7000, 'How much you risk when wrong —', 18, muted),
      line(8000, 'determines if you survive.', 32, '#00ff88', { fontWeight: '700' }),
      line(9400, 'That\'s the edge.', 28, '#ffffff', { fontStyle: 'italic' }),
    ],
    duration: 0,
    goDeeper:
      'When you trade you are making a prediction about the future. You are saying I believe this stock will be worth more than it is right now at some point in the future. And you are putting real money behind that belief. The person selling to you believes the opposite. They think the price will go down or stop going up. One of you will be right. The market determines who. But here is the critical insight that most beginners miss: being right more than 50% of the time is not enough to be profitable. If you risk $1000 when wrong and only make $200 when right you will lose money even with a 70% win rate. The secret is risk management. How much you risk when wrong determines whether you survive long enough for your wins to compound. EdgeFlow teaches you this skill specifically.',
  },
];

export const Level1Reels: ReelConfig[] = [
  {
    id: 'L1_1',
    title: 'What Is Buy And Hold?',
    visual: { type: 'timelineChart' },
    lines: [
      line(0, 'The simplest strategy in existence.', 22, mutedDark),
      line(1600, 'Find something good.', 28, '#ffffff', { fontWeight: '700' }),
      line(2600, 'Buy it.', 44, '#00ff88', { fontWeight: '700' }),
      line(3600, 'Hold it.', 44, '#00ff88', { fontWeight: '700' }),
      line(4600, 'Wait.', 56, '#ffffff', { fontWeight: '700' }),
      line(6000, 'Every dip felt like disaster.', 18, mutedLight),
      line(7200, 'None of them were.', 24, '#ffffff', { fontWeight: '700' }),
      line(8600, 'Patience is the strategy.', 32, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Buy and Hold is the most powerful simple strategy ever proven to work consistently. You identify a quality company with a clear long-term uptrend. You buy shares. You hold them through everything — crashes, corrections, recessions, panics. You sell eventually at a much higher price. Warren Buffett built the greatest investment track record in history using essentially this strategy. Apple stock adjusted for splits was worth $0.37 in 2003. In 2024 it reached $190. That is a 51,000% return for doing almost nothing except not panicking. The strategy\'s only enemy is human emotion. When prices drop your brain screams sell. The Buy and Hold trader ignores that scream. They understand that every great stock drops multiple times on its way to being extraordinary. The people who held Apple through the 2008 crash, the 2020 crash, the 2022 crash — they won. Every single time.',
  },
  {
    id: 'L1_2',
    title: 'Why Patience Beats Panic',
    visual: { type: 'twoTraderStory' },
    lines: [
      line(0, 'Stock drops after you buy.', 22, mutedDark),
      line(1200, 'Every instinct screams:', 18, muted),
      line(1800, 'SELL. GET OUT. NOW.', 36, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(3200, 'Most beginners listen.', 20, muted),
      line(4400, 'They sell at the bottom.', 22, 'rgba(255,80,80,0.8)'),
      line(5400, 'Then watch it recover.', 20, muted),
      line(6400, 'Then buy again near the top.', 20, 'rgba(255,80,80,0.8)'),
      line(7600, 'Repeat until broke.', 28, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(9000, 'The cure: decide before the drop.', 20, mutedDark),
      line(10400, 'Drops are normal. They end.', 28, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Your brain is wired to protect you from loss. This was useful 50,000 years ago when avoiding danger meant survival. In trading it is catastrophic. When a stock drops 15% after you buy it your amygdala — the fear centre of your brain — fires as if you are in physical danger. The urge to sell and stop the pain is overwhelming. Most beginners act on this urge. They sell. They lock in a real loss. Then they watch in horror as the stock recovers and surpasses where they bought it. Then they buy again near the top because now it feels safe. Then it drops again. This cycle — buy, dip, panic sell, recover, regret, buy again at top — is how most beginners lose money not from bad stock picks but from bad timing driven by emotion. The solution is not to be emotionless. It is to make your decision before the drop happens. Decide in advance: I will hold through any drop under X%. When the drop happens you are not deciding — you are executing a plan you already made.',
  },
  {
    id: 'L1_3',
    title: 'Reading An Upward Trend',
    visual: { type: 'annotatedTrendChart' },
    lines: [
      line(0, 'An uptrend doesn\'t go straight up.', 22, mutedDark),
      line(1400, 'Nothing does.', 30, '#ffffff', { fontWeight: '700' }),
      line(2600, 'It rises.', 28, '#00ff88'),
      line(3400, 'Pulls back.', 22, muted),
      line(4200, 'Rises higher.', 30, '#00ff88'),
      line(5000, 'Pulls back less.', 20, mutedLight),
      line(5800, 'Rises higher again.', 34, '#00ff88', { fontWeight: '700' }),
      line(7200, 'Higher highs.', 26, '#ffffff', { fontWeight: '700' }),
      line(8000, 'Higher lows.', 26, '#ffffff', { fontWeight: '700' }),
      line(8800, 'That\'s confirmed uptrend.', 22, mutedDark, { fontStyle: 'italic' }),
      line(9800, 'Buyers are in control.', 32, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'An upward trend has one defining characteristic: the price makes higher highs and higher lows over time. Higher highs means each new peak is above the previous peak. The buyers are getting more aggressive — they are willing to pay more each time. Higher lows means each pullback stops at a higher level than the previous pullback. Even when sellers temporarily take control they cannot push price down as far as before — buyers step in sooner. Together these two patterns confirm that buyers are dominating. They are in control. The trend is your evidence. When you see higher highs and higher lows you know one thing for certain: more people want to own this stock than sell it. That is the most powerful signal in markets. Your job in Level 1 is simply to find this pattern, enter during one of the pullbacks, and hold until the trend ends.',
  },
];

export const Level2Reels: ReelConfig[] = [
  {
    id: 'L2_1',
    title: 'What Is A Trend?',
    visual: { type: 'threeTrendCharts' },
    lines: [
      line(0, 'Markets move in one of three directions.', 20, mutedDark),
      line(1600, 'Up. Down. Sideways.', 36, '#ffffff', { fontWeight: '700' }),
      line(3000, 'Most beginners trade all three.', 18, mutedLight),
      line(4200, 'Professionals wait for the clear ones.', 22, '#ffffff', { fontWeight: '700' }),
      line(5600, 'Can\'t define the direction in one word?', 18, muted),
      line(6800, 'Don\'t trade.', 40, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(8200, 'Trade WITH the trend.', 28, '#00ff88', { fontWeight: '700' }),
      line(9200, 'Never against it.', 28, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'A trend is the general direction a market is moving over a defined period. An uptrend means the stock is consistently making new highs. Each time it pulls back it finds support at a higher level than before and pushes to a new high. A downtrend is the opposite — consistently lower highs and lower lows. The sellers are in control. A sideways market — also called consolidation — is when the stock bounces between a price range with no clear directional conviction. The most important skill in Level 2 is identifying which of these three conditions exists before you consider any trade. Entering a trade without knowing the trend direction is like driving without knowing which way the road goes. It is the first question you must answer. Every time. Before anything else.',
  },
  {
    id: 'L2_2',
    title: 'Uptrend vs Downtrend vs Sideways',
    visual: { type: 'threePanelData' },
    lines: [
      line(0, 'Uptrend.', 44, '#00ff88', { fontWeight: '700' }),
      line(800, 'Buy the pullbacks.', 22, mutedDark),
      line(2200, 'Downtrend.', 44, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(3000, 'Stay out.', 22, mutedDark),
      line(4400, 'Sideways.', 44, 'rgba(255,215,0,1)', { fontWeight: '700' }),
      line(5200, 'Wait for the breakout.', 22, mutedDark),
      line(6600, 'Knowing what NOT to trade', 20, muted),
      line(7600, 'is a skill.', 32, '#00ff88', { fontWeight: '700' }),
      line(9000, 'Pick your battle. Win more.', 24, '#ffffff', { fontStyle: 'italic' }),
    ],
    duration: 0,
    goDeeper:
      'Real historical data shows exactly why trend identification matters. Apple from January to June 2023 rose 46% in a clear uptrend. Anyone who bought pullbacks during that period made significant profit. Meta Platforms from February to October 2022 fell 73% in one of the worst downtrends in tech history. Anyone who tried to buy the dips and catch a bottom lost enormous amounts of money. The S&P 500 spent much of April to June 2023 in sideways consolidation — barely moving, trading costs eating any small gains. The lesson is not just to trade the uptrend. It is to recognise all three conditions and to have a clear rule for each. Uptrend: look for pullback entries. Downtrend: do not trade it until it reverses. Sideways: reduce size dramatically or wait. This three-phase awareness is what Level 2 teaches.',
  },
  {
    id: 'L2_3',
    title: 'How To Identify A Trend On A Chart',
    visual: { type: 'stepByStepTrend' },
    lines: [
      line(0, 'Look at the last ten candles.', 20, mutedDark),
      line(1600, 'Ask two questions.', 28, '#ffffff', { fontWeight: '700' }),
      line(2800, 'Are the peaks getting higher?', 22, muted),
      line(4000, 'Are the valleys getting higher?', 22, muted),
      line(5400, 'Both yes —', 22, mutedDark),
      line(6200, 'UPTREND ✓', 44, '#00ff88', { fontWeight: '700' }),
      line(7600, 'Draw the trend line.', 20, muted),
      line(8400, 'Price above it: trend intact.', 20, '#00ff88'),
      line(9200, 'Price breaks below: warning.', 20, 'rgba(255,80,80,0.9)'),
      line(10400, 'That line changes everything.', 26, '#ffffff', { fontStyle: 'italic' }),
    ],
    duration: 0,
    goDeeper:
      'Identifying a trend is a skill that takes minutes to learn but a lifetime to master. Start with the most recent 10 to 15 candles on your chart. Look at the peaks — the high points between pullbacks. Are they getting progressively higher? Now look at the valleys — the low points of each pullback. Are they also getting progressively higher? If both peaks and valleys are rising you are looking at a confirmed uptrend. The next step is to draw a trend line. Connect at least two of the valley low points with a straight line and extend it forward. This line represents the boundary of the trend. As long as price stays above this line the trend is intact. When price breaks decisively below this line something has changed. This is your warning signal. Not a guarantee of reversal but a signal that demands attention. This simple tool — trend line — is used by professional traders at every level every single day.',
  },
  {
    id: 'L2_4',
    title: 'The Cardinal Rule: Trade With The Trend',
    visual: { type: 'salmonFlow' },
    lines: [
      line(0, 'The trend is your friend.', 32, '#ffffff', { fontWeight: '700' }),
      line(1200, 'Until it ends.', 32, '#00ff88', { fontWeight: '700' }),
      line(2600, 'Stop fighting it.', 24, mutedDark),
      line(3800, 'Stop trying to be clever.', 22, muted),
      line(5000, 'The market moves for a reason.', 20, muted),
      line(6200, 'Millions of decisions. One direction.', 22, '#ffffff', { fontWeight: '700' }),
      line(7600, 'Fighting trends is how beginners lose.', 18, 'rgba(255,80,80,0.8)'),
      line(8800, 'Don\'t fight it.', 36, '#ffffff', { fontWeight: '700' }),
      line(9800, 'Flow with it.', 36, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'There is a reason this principle has been repeated in trading books for over a century: it works. The trend is your friend until it ends. A trend exists because the majority of market participants have reached a collective conclusion about a stock\'s direction. Millions of individual decisions are all pointing the same way. When you trade against this collective momentum you are not being smart. You are being stubborn. You might be right occasionally. But over hundreds of trades fighting the trend will consistently lose money. The market does not care about your opinion. It does not care about your analysis. It moves where the collective wants it to move. Your only job — and it is a powerful job — is to identify where the collective is pushing price and go with it. This sounds simple. In practice it requires discipline because the most tempting trades are often counter-trend. A stock has fallen 40% and looks cheap. Fight that urge. If the trend is down the stock can fall another 40%. Trade with the trend. Not against it. This is the cardinal rule.',
  },
];

export const Level3Reels: ReelConfig[] = [
  {
    id: 'L3_1',
    title: 'Why Entry Timing Kills Your Profit',
    visual: { type: 'calculatorRace' },
    lines: [
      line(0, 'Two traders. Same stock. Same exit.', 20, mutedDark),
      line(1400, 'Trader A: bought at $100.', 20, '#00ff88'),
      line(2400, '+60% profit.', 44, '#00ff88', { fontWeight: '700' }),
      line(3600, 'Trader B: bought at $140.', 20, 'rgba(255,215,0,1)'),
      line(4600, '+14% profit.', 44, 'rgba(255,215,0,1)', { fontWeight: '700' }),
      line(6000, 'Same stock.', 20, mutedLight),
      line(6800, 'Same exit.', 20, mutedLight),
      line(7600, '46% difference.', 36, '#ffffff', { fontWeight: '700' }),
      line(8800, 'The price you pay —', 18, muted),
      line(9600, 'determines everything.', 32, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Entry timing is perhaps the most underestimated variable in trading. Most beginners focus entirely on which stock to buy. Professionals focus equally on when to buy it. Two traders buying the exact same stock can have completely different outcomes based solely on their entry price. Imagine Apple stock trading at $150. One trader identifies an uptrend and waits for a pullback. Apple dips to $135 during a market correction. They enter at $135. Apple later reaches $190. Their profit is 40.7%. A second trader sees Apple at $150, gets excited about the uptrend, and enters immediately. Apple goes to $190. Their profit is 26.7%. Same stock. Same exit. Different entry. The difference in profit is almost 14 percentage points — entirely due to patience at the entry. This is the lesson of Level 3. Waiting for the pullback entry is not just nice to have. It is the difference between good results and excellent results.',
  },
  {
    id: 'L3_2',
    title: 'What Is A Late Entry?',
    visual: { type: 'fomoParty' },
    lines: [
      line(0, 'Stock\'s been rising for weeks.', 20, muted),
      line(1200, 'Everyone\'s talking about it.', 20, muted),
      line(2200, 'You buy.', 36, '#ffffff', { fontWeight: '700' }),
      line(3200, 'It immediately reverses.', 32, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(4600, 'You arrived at the party —', 18, mutedLight),
      line(5400, 'as everyone was leaving.', 24, 'rgba(255,80,80,0.8)'),
      line(6600, 'This is called chasing.', 28, '#ffffff', { fontWeight: '700' }),
      line(7800, 'Excitement is a RED FLAG.', 26, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(9000, 'Not a green light.', 26, 'rgba(255,80,80,0.8)'),
      line(10200, 'If you missed it — let it go.', 28, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Chasing is one of the most expensive habits in trading. It happens when you see a stock that has already made a large move, feel the fear of missing out, and enter anyway. The psychology is powerful — the stock is in the news, friends are talking about it, social media is full of people celebrating their gains. Your brain interprets this excitement as safety: if everyone is buying it must be good. This is backwards. By the time everyone is talking about a stock the easy money has already been made. The people celebrating their gains bought months earlier when nobody was paying attention. You are seeing their success story at the exact moment the story is ending. The professionals who made those gains are now looking for the exit. Your buying gives them liquidity to sell. You become the last buyer at the top. The antidote is a simple rule: if I am excited about a trade because I have seen it going up I will not enter. The best entries are boring. Nobody is talking about them yet. That is when the opportunity exists.',
  },
  {
    id: 'L3_3',
    title: 'How To Spot A Good Entry Point',
    visual: { type: 'entryChecklist' },
    lines: [
      line(0, 'A good entry has exactly three conditions.', 20, mutedDark),
      line(1600, 'One: the trend is clear.', 26, '#00ff88', { fontWeight: '700' }),
      line(2800, 'Two: price has pulled back.', 26, '#00ff88', { fontWeight: '700' }),
      line(4000, 'Three: the pullback is stabilising.', 26, '#00ff88', { fontWeight: '700' }),
      line(5400, 'All three? Entry window open.', 22, '#ffffff', { fontWeight: '700' }),
      line(6600, 'Missing any one?', 20, muted),
      line(7400, 'Wait.', 56, 'rgba(255,80,80,0.7)', { fontWeight: '700' }),
      line(8600, 'The window will come again.', 20, muted),
      line(9600, 'Patience at entry = profit later.', 26, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'A good entry point is not random and it is not about predicting the future. It is about entering at a point where the risk is low and the reward potential is high. The three criteria exist for specific reasons. First — confirming the trend means you are trading with momentum not against it. Second — waiting for a pullback means you are entering at a temporarily cheaper price before the trend continues. You are not chasing. Third — waiting for stabilisation means the selling pressure from the pullback is exhausting. Buyers are beginning to step in again. The stock is coiling before the next move up. When all three conditions exist simultaneously you have found the lowest risk entry point in that uptrend. Not the absolute bottom — nobody can find that consistently. But a genuinely good entry with the trend, after a pullback, as momentum is returning. This is the professional approach to entry timing.',
  },
  {
    id: 'L3_4',
    title: 'The Cost Of Waiting Too Long',
    visual: { type: 'countdownEntry' },
    lines: [
      line(0, 'Two kinds of late.', 32, '#ffffff', { fontWeight: '700' }),
      line(1400, 'Kind 1: missed most profit.', 20, 'rgba(255,215,0,1)'),
      line(2400, 'Painful. Recoverable.', 18, mutedLight, { fontStyle: 'italic' }),
      line(3600, 'Kind 2: entered right before reversal.', 20, 'rgba(255,80,80,0.9)'),
      line(4800, 'Not just missed profit —', 20, muted),
      line(5600, 'actual loss.', 44, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(7000, 'The market rewards patience.', 20, mutedDark),
      line(8200, 'Not hesitation.', 24, '#ffffff', { fontWeight: '700' }),
      line(9400, 'Good entry at right time', 18, muted),
      line(10200, '> perfect entry too late.', 24, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Waiting too long creates two distinct problems. The first is entering after the optimal point — the price has already moved significantly from where the best risk-reward existed. You can still make money but your potential return is compressed. You paid $140 instead of $100 for a stock going to $160. You make 14% instead of 60%. Disappointing but not catastrophic. The second and more dangerous problem is entering right before a reversal. You have watched the stock climb for so long that by the time you feel safe enough to enter it is about to turn. You buy at $158. The trend ends at $162. Price falls to $130. Now you are not late — you are trapped with a loss. The discipline required in Level 3 is to never enter after the window has closed. If you missed the pullback entry and the stock has recovered to a new high — that entry window is gone. Do not chase it. Wait for the next pullback. There will always be another one.',
  },
];

export const Level4Reels: ReelConfig[] = [
  {
    id: 'L4_1',
    title: 'What Is Overtrading?',
    visual: { type: 'dashboardRace' },
    lines: [
      line(0, 'More trades is not more money.', 28, '#ffffff', { fontWeight: '700' }),
      line(1400, 'Every trade has a cost.', 22, mutedDark),
      line(2400, 'Fees. Risk. Energy.', 20, 'rgba(255,80,80,0.8)'),
      line(3600, '47 trades in a day = gambling.', 22, 'rgba(255,80,80,0.9)', { fontWeight: '700' }),
      line(5000, '3 trades in a week = professional.', 22, '#00ff88', { fontWeight: '700' }),
      line(6400, 'Beginners trade out of boredom.', 18, mutedLight),
      line(7400, 'Professionals trade out of conviction.', 22, '#ffffff', { fontWeight: '700' }),
      line(8800, 'Inactivity is sometimes —', 18, muted),
      line(9600, 'the best trade you can make.', 26, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Overtrading is the silent account killer. It happens when a trader takes positions not because a genuinely high-quality setup exists but because they are bored, impulsive, or feel pressure to be active. Every unnecessary trade has multiple costs. Direct costs include brokerage fees and spreads. Indirect costs include the psychological energy spent managing positions, the capital tied up in bad trades that could have been used for good ones, and the losses that accumulate from low-quality entries. Professional traders at major funds might take 3 to 5 carefully selected trades per week. They have identified high quality setups that meet all their criteria. The other 95% of market action they simply watch. Beginners who trade constantly and professionals who trade selectively are watching the same market every day. The difference is that professionals have a rule: if it doesn\'t meet all my criteria I don\'t touch it. That discipline is what Level 4 builds.',
  },
  {
    id: 'L4_2',
    title: 'How To Evaluate A Setup',
    visual: { type: 'questionCards' },
    lines: [
      line(0, 'Before every single trade —', 20, mutedDark),
      line(1200, 'three questions.', 36, '#ffffff', { fontWeight: '700' }),
      line(2400, 'Is the trend clear?', 26, '#00ff88'),
      line(3600, 'Is this a pullback entry?', 26, '#00ff88'),
      line(4800, 'Is reward at least 2x risk?', 26, '#00ff88'),
      line(6200, 'All yes — consider the trade.', 22, '#ffffff', { fontWeight: '700' }),
      line(7400, 'Any no —', 24, muted),
      line(8000, 'skip.', 48, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(9200, 'Without. Exception.', 28, '#ffffff', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'A pre-trade checklist is the single most practical tool you can add to your trading. Before entering any position you must be able to answer yes to every item on the list. Is the trend clear? If you cannot define the direction in one word — up, down, or sideways — the trend is not clear enough. Do not trade. Is this a pullback entry? Are you entering at a temporarily lower price within an uptrend or are you chasing a move that has already happened? If you are chasing — do not trade. Is the potential reward at least twice the potential risk? If you are risking $100 you need a realistic target of at least $200. If the math does not work in your favour — do not trade. The power of this checklist is not in any individual question. It is in the habit of asking all three every single time. It eliminates emotional trades. It eliminates boredom trades. It eliminates FOMO trades. If the setup cannot pass all three it is not a setup — it is noise.',
  },
  {
    id: 'L4_3',
    title: 'The Cost Of A Bad Decision',
    visual: { type: 'compoundDamage' },
    lines: [
      line(0, 'Every bad trade does two things.', 22, mutedDark),
      line(1400, 'It costs you money directly.', 24, 'rgba(255,80,80,0.9)'),
      line(2600, 'And it shrinks your next good trade.', 22, 'rgba(255,80,80,0.7)'),
      line(4000, '5 bad trades: $10,000 → $7,500.', 20, 'rgba(255,80,80,0.8)'),
      line(5400, 'Good trades from $7,500:', 18, mutedLight),
      line(6200, 'smaller base, smaller gains.', 20, 'rgba(255,80,80,0.7)'),
      line(7400, 'Bad decisions compound negatively.', 22, mutedDark),
      line(8600, 'Good decisions compound positively.', 22, '#00ff88'),
      line(9800, 'Protect the base.', 36, '#00ff88', { fontWeight: '700' }),
      line(10600, 'Everything else follows.', 24, '#ffffff', { fontStyle: 'italic' }),
    ],
    duration: 0,
    goDeeper:
      'The compounding damage of bad decisions is one of the most underappreciated concepts in trading. When you make an unnecessary trade and lose money you suffer two simultaneous costs. The first is the direct loss — money leaves your account. The second is the opportunity cost — that money can no longer be deployed in good trades. Imagine starting with $10,000 and making 5 avoidable losses of $500 each. You now have $7,500. Your good trades from this point — even if they return 5% each — generate $375 per trade instead of $500. The base from which you compound is permanently smaller. Over time this gap widens dramatically. The trader who avoided those 5 bad trades and started good trades from $10,000 generates 33% more in absolute dollar terms even with identical percentage returns. Protecting your capital from unnecessary losses is not defensive thinking. It is the most powerful offensive move you can make.',
  },
  {
    id: 'L4_4',
    title: 'Selective Trading: Less Is More',
    visual: { type: 'sniperVsMachineGun' },
    lines: [
      line(0, 'The best traders share one trait.', 22, mutedDark),
      line(1400, 'They are ruthlessly selective.', 32, '#ffffff', { fontWeight: '700' }),
      line(2800, 'They see the same setups as everyone.', 18, muted),
      line(4000, 'They ignore 90% of them.', 28, '#00ff88', { fontWeight: '700' }),
      line(5400, 'Why? Those 90% don\'t qualify.', 20, muted),
      line(6600, 'They wait for the 10% that do.', 22, '#ffffff', { fontWeight: '700' }),
      line(7800, 'Then act with full conviction.', 22, '#00ff88'),
      line(9200, 'You are not rewarded for frequency.', 18, mutedLight),
      line(10000, 'You are rewarded for quality.', 32, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'The sniper metaphor captures the essence of professional trading better than almost anything else. A sniper does not fire constantly. They wait. They observe. They identify the perfect moment and then act with absolute precision and conviction. The machine gunner fires constantly hoping volume creates results. In war the sniper wins. In trading the selective trader wins. Ruthless selectivity means having criteria so clear and standards so high that most apparent opportunities do not qualify. When a genuine A-grade setup appears the selective trader acts immediately and with full position size. When anything less appears they do nothing. This approach produces something counterintuitive: fewer total trades but better total results. The trades that do not meet criteria are often the ones that would have lost money. By not taking them you save capital for the ones that will make money. Quality over quantity is not just a nice saying. It is the mathematical reality of trading.',
  },
];

export const Level5Reels: ReelConfig[] = [
  {
    id: 'L5_1',
    title: 'What Is Risk In Trading?',
    visual: { type: 'tightrope' },
    lines: [
      line(0, 'Every trade you make carries risk.', 22, mutedDark),
      line(1400, 'No exceptions.', 36, '#ffffff', { fontWeight: '700' }),
      line(2600, 'The question is never —', 18, mutedLight),
      line(3400, 'does risk exist?', 22, muted),
      line(4400, 'It always does.', 28, 'rgba(255,80,80,0.9)', { fontWeight: '700' }),
      line(5600, 'The question is:', 18, muted),
      line(6400, 'how much are you willing to lose?', 26, '#ffffff', { fontWeight: '700' }),
      line(7800, 'Decide before you enter.', 26, '#00ff88', { fontWeight: '700' }),
      line(9000, 'Controlled risk = survival.', 32, '#00ff88', { fontWeight: '700' }),
      line(10200, 'Uncontrolled risk = one trade ends everything.', 18, 'rgba(255,80,80,0.8)'),
    ],
    duration: 0,
    goDeeper:
      'Risk management is not about avoiding risk. Risk is unavoidable in trading — every position you take can go against you. Risk management is about deciding in advance exactly how much you are willing to lose on any single trade and then structuring your position so that if the worst happens your loss is contained within that limit. Professional traders think in terms of risk first. Before they think about how much they can make they think about how much they can lose. They decide: on this trade I am willing to lose a maximum of 2% of my account. That decision is made before they enter — with a clear head and no emotional involvement. When the trade is live and it starts going against them they do not need to make any decisions. The decision was already made. The stop loss executes it automatically. This pre-commitment to maximum loss is what separates traders who survive long-term from those who blow up their accounts on a single bad trade.',
  },
  {
    id: 'L5_2',
    title: 'Position Sizing: How Much To Risk',
    visual: { type: 'positionSizingRace' },
    lines: [
      line(0, 'Professional rule:', 18, mutedLight),
      line(800, 'never risk more than 1-2% per trade.', 28, '#00ff88', { fontWeight: '700' }),
      line(2200, 'Sounds small?', 22, muted, { fontStyle: 'italic' }),
      line(3200, 'That\'s the point.', 32, '#ffffff', { fontWeight: '700' }),
      line(4400, '10 losses in a row at 2% risk:', 18, muted),
      line(5400, '$8,171 remaining.', 32, '#00ff88', { fontWeight: '700' }),
      line(6600, 'STILL IN THE GAME.', 28, '#00ff88', { fontWeight: '700' }),
      line(7800, '3 losses at 50% risk:', 18, muted),
      line(8600, '$1,250 remaining.', 32, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(9600, 'Survive first.', 36, '#ffffff', { fontWeight: '700' }),
      line(10400, 'Profit follows.', 36, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Position sizing is the most mechanical yet most important aspect of risk management. It answers one question: how many shares or how much capital do I deploy in this trade? The professional standard is to risk no more than 1% to 2% of your total account on any single trade. On a $10,000 account that means risking $100 to $200 per trade. If you set a stop loss that would result in a $100 loss on your position then your position size is calibrated to keep your risk within that limit. This approach has a remarkable property: it makes you nearly indestructible in the short term. Even an unusually bad run of 10 consecutive losses at 2% risk per trade leaves you with over 80% of your capital intact. You are still in the game. You can continue. The trader who risks 50% per trade is three bad trades away from having 87.5% of their capital gone. There is no recovery from that psychologically or financially. Small position sizes are not conservative — they are the foundation of long-term compounding.',
  },
  {
    id: 'L5_3',
    title: 'Stop Losses: Your Safety Net',
    visual: { type: 'stopLossCompare' },
    lines: [
      line(0, 'A stop loss is a decision —', 22, mutedDark),
      line(1200, 'made before the trade.', 28, '#ffffff', { fontWeight: '700' }),
      line(2400, 'With a clear head.', 22, '#00ff88'),
      line(3600, 'If price reaches X —', 18, muted),
      line(4400, 'I exit. No questions.', 28, '#ffffff', { fontWeight: '700' }),
      line(5600, 'No hope. No averaging down.', 20, 'rgba(255,80,80,0.7)'),
      line(6600, 'Just exit.', 36, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(7800, 'Without a stop loss:', 18, mutedLight),
      line(8600, 'small loss becomes catastrophe.', 26, 'rgba(255,80,80,0.9)'),
      line(9800, 'The stop loss protects everything else.', 22, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'A stop loss is the single most important defensive tool available to any trader. It is a pre-set instruction: if the price of this position falls to this level I will sell automatically. The key word is automatically. Without a stop loss every falling trade requires a new decision. And decisions made while watching money disappear in real time are almost always wrong. The brain under financial stress makes terrible choices — holding losses hoping for recovery, averaging down into falling stocks, refusing to accept that a trade was wrong. The stop loss removes all of this. You make the decision once, in advance, with a clear head: I am willing to lose a maximum of X on this trade. Once set you do not touch it. When it triggers you accept the small loss and move on. The traders who refuse to use stop losses typically experience the same pattern: many small wins followed by one catastrophic loss that wipes out months of gains. Stop losses prevent that catastrophe. They are not optional.',
  },
  {
    id: 'L5_4',
    title: 'Risk/Reward Ratio: The Math That Works In Your Favour',
    visual: { type: 'riskRewardScale' },
    lines: [
      line(0, 'Risk-reward ratio.', 32, '#ffffff', { fontWeight: '700' }),
      line(1200, 'The concept that changes everything.', 20, mutedDark),
      line(2400, 'Risk $5 to make $15.', 26, mutedDark),
      line(3400, 'That\'s 1:3.', 36, '#FFD700', { fontWeight: '700' }),
      line(4600, 'Wrong 60% of the time at 1:3 —', 18, muted),
      line(5800, 'still profitable.', 40, '#00ff88', { fontWeight: '700' }),
      line(7000, '6 losses: -$30.', 20, 'rgba(255,80,80,0.8)'),
      line(7800, '4 wins: +$60.', 20, '#00ff88'),
      line(8600, 'Net: +$30.', 36, '#00ff88', { fontWeight: '700' }),
      line(9800, 'The math works in your favour.', 22, '#ffffff', { fontStyle: 'italic' }),
      line(10600, 'Use it.', 32, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Risk-reward ratio is the mathematical foundation of profitable trading. It describes the relationship between how much you risk losing versus how much you stand to gain on any given trade. A 1:2 ratio means you risk $1 to potentially make $2. A 1:3 ratio means you risk $1 to potentially make $3. Here is why this matters so profoundly: with a 1:3 risk-reward ratio you can be wrong on the majority of your trades and still be profitable. If you take 10 trades at 1:3 and you are wrong 6 times and right 4 times — your 6 losses at $100 each total $600 lost. Your 4 wins at $300 each total $1,200 gained. Net result: +$600 despite a 60% loss rate. This is not luck — it is mathematics. The professional trader does not need to predict the market perfectly. They simply need to ensure that when they are right their wins are significantly larger than their losses when they are wrong. Never take a trade where the potential reward is less than twice the potential risk.',
  },
  {
    id: 'L5_5',
    title: 'The Psychology Of Loss',
    visual: { type: 'brainPsychology' },
    lines: [
      line(0, 'Losing $100 feels —', 20, mutedDark),
      line(1000, '2x more painful than gaining $100 feels good.', 22, 'rgba(255,80,80,0.9)'),
      line(2400, 'This is hardwired into you.', 22, mutedDark),
      line(3400, 'It causes three mistakes.', 20, muted),
      line(4200, 'Hold losers too long.', 22, 'rgba(255,80,80,0.8)'),
      line(5200, 'Exit winners too early.', 22, 'rgba(255,80,80,0.8)'),
      line(6200, 'Revenge trade after a loss.', 22, 'rgba(255,80,80,0.8)'),
      line(7400, 'All three lose money.', 28, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(8800, 'The solution: rules override feelings.', 22, '#ffffff', { fontWeight: '700' }),
      line(10000, 'Rules. Not feelings.', 36, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Loss aversion is one of the most documented phenomena in behavioural psychology. Nobel Prize winning research by Kahneman and Tversky proved that the psychological pain of losing a sum of money is approximately twice as powerful as the pleasure of gaining the equivalent amount. This means if you gain $100 you feel good. If you lose $100 you feel terrible — roughly twice as terrible as you felt good. In trading this asymmetry causes three specific destructive behaviours. Loss aversion causes traders to hold losing positions far longer than they should — the brain refuses to accept the loss as real until it is forced to. Fear of giving back profits causes traders to exit winning trades too early — taking $50 of a $200 potential gain because the brain wants to bank the win before it disappears. Revenge trading happens after losses when the emotional brain tries to recover the loss immediately through a larger impulsive trade. Every one of these behaviours is predictable. Every one can be countered with one tool: rules written in advance that override emotional responses in the moment.',
  },
];

export const Level6Reels: ReelConfig[] = [
  {
    id: 'L6_1',
    title: 'What Is A Trading Strategy?',
    visual: { type: 'chessStrategy' },
    lines: [
      line(0, 'A strategy is a set of rules —', 22, mutedDark),
      line(1200, 'you follow on every single trade.', 28, '#ffffff', { fontWeight: '700' }),
      line(2600, 'It answers every question —', 18, muted),
      line(3400, 'before the market opens.', 26, '#00ff88', { fontWeight: '700' }),
      line(4600, 'What conditions must exist?', 18, muted),
      line(5400, 'What is my exact entry?', 18, muted),
      line(6200, 'How much am I risking?', 18, muted),
      line(7000, 'Where is my stop? My target?', 18, muted),
      line(8200, 'Without a strategy —', 20, mutedLight),
      line(9000, 'you\'re gambling with extra steps.', 28, 'rgba(255,80,80,0.9)', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'A trading strategy is not a secret formula or a complex algorithm. It is a set of clearly defined rules that you follow consistently on every trade. Its purpose is to remove real-time decision making from the equation. Every decision that must be made during a live trade — while your emotions are engaged and your money is at stake — is a potentially bad decision. A strategy makes those decisions in advance, with a clear head, before any money is on the line. Your strategy answers: under what market conditions do I consider taking a trade? What specific entry criteria must be met? How much of my capital am I risking? Where exactly do I place my stop loss? Where is my profit target? When do I exit regardless of what happens? Having clear answers to all these questions before you enter any trade transforms you from a gambler reacting to market noise into a business operator executing a tested process. Level 6 is where all your previous knowledge crystallises into a personal trading system.',
  },
  {
    id: 'L6_2',
    title: 'Building Your Rules: The Checklist Approach',
    visual: { type: 'pilotChecklist' },
    lines: [
      line(0, 'The checklist is not bureaucracy.', 22, mutedDark),
      line(1400, 'It\'s protection from yourself.', 32, '#ffffff', { fontWeight: '700' }),
      line(2800, '6 questions. Every trade.', 28, '#00ff88', { fontWeight: '700' }),
      line(4000, 'Trend clear?', 22, mutedDark),
      line(4800, 'Pullback entry?', 22, mutedDark),
      line(5600, 'Quality setup?', 22, mutedDark),
      line(6400, 'Position size set?', 22, mutedDark),
      line(7200, 'Stop loss placed?', 22, mutedDark),
      line(8000, 'Reward ≥ 2x risk?', 22, mutedDark),
      line(9000, 'Any NO = don\'t trade.', 32, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(10200, 'The boring routine.', 18, mutedLight),
      line(10800, 'Extraordinary results.', 28, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Commercial pilots run the same pre-flight checklist on every single flight regardless of how many years they have flown. Not because they have forgotten how to fly. Because the checklist catches things that familiarity and confidence cause people to overlook. The same principle applies to trading. Your pre-trade checklist is run before every single trade you consider taking. It does not matter if you are certain the trade will work. It does not matter if the setup looks obvious. The checklist runs. Every item must pass. The reason professionals use checklists despite experience is precisely because experience creates dangerous overconfidence. The veteran pilot who skips the checklist is more dangerous than the rookie who follows it rigorously. The experienced trader who starts skipping checklist items because a setup feels obvious is the one who ends up taking trades that do not qualify and losing money. The checklist protects against the most dangerous trading state: confident overconfidence.',
  },
  {
    id: 'L6_3',
    title: 'Consistency Over Brilliance',
    visual: { type: 'consistencyRace' },
    lines: [
      line(0, 'You don\'t need to be brilliant.', 28, '#ffffff', { fontWeight: '700' }),
      line(1400, 'You need to be consistent.', 32, '#00ff88', { fontWeight: '700' }),
      line(2800, 'Account A: 2-3% every month.', 20, mutedDark),
      line(3800, 'No disasters. No drama.', 18, mutedLight, { fontStyle: 'italic' }),
      line(5000, 'Account B: 15% one month.', 20, 'rgba(255,215,0,0.9)'),
      line(5800, '-20% the next.', 24, 'rgba(255,80,80,1)', { fontWeight: '700' }),
      line(7000, '12 months later:', 18, mutedLight),
      line(7800, 'Account A: up 29%.', 28, '#00ff88', { fontWeight: '700' }),
      line(8600, 'Account B: down 15%.', 28, 'rgba(255,80,80,0.9)', { fontWeight: '700' }),
      line(9800, 'Consistency is compound interest.', 22, '#ffffff', { fontStyle: 'italic' }),
    ],
    duration: 0,
    goDeeper:
      'The most dangerous belief in trading is that success comes from finding extraordinary trades. It comes from executing an ordinary process extraordinarily consistently. A strategy that wins 55% of the time with proper risk management will outperform a strategy that wins 70% of the time but has inconsistent risk management. Why? Because the 30% of losses in the second strategy are allowed to run too large. One -30% month wipes out three +10% months. The mathematics of loss recovery are brutal: if you lose 30% of your account you need to gain 43% just to break even. If you lose 50% you need 100% to recover. This is why protecting capital through consistency is more powerful than chasing big wins. The consistent trader who makes 2-3% monthly with small drawdowns experiences the full power of compounding. $10,000 growing at 2.5% monthly becomes $13,449 in 12 months — a 34.5% gain. Calm, boring, consistent. It is the most powerful trading approach that exists.',
  },
  {
    id: 'L6_4',
    title: 'Tracking Your Trades: The Trading Journal',
    visual: { type: 'journalBoard' },
    lines: [
      line(0, 'Professional traders keep records.', 22, mutedDark),
      line(1400, 'Not to feel organised.', 18, mutedLight, { fontStyle: 'italic' }),
      line(2200, 'To find patterns.', 32, '#ffffff', { fontWeight: '700' }),
      line(3400, 'Which setups work for you?', 20, muted),
      line(4400, 'Which time of day?', 20, muted),
      line(5400, 'What emotional state?', 20, muted),
      line(6600, 'Without data you\'re guessing.', 24, 'rgba(255,80,80,0.8)'),
      line(7600, 'With data you\'re improving.', 24, '#00ff88', { fontWeight: '700' }),
      line(9000, 'Your journal is the most valuable tool —', 18, muted),
      line(9800, 'you will ever own.', 28, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Every elite professional in every performance-based field tracks their work meticulously. Athletes review game film. Surgeons track their outcomes. Traders journal their trades. The journal is not optional for serious traders — it is the mechanism of improvement. For every trade you record: the date and time, the setup that triggered your entry, your exact entry price, your stop loss level, your profit target, the actual outcome, and critically — a brief note on your emotional state when you entered. Over time patterns emerge that are invisible without this data. You might discover that you trade much better in the first hour of the day than the last. You might find that a specific setup has a 70% win rate while another consistently loses. You might notice that your worst trades happen when you are frustrated or bored. None of this is visible without data. The journal gives you data. Data gives you insight. Insight gives you improvement. No journal — no systematic improvement. It is that simple.',
  },
  {
    id: 'L6_5',
    title: 'The EdgeFlow Method: All Six Levels Combined',
    visual: { type: 'systemAssembly' },
    lines: [
      line(0, 'You now have a complete system.', 24, mutedDark),
      line(1400, 'Identify the trend.', 22, '#00ff88'),
      line(2200, 'Wait for the pullback.', 22, '#00ff88'),
      line(3000, 'Be selective.', 22, '#00ff88'),
      line(3800, 'Size your position.', 22, '#00ff88'),
      line(4600, 'Set your stop.', 22, '#00ff88'),
      line(5400, 'Follow the plan.', 22, '#00ff88'),
      line(6600, 'Not magic.', 20, mutedLight),
      line(7400, 'Not complex.', 20, mutedLight),
      line(8200, 'Disciplined application of simple rules.', 22, '#ffffff', { fontWeight: '700' }),
      line(9600, 'Discipline — not intelligence —', 18, muted),
      line(10400, 'is the edge.', 36, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'The EdgeFlow Method is not a proprietary secret. It is the distillation of what consistently profitable traders across all markets have in common. They identify the trend before entering any trade. They wait for a pullback entry that gives them a better price and better risk-reward than chasing. They are selective about which setups qualify — most apparent opportunities are rejected. They size their positions based on predetermined risk limits. They use stop losses on every trade without exception. They follow their checklist and their rules even when — especially when — their emotions are telling them to do something different. These six principles combined create a system that generates consistent results not from market prediction but from risk management and discipline. You do not need to be right most of the time. You need to manage your risk when you are wrong and let your rules run when you are right. That is the complete EdgeFlow Method.',
  },
];

export const Level7Reels: ReelConfig[] = [
  {
    id: 'L7_1',
    title: 'The Market Is Unpredictable — And That\'s Okay',
    visual: { type: 'winRateDashboard' },
    lines: [
      line(0, 'The best traders in the world —', 20, mutedDark),
      line(1200, 'are right 55 to 60% of the time.', 28, '#ffffff', { fontWeight: '700' }),
      line(2800, 'That\'s it.', 36, 'rgba(255,215,0,1)', { fontWeight: '700' }),
      line(4000, 'Wrong 4 out of 10 trades.', 22, muted),
      line(5000, 'Still building wealth.', 28, '#00ff88', { fontWeight: '700' }),
      line(6400, 'Because managing the 40% wrong —', 18, muted),
      line(7400, 'is the real skill.', 30, '#ffffff', { fontWeight: '700' }),
      line(8800, 'The market will always surprise you.', 20, muted),
      line(9800, 'Uncertainty is normal.', 24, '#00ff88'),
      line(10600, 'Panic is optional.', 28, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'One of the most liberating realisations in trading is that you do not need to be right most of the time to be profitable. The best hedge fund managers in the world have win rates of 55 to 60 percent. They are wrong on four out of ten trades. Yet they consistently generate returns that vastly outperform the market. How? Because when they are wrong their losses are small and controlled. When they are right their profits are large. The ratio of wins to losses in dollar terms — not just percentage terms — is what matters. A trader with a 40% win rate but a 1:3 risk-reward ratio on every trade is mathematically profitable. This understanding should completely change your relationship with uncertainty. You do not need to predict the market. You need to manage your risk when you are wrong and let your good trades run when you are right. Uncertainty is not your enemy. It is the environment in which your risk management system generates consistent returns.',
  },
  {
    id: 'L7_2',
    title: 'Volatility Is Normal — And Useful',
    visual: { type: 'oceanWaves' },
    lines: [
      line(0, 'Most beginners want calm markets.', 20, muted),
      line(1400, 'Professionals want the opposite.', 28, '#ffffff', { fontWeight: '700' }),
      line(2800, 'Volatility creates pullbacks.', 22, mutedDark),
      line(3800, 'Pullbacks = entry opportunities.', 26, '#00ff88', { fontWeight: '700' }),
      line(5000, 'Volatility creates price moves.', 22, mutedDark),
      line(6000, 'Price moves = profit opportunities.', 26, '#00ff88', { fontWeight: '700' }),
      line(7400, 'The problem was never volatility.', 20, muted),
      line(8400, 'The problem was no safety net.', 24, 'rgba(255,80,80,0.9)'),
      line(9600, 'With risk management:', 18, mutedLight),
      line(10400, 'volatility is your engine.', 32, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Volatility is the heartbeat of markets. Without volatility there is no movement. Without movement there is no profit opportunity. The traders who fear volatility are the ones without proper risk management. With stop losses and correct position sizing volatility becomes your friend not your enemy. Every large price move — up or down — is either a potential entry opportunity or a stop loss being triggered at its pre-planned level. Neither outcome is catastrophic. The entry opportunity generates profit. The stop loss limits your loss to its predetermined level. What changes in volatile conditions is the sizing. When markets are unusually volatile you reduce your position size proportionally. If a stock is moving 5% per day instead of 1% per day your stop loss needs to be wider to avoid being stopped out by normal noise. A wider stop with the same risk percentage means a smaller position. Same risk, adapted to conditions. This is what Level 7 teaches: how to take everything you have learned and apply it intelligently to whatever the market gives you.',
  },
  {
    id: 'L7_3',
    title: 'Adapting Your Strategy To Market Conditions',
    visual: { type: 'chameleonAdapt' },
    lines: [
      line(0, 'Your strategy is a framework.', 24, '#ffffff', { fontWeight: '700' }),
      line(1200, 'Not a rigid script.', 24, muted, { fontStyle: 'italic' }),
      line(2400, 'Markets change.', 28, mutedDark),
      line(3400, 'Strong trend: be aggressive.', 22, '#00ff88'),
      line(4600, 'Choppy sideways: reduce or skip.', 22, 'rgba(255,215,0,1)'),
      line(5800, 'High volatility: smallest positions.', 22, 'rgba(255,80,80,0.8)'),
      line(7200, 'Adapting is not breaking your rules.', 20, muted),
      line(8200, 'It\'s applying them intelligently.', 24, '#ffffff', { fontWeight: '700' }),
      line(9400, 'Same trader. Different conditions.', 18, mutedLight),
      line(10200, 'Consistent results.', 32, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'The most advanced skill in trading is not finding the best setup — it is reading the current market environment and calibrating your approach accordingly. The same strategy should behave differently in a strong trending environment versus a choppy consolidation versus a high-volatility shock. In a strong clear trend you can trade aggressively: standard position sizes, tight stops, high conviction entries. You are working with momentum. In choppy sideways conditions you should be doing far less: cutting position sizes in half, widening stops to avoid being shaken out by noise, or simply waiting for the market to make a clear directional choice before committing capital. In high volatility conditions your primary objective is capital preservation: smallest position sizes, accept that stops may trigger more frequently, do not try to catch every move. Understanding which environment you are in before you trade is the synthesis of everything you have learned across all seven levels.',
  },
  {
    id: 'L7_4',
    title: 'Emotional Control Under Pressure',
    visual: { type: 'pressureGauge' },
    lines: [
      line(0, 'Your strategy was written —', 20, mutedDark),
      line(1000, 'with a clear head.', 28, '#ffffff', { fontWeight: '700' }),
      line(2200, 'Your emotions happen —', 20, mutedDark),
      line(3000, 'in real-time pressure.', 28, 'rgba(255,80,80,0.9)', { fontWeight: '700' }),
      line(4400, 'These will conflict.', 26, '#ffffff', { fontWeight: '700' }),
      line(5400, 'Every. Single. Session.', 30, 'rgba(255,80,80,0.8)', { fontWeight: '700' }),
      line(7000, 'When emotion hits —', 18, muted),
      line(7800, 'stop.', 56, '#ffffff', { fontWeight: '700' }),
      line(9000, 'Look at your rules.', 24, '#00ff88'),
      line(10000, 'What does your strategy say?', 24, '#00ff88'),
      line(11000, 'Follow that. Not your feelings.', 28, '#00ff88', { fontWeight: '700' }),
    ],
    duration: 0,
    goDeeper:
      'Emotional control is the final frontier of trading mastery. You can have the best strategy in the world, perfect risk management, and flawless setups — and still lose money if your emotions override your rules in critical moments. The pressure of a live trade where real money is moving is unlike any simulated environment. When you are down 8% and your portfolio is showing a real number that is smaller than it was this morning the emotional response is visceral and immediate. Your brain generates an overwhelming urge to act — to do something to stop the pain. The traders who survive and prosper have learned one response to this state: stop. Do not touch anything. Open your checklist. Read your rules. Ask what your strategy says about this situation. Then follow the strategy. Not because the strategy is always right. But because the strategy was written when you were thinking clearly and your current emotional state is not thinking clearly. The plan knows more than the panic. Always.',
  },
  {
    id: 'L7_5',
    title: 'You Are Now A Trader',
    visual: { type: 'journeyMontage' },
    lines: [
      line(0, 'You started not knowing what a stock was.', 18, muted),
      line(1600, 'Now you understand trends.', 20, '#00ff88'),
      line(2600, 'Entry timing.', 20, '#00ff88'),
      line(3400, 'Risk management.', 20, '#00ff88'),
      line(4200, 'Decision making.', 20, '#00ff88'),
      line(5000, 'Strategy.', 20, '#00ff88'),
      line(6000, 'Market reality.', 20, '#00ff88'),
      line(7200, 'This doesn\'t guarantee profit.', 18, 'rgba(255,255,255,0.4)', { fontStyle: 'italic' }),
      line(8200, 'Nothing does.', 18, 'rgba(255,255,255,0.4)', { fontStyle: 'italic' }),
      line(9200, 'But you now have a framework —', 20, mutedDark),
      line(10200, 'most traders never develop.', 24, '#ffffff', { fontWeight: '700' }),
      line(11400, 'The market is waiting.', 36, 'rgba(255,255,255,0.5)', { fontStyle: 'italic' }),
      line(12200, 'edgeflow.app', 20, '#00ff88', { letterSpacing: 3 }),
    ],
    duration: 0,
    goDeeper:
      'When you began EdgeFlow you were starting from zero. You did not know what a stock was, how prices moved, or what a chart represented. You have now simulated real market conditions across seven levels using actual historical data from Apple, Meta, Tesla, Amazon, Microsoft, and the S&P 500. You have experienced the emotional pressure of a falling position, the temptation of overtrading, the cost of poor risk management, and the satisfaction of executing a complete strategy correctly. More importantly you now have a complete framework. You know how to identify market direction before entering any trade. You know how to find good entry points during pullbacks. You know how to be selective and patient. You understand position sizing and stop losses. You have a pre-trade checklist. You know how to adapt to different market conditions. This framework is what separates traders who build wealth consistently from those who trade on emotion and luck. Use it. Every trade. Without exception. The market is waiting.',
  },
];

function applyDurations(reels: ReelConfig[]): ReelConfig[] {
  return reels.map((reel) => ({
    ...reel,
    duration: durationFromLines(reel.lines),
  }));
}

export const AllReels: ReelConfig[] = applyDurations([
  ...TutorialReels,
  ...Level1Reels,
  ...Level2Reels,
  ...Level3Reels,
  ...Level4Reels,
  ...Level5Reels,
  ...Level6Reels,
  ...Level7Reels,
]);

export function getReelsByLevel(level: 'tutorial' | 1 | 2 | 3 | 4 | 5 | 6 | 7): ReelConfig[] {
  const map = {
    tutorial: TutorialReels,
    1: Level1Reels,
    2: Level2Reels,
    3: Level3Reels,
    4: Level4Reels,
    5: Level5Reels,
    6: Level6Reels,
    7: Level7Reels,
  };
  return applyDurations(map[level]);
}

export function getReelById(id: string): ReelConfig | undefined {
  return AllReels.find((r) => r.id === id);
}
