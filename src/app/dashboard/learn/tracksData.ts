export type SimpleLesson = {
  id: string;
  title: string;
  readTime: string;
  summary: string;
  points: string[];
};

export type SimplePhase = {
  id: string;
  phaseNumber: 1 | 2 | 3 | 4;
  title: string;
  description: string;
  lessons: SimpleLesson[];
};

export const FOREX_PHASES: SimplePhase[] = [
  {
    id: "fx-phase-1",
    phaseNumber: 1,
    title: "Phase 1: Forex Basics and Currency Pairs",
    description: "Understand the forex market, currency pairs, exchange rates, and when to buy or sell.",
    lessons: [
      {
        id: "fx-1-1",
        title: "What Is Forex and What Do You Trade?",
        readTime: "4 min",
        summary: "Forex is the global market where participants buy and sell national currencies.",
        points: [
          "Forex (FX) stands for foreign exchange.",
          "Traders exchange one national currency for another to make a profit from price changes.",
          "The forex market trades approximately $6.6 trillion each day, which makes it the largest financial market in the world.",
          "Unlike stock markets, the forex market operates 24 hours a day, 5 days a week across global financial centers.",
          "A currency value reflects the economic health of its country compared to other countries.",
          "Download MetaTrader 4 (MT4) or MetaTrader 5 (MT5) and open a free demo account to practice with virtual funds before you risk real money.",
        ],
      },
      {
        id: "fx-1-2",
        title: "Currency Pairs, Base Currency, and Quote Currency",
        readTime: "5 min",
        summary: "Every forex trade buys one currency and sells another currency at the same time.",
        points: [
          "Each currency has a three letter code. The first two letters show the country, and the third letter shows the currency name (for example, USD means United States Dollar, and NZD means New Zealand Dollar).",
          "Currencies always trade in pairs, such as EUR/USD or GBP/JPY.",
          "The first currency in the pair is the base currency. The base currency always equals 1 unit.",
          "The second currency in the pair is the quote currency.",
          "The exchange rate shows how many units of the quote currency you need to buy 1 unit of the base currency.",
          "For example, if USD/JPY is 126.88, you need 126.88 Japanese Yen to buy 1 US Dollar.",
        ],
      },
      {
        id: "fx-1-3",
        title: "When to Buy and When to Sell",
        readTime: "4 min",
        summary: "You make a profit when the market moves in the direction of your trade.",
        points: [
          "When you click Buy on a currency pair, you buy the base currency and sell the quote currency at the same time.",
          "Open a Buy trade when your analysis shows that the base currency will gain value against the quote currency.",
          "When you click Sell on a currency pair, you sell the base currency and buy the quote currency at the same time.",
          "Open a Sell trade when your analysis shows that the base currency will lose value against the quote currency.",
          "Because currency prices move up and down every minute, traders can make a profit in both rising markets and falling markets.",
        ],
      },
    ],
  },
  {
    id: "fx-phase-2",
    phaseNumber: 2,
    title: "Phase 2: Sessions, Pips, Lots, and Orders",
    description: "Learn market hours, pip math, lot sizes, leverage, spread, and protective orders.",
    lessons: [
      {
        id: "fx-2-1",
        title: "Forex Trading Sessions and Best Times to Trade",
        readTime: "5 min",
        summary: "Trade during active market hours when price movement and liquidity are high.",
        points: [
          "The forex market has four major sessions: Sydney, Tokyo (Asian), London, and New York.",
          "Each session stays open for 9 hours. In West Africa Time (WAT, GMT+1), Sydney runs from 10:00 PM to 7:00 AM, Tokyo runs from 12:00 AM to 9:00 AM, London runs from 8:00 AM to 5:00 PM, and New York runs from 2:00 PM to 11:00 PM.",
          "The best time to trade is when two sessions overlap, especially the London and New York overlap from 2:00 PM to 5:00 PM WAT.",
          "Tuesday, Wednesday, and Thursday usually provide the cleanest price movements.",
          "Avoid trading on weekends, bank holidays, late Friday evenings, and during major news releases (such as Non Farm Payrolls or central bank rate decisions) while you are learning.",
        ],
      },
      {
        id: "fx-2-2",
        title: "How to Calculate Pips",
        readTime: "6 min",
        summary: "A pip is the standard unit that measures price change in a currency pair.",
        points: [
          "For most currency pairs, 1 pip is the fourth decimal place (0.0001). For example, if EUR/USD moves from 1.0733 to 1.0734, price moved 1 pip.",
          "If GBP/USD is at 1.2534 and rises by 2 pips, the new price is 1.2536.",
          "If USDCAD is at 1.2816 and rises by 5 pips, the new price is 1.2821.",
          "For Japanese Yen (JPY) pairs, 1 pip is the second decimal place (0.01). If USD/JPY moves from 126.88 to 126.90, price moved 2 pips.",
          "For Gold (XAU/USD), brokers commonly count 1 pip as 0.10. If Gold moves from 1852.90 to 1853.30, price moved 4 pips.",
          "Your trading platform calculates pip values automatically, or you can verify them with a free pip calculator app.",
        ],
      },
      {
        id: "fx-2-3",
        title: "Bid Price, Ask Price, Spread, and Brokers",
        readTime: "4 min",
        summary: "Understand how brokers connect you to the market and how the spread works.",
        points: [
          "A forex broker is a licensed company that gives you a trading account and access to the currency market.",
          "Every quote shows two prices: the Bid price on the left and the Ask price on the right.",
          "The Bid price is the price at which the market buys from you. Your Sell orders open at the Bid price.",
          "The Ask price is the price at which the market sells to you. Your Buy orders open at the Ask price.",
          "The spread is the difference between the Ask price and the Bid price. Brokers earn their fee from the spread.",
        ],
      },
      {
        id: "fx-2-4",
        title: "Lot Size, Leverage, and Margin",
        readTime: "5 min",
        summary: "Control your trade size and understand how borrowed capital affects your account.",
        points: [
          "A lot measures the number of currency units you buy or sell in one trade.",
          "There are four standard lot sizes: Standard Lot (1.00 = 100,000 units, about $10 per pip on EUR/USD), Mini Lot (0.10 = 10,000 units, about $1 per pip), Micro Lot (0.01 = 1,000 units, about $0.10 per pip), and Nano Lot (0.001 = 100 units, about $0.01 per pip).",
          "Beginners should start with Micro Lots (0.01) to keep risk small.",
          "Leverage allows you to control a large position with a smaller deposit. For example, 100:1 leverage lets you open a $100,000 position with a $1,000 deposit.",
          "That $1,000 deposit is called margin. Margin is not a fee; the broker holds it while your trade is open and returns it when you close the trade.",
          "If your losses reduce your account equity below the required margin level, the broker closes your trade automatically to protect your balance.",
        ],
      },
      {
        id: "fx-2-5",
        title: "Market Orders, Pending Orders, Stop Loss, and Take Profit",
        readTime: "6 min",
        summary: "Use automated entry and exit orders so you do not have to watch charts all day.",
        points: [
          "A Market Order opens a Buy or Sell trade immediately at the current market price.",
          "A Pending Order opens a trade automatically only when price reaches a level you choose in advance.",
          "Use a Buy Limit to buy below the current price, a Sell Limit to sell above the current price, a Buy Stop to buy above the current price, and a Sell Stop to sell below the current price.",
          "A Take Profit (TP) order closes your trade automatically to lock in your profit when price reaches your target.",
          "A Stop Loss (SL) order closes your trade automatically to cap your loss if the market moves against you.",
          "For example, if you Sell AUD/USD at 0.7105 with a 40 pip Take Profit and a 10 pip Stop Loss, set your Take Profit at 0.7065 and your Stop Loss at 0.7115.",
        ],
      },
    ],
  },
  {
    id: "fx-phase-3",
    phaseNumber: 3,
    title: "Phase 3: Three Types of Market Analysis",
    description: "Analyze price charts, economic news, and trader sentiment before you enter a trade.",
    lessons: [
      {
        id: "fx-3-1",
        title: "Technical Analysis",
        readTime: "4 min",
        summary: "Study historical price charts to identify trends, support, resistance, and repeatable patterns.",
        points: [
          "Technical analysis studies past and current price movement on a chart.",
          "Traders use technical analysis because price behavior often repeats around key historical levels.",
          "Chartists mark support levels (where falling price tends to stop) and resistance levels (where rising price tends to stop).",
          "Two traders can look at the same chart and reach different conclusions, so always follow clear rules.",
        ],
      },
      {
        id: "fx-3-2",
        title: "Fundamental Analysis",
        readTime: "4 min",
        summary: "Track economic reports, interest rates, and political events that drive currency demand.",
        points: [
          "Fundamental analysis evaluates economic, social, and political data to judge a country's currency strength.",
          "When a country has strong job growth, stable inflation, and rising interest rates, foreign investors buy its currency and push its value higher.",
          "When a country has weak economic data, investors sell its currency and push its value lower.",
          "Check an economic calendar each week (such as Forex Factory or Investing.com) before you place trades.",
        ],
      },
      {
        id: "fx-3-3",
        title: "Sentiment Analysis and Combining All Three",
        readTime: "4 min",
        summary: "Measure how other traders are positioned and combine all three methods for stronger decisions.",
        points: [
          "Sentiment analysis measures whether the majority of market participants feel bullish (expecting prices to rise) or bearish (expecting prices to fall).",
          "Individual retail traders cannot move the forex market alone, so knowing overall market positioning helps you avoid fighting strong momentum.",
          "Strong traders treat Technical, Fundamental, and Sentiment analysis like three legs of a stool.",
          "Use Fundamental and Sentiment analysis to understand the bigger direction, and use Technical analysis to time your exact entry and exit.",
        ],
      },
    ],
  },
  {
    id: "fx-phase-4",
    phaseNumber: 4,
    title: "Phase 4: Trading Plan and Mistake Prevention",
    description: "Build a written trading plan and avoid the seven mistakes that cause beginners to fail.",
    lessons: [
      {
        id: "fx-4-1",
        title: "How to Build Your SMART Trading Plan",
        readTime: "5 min",
        summary: "Write clear rules for your schedule, strategy, and risk before you risk real capital.",
        points: [
          "Never copy another trader blindly. Build a written plan that fits your schedule, capital, and personality.",
          "Make your trading goals SMART: Specific, Measurable, Achievable, Realistic, and Time bound.",
          "Choose a trading style that matches your available time: scalping (minutes), day trading (within one day), swing trading (days to weeks), or position trading (weeks to months).",
          "Write down your exact entry rules, exit rules, maximum risk per trade, and approved trading hours.",
          "Follow your written plan consistently and review your results on a demo account before changing any rule.",
        ],
      },
      {
        id: "fx-4-2",
        title: "Self Assessment Checklist for Your Trading Plan",
        readTime: "5 min",
        summary: "Answer these core questions honestly before you place a live trade.",
        points: [
          "Define your purpose and edge: Write down why you want to trade, your strengths, your weaknesses, and what gives your strategy a positive edge.",
          "Define your schedule and style: Choose the exact pairs you will trade, the sessions you will watch, and whether you will scalp, day trade, or swing trade.",
          "Define your system and review process: Write down the exact signals required to enter a trade, how you will exit, and how you will know if your strategy stops working.",
          "Define your capital and broker rules: Only trade money you can afford to lose without hurting your daily living expenses, and choose a regulated, reliable broker.",
        ],
      },
      {
        id: "fx-4-3",
        title: "Seven Common Beginner Mistakes to Avoid",
        readTime: "6 min",
        summary: "Protect your trading account by eliminating emotional habits and poor risk control.",
        points: [
          "1. Continuing to trade during a losing streak: Track your win rate and reward to risk ratio, and step away from the charts when your setup is not working.",
          "2. Trading without a Stop Loss: Place a Stop Loss on every single trade so one bad move can never wipe out your account.",
          "3. Adding to a losing trade: Never add more money to a losing position hoping price will turn around.",
          "4. Risking too much per trade: Risk less than 1% to 2% of your account balance on any single trade.",
          "5. Revenge trading: Accept a loss calmly instead of opening impulsive trades to win your money back.",
          "6. Choosing an unverified broker: Research broker regulation, withdrawal speed, and spread reliability before you deposit funds.",
          "7. Having unrealistic expectations: Stop trading for the day once you reach your planned target or loss limit.",
        ],
      },
    ],
  },
];

export const CRYPTO_PHASES: SimplePhase[] = [
  {
    id: "cr-phase-1",
    phaseNumber: 1,
    title: "Phase 1: Crypto Basics and Wallet Security",
    description: "Understand 24/7 crypto markets, spot trading, exchanges, and wallet protection.",
    lessons: [
      {
        id: "cr-1-1",
        title: "Crypto Markets, Exchanges, and Wallet Safety",
        readTime: "5 min",
        summary: "Learn how digital asset markets operate around the clock and how to protect your funds.",
        points: [
          "Cryptocurrency markets trade 24 hours a day, 7 days a week, including weekends.",
          "Spot trading means you buy and own the actual digital asset without borrowed funds.",
          "Store your recovery seed phrase offline and never share it with any person or website.",
          "Keep long term holdings in a self custody wallet and only keep active trading funds on an exchange.",
        ],
      },
    ],
  },
  {
    id: "cr-phase-2",
    phaseNumber: 2,
    title: "Phase 2: Leverage, Volatility, and Risk",
    description: "Control position sizing so sudden crypto price swings do not liquidate your account.",
    lessons: [
      {
        id: "cr-2-1",
        title: "Leverage Traps and Fixed Risk Sizing",
        readTime: "5 min",
        summary: "Calculate your position size from your Stop Loss distance instead of using high leverage.",
        points: [
          "Crypto prices move faster than major currency pairs, which makes high leverage dangerous for beginners.",
          "If price hits your liquidation price on a leveraged futures trade, you lose your entire margin for that position.",
          "Set your Stop Loss first and risk no more than 1% to 2% of your trading balance on one trade.",
        ],
      },
    ],
  },
  {
    id: "cr-phase-3",
    phaseNumber: 3,
    title: "Phase 3: Market Structure and Key Levels",
    description: "Read trends, support, resistance, and liquidity without chasing green candles.",
    lessons: [
      {
        id: "cr-3-1",
        title: "Trend Structure and Planned Entries",
        readTime: "5 min",
        summary: "Identify trend direction and wait for price to reach planned levels before entering.",
        points: [
          "An uptrend forms higher highs and higher lows. A downtrend forms lower highs and lower lows.",
          "Mark clear support and resistance zones on higher timeframes before looking for entries.",
          "Never chase rapid price spikes out of fear of missing out.",
        ],
      },
    ],
  },
  {
    id: "cr-phase-4",
    phaseNumber: 4,
    title: "Phase 4: Discipline and Scam Protection",
    description: "Spot fake signal groups, phishing links, and emotional overtrading.",
    lessons: [
      {
        id: "cr-4-1",
        title: "Scam Awareness and Trading Journal Habits",
        readTime: "5 min",
        summary: "Protect your capital from fraud and build consistency through trade logging.",
        points: [
          "Ignore unsolicited direct messages, fake giveaway links, and anyone promising guaranteed daily profits.",
          "Verify website URLs before connecting a wallet or entering exchange login details.",
          "Record every trade in a journal so you can review your discipline and improve over time.",
        ],
      },
    ],
  },
];
