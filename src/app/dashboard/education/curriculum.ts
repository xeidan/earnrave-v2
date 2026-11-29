export type LessonDetail = {
title: string;
duration: string;
summary: string;
sections: {
heading: string;
body: string;
}[];
keyTakeaway: string;
actionStep: string;
};

export type ModuleQuiz = {
question: string;
options: string[];
correctIndex: number;
explanation: string;
};

export type CurriculumModule = {
id: string;
number: string;
title: string;
level: "Beginner" | "Core" | "Risk" | "Funded Prep";
duration: string;
description: string;
lessons: LessonDetail[];
quiz: ModuleQuiz;
};

export const CURRICULUM_MODULES: CurriculumModule[] = [
{
id: "mod-01",
number: "01",
title: "How Trading Works",
level: "Beginner",
duration: "25 min",
description:
  "Master market mechanics, quote conventions, position sizing units, and order execution before risking capital.",
lessons: [
  {
    title: "What currency pairs, gold, and crypto are",
    duration: "8 min",
    summary:
      "Understand base vs. quote currencies, spot commodities like XAU/USD, and 24/7 digital asset markets.",
    sections: [
      {
        heading: "Base vs. Quote Currency",
        body: "In EUR/USD = 1.0850, EUR is the base currency and USD is the quote currency. Buying EUR/USD means buying euros while simultaneously selling US dollars.",
      },
      {
        heading: "Gold (XAU/USD) & Crypto (BTC/USD)",
        body: "XAU/USD prices one troy ounce of gold in US dollars and moves sharply during New York session overlap. Crypto pairs trade continuously, making liquidity sweeps common over weekends.",
      },
    ],
    keyTakeaway: "Every trade is a relative value bet between two assets—always know which side drives volatility.",
    actionStep: "Open your Journal and review which pairs gave you the cleanest R-multiples.",
  },
  {
    title: "How pips, lots, and spreads work",
    duration: "9 min",
    summary:
      "Calculate exact dollar value per pip across standard, mini, and micro lots so spread costs never surprise you.",
    sections: [
      {
        heading: "Pips & Pipettes",
        body: "For most FX pairs, 1 pip is the fourth decimal place (0.0001). For JPY pairs like GBP/JPY, 1 pip is the second decimal place (0.01).",
      },
      {
        heading: "Lot Sizes & Spread Impact",
        body: "1.00 standard lot on EUR/USD equals roughly $10 per pip, 0.10 mini lot equals $1/pip, and 0.01 micro lot equals $0.10/pip. Wide spreads during session rollovers can stop out tight trades prematurely.",
      },
    ],
    keyTakeaway: "Lot size should always be derived from your stop-loss distance—never picked arbitrarily.",
    actionStep: "Check your active portfolio risk per trade in dollars in the top workspace metrics.",
  },
  {
    title: "Buying vs. selling in plain English",
    duration: "8 min",
    summary:
      "Learn how long and short positions work, including market, limit, and stop orders.",
    sections: [
      {
        heading: "Going Long vs. Going Short",
        body: "Going long (BUY) profits when price rises above your entry. Going short (SELL) profits when price drops below your entry—your broker borrows and sells the base asset automatically.",
      },
      {
        heading: "Market vs. Limit Execution",
        body: "Market orders fill immediately at current liquidity, while limit orders wait for price to pull back into your planned entry zone with zero negative slippage.",
      },
    ],
    keyTakeaway: "Waiting for price to come to your limit level improves your Reward-to-Risk ratio automatically.",
    actionStep: "Log whether your next trade was a planned limit pullback or an impulsive market chase.",
  },
],
quiz: {
  question: "On EUR/USD, roughly how much is 1 pip worth on a 0.10 (mini) lot?",
  options: ["$0.10 per pip", "$1.00 per pip", "$10.00 per pip"],
  correctIndex: 1,
  explanation: "A standard 1.00 lot is ~$10/pip, so a 0.10 mini lot equals ~$1.00 per pip.",
},
},
{
id: "mod-02",
number: "02",
title: "How to Read Price Charts",
level: "Core",
duration: "35 min",
description:
  "Identify clean market structure, high-probability liquidity zones, and optimal session windows.",
lessons: [
  {
    title: "Spotting uptrends, downtrends, and ranges",
    duration: "12 min",
    summary:
      "Read swing highs and swing lows objectively so you trade with order flow instead of fighting it.",
    sections: [
      {
        heading: "Trend Structure",
        body: "An uptrend prints consecutive Higher Highs (HH) and Higher Lows (HL). A downtrend prints Lower Lows (LL) and Lower Highs (LH). When highs and lows stay horizontal, price is ranging.",
      },
      {
        heading: "Break of Structure (BOS)",
        body: "A trend remains intact until a candle body closes decisively beyond the prior protected swing low (in an uptrend) or swing high (in a downtrend).",
      },
    ],
    keyTakeaway: "Trade pullbacks into Higher Lows during uptrends and Lower Highs during downtrends.",
    actionStep: "Tag your trend-following vs. counter-trend trades in your Playbook Notes.",
  },
  {
    title: "Marking clean support and resistance zones",
    duration: "12 min",
    summary:
      "Draw institutional supply/demand zones rather than cluttering your chart with dozens of thin lines.",
    sections: [
      {
        heading: "Zones Over Single Lines",
        body: "Institutional orders cluster across price ranges rather than an exact single pip. Mark the body-to-wick base of strong impulsive moves.",
      },
      {
        heading: "Fresh vs. Mitigated Levels",
        body: "The first return to a fresh demand or supply zone produces the sharpest reaction. Each subsequent retest weakens remaining resting orders.",
      },
    ],
    keyTakeaway: "Keep at most 2–3 major higher-timeframe zones on your chart at one time.",
    actionStep: "Write your top 2 key levels for the week in the Notes tab before London open.",
  },
  {
    title: "Choosing the best time of day to trade",
    duration: "11 min",
    summary:
      "Align your screen time with London and New York liquidity windows when clean moves actually happen.",
    sections: [
      {
        heading: "Session Characteristics",
        body: "Asian session often builds a tight range. London open sweeps Asian highs/lows and establishes intraday direction. New York session brings peak volume and major USD news releases.",
      },
      {
        heading: "Avoiding Dead Zones",
        body: "Late New York afternoon and session rollover suffer from low volume and wide spreads—ideal times to step away from charts.",
      },
    ],
    keyTakeaway: "Two focused hours during London or New York beat ten hours of watching flat charts.",
    actionStep: "Compare your London, New York, and Asian win rates in the Stats tab.",
  },
],
quiz: {
  question: "What defines a healthy bullish uptrend on a price chart?",
  options: [
    "Lower Highs and Lower Lows",
    "Higher Highs and Higher Lows",
    "Equal highs and equal lows",
  ],
  correctIndex: 1,
  explanation: "Uptrends advance through a sequence of Higher Highs (HH) and Higher Lows (HL).",
},
},
{
id: "mod-03",
number: "03",
title: "How to Protect Your Money",
level: "Risk",
duration: "30 min",
description:
  "Build mathematical survival rules around 0.50%–0.75% risk per trade and a strict 2% daily loss cap.",
lessons: [
  {
    title: "Why 0.50% to 0.75% risk keeps you alive",
    duration: "10 min",
    summary:
      "See how fractional risk protects your account during inevitable losing streaks.",
    sections: [
      {
        heading: "Surviving Variance",
        body: "Even a 60% win-rate strategy regularly experiences 5 to 6 losses in a row. At 0.75% risk per trade, six straight losses cost only 4.5%—easily recoverable without emotional tilt.",
      },
      {
        heading: "Asymmetric Recovery Math",
        body: "A 10% drawdown requires an 11.1% gain to recover, whereas a 50% drawdown requires a 100% gain just to break even.",
      },
    ],
    keyTakeaway: "Small, fixed risk turns losing streaks into minor statistical noise.",
    actionStep: "Verify your portfolio risk percentage is set between 0.50% and 0.75%.",
  },
  {
    title: "Where to place a logical stop-loss",
    duration: "10 min",
    summary:
      "Place stops at structural invalidation points instead of arbitrary dollar amounts.",
    sections: [
      {
        heading: "Structural Invalidation",
        body: "Your stop-loss belongs at the exact price level where your trade thesis is proven wrong—such as below the swing low for a long setup, plus a small spread buffer.",
      },
      {
        heading: "Never Widen a Live Stop",
        body: "Moving a stop further away to avoid taking a loss turns a controlled -1R loss into a catastrophic account hit.",
      },
    ],
    keyTakeaway: "If your thesis is invalidated, exit immediately at -1R and preserve mental capital.",
    actionStep: "Check 'Followed risk & entry rules' only when your stop-loss remained untouched.",
  },
  {
    title: "Avoiding revenge trades after a loss",
    duration: "10 min",
    summary:
      "Use circuit-breaker rules to stop emotional overtrading before it erases a week of gains.",
    sections: [
      {
        heading: "The 2% Daily Hard Stop",
        body: "If you hit two consecutive losses or reach your 2% daily loss cap, close your trading platform for the rest of the day.",
      },
      {
        heading: "Mandatory Cool-Off Timer",
        body: "Step away from screens for at least 15 minutes after any loss before scanning for another setup.",
      },
    ],
    keyTakeaway: "Your best trade after a frustrating loss is closing the chart for the day.",
    actionStep: "Add a daily max-loss rule to your Playbook in the Notes page.",
  },
],
quiz: {
  question: "If you risk 0.50% per trade and take 4 consecutive losses, what is your total drawdown?",
  options: ["2.00%", "4.00%", "8.00%"],
  correctIndex: 0,
  explanation: "4 losses × 0.50% risk per trade equals a controlled 2.00% drawdown.",
},
},
{
id: "mod-04",
number: "04",
title: "Good Trading Habits",
level: "Funded Prep",
duration: "20 min",
description:
  "Turn discretionary trading into a repeatable daily routine ready for funded account evaluations.",
lessons: [
  {
    title: "Pre-session checklist before opening charts",
    duration: "7 min",
    summary:
      "Run a 3-minute economic calendar, bias, and risk check before placing a single order.",
    sections: [
      {
        heading: "Red-Folder News Scan",
        body: "Check CPI, NFP, FOMC, and central bank rate decisions before the session starts so you never hold tight stops through scheduled spikes.",
      },
      {
        heading: "A+ Setup Definition",
        body: "Write down the exact pair, direction, entry trigger, and minimum 2.5R target before entering.",
      },
    ],
    keyTakeaway: "If a setup doesn't match your pre-session plan, let it go without FOMO.",
    actionStep: "Review your pre-session checklist in Notes before every session.",
  },
  {
    title: "Logging every trade to spot patterns",
    duration: "7 min",
    summary:
      "Use post-trade journaling to uncover your highest-expectancy pairs, sessions, and habits.",
    sections: [
      {
        heading: "Data Over Memory",
        body: "Humans remember big wins and forget small rule breaks. Logging every trade reveals whether your losses come from strategy variance or impulsive entries.",
      },
      {
        heading: "Weekly Review Ritual",
        body: "Every weekend, filter your journal by rule adherence and eliminate the single setup costing you the most R.",
      },
    ],
    keyTakeaway: "Your journal is your real edge—30 logged trades will teach you more than 30 videos.",
    actionStep: "Log every trade immediately after closing it using the top 'Log trade' button.",
  },
  {
    title: "Preparing for funded account evaluations",
    duration: "6 min",
    summary:
      "Pass prop firm challenges steadily by respecting maximum daily drawdown rules over speed.",
    sections: [
      {
        heading: "Respect Daily Drawdown Limits",
        body: "Most evaluations enforce a 4%–5% daily loss limit and 8%–10% overall drawdown. Capping personal daily risk at 2% guarantees you never violate firm rules.",
      },
      {
        heading: "Consistency Beats Home Runs",
        body: "Aiming for steady +2R to +3R setups with 0.50%–0.75% risk passes evaluations reliably without risking blowups.",
      },
    ],
    keyTakeaway: "Treat a funded evaluation like a 60-day marathon, not a 2-day sprint.",
    actionStep: "Run EarnRave AI-Analytics to audit your rule adherence before scaling size.",
  },
],
quiz: {
  question: "Why should your personal daily loss cap (e.g., 2%) be tighter than a funded firm's 5% daily limit?",
  options: [
    "To prevent accidental rule breaches from slippage or spreads",
    "Because funded firms require 2% risk per trade",
    "So you never take more than one trade per month",
  ],
  correctIndex: 0,
  explanation: "A 2% personal buffer protects you from unexpected slippage or spreads breaching a firm's 4%–5% hard limit.",
},
},
];
