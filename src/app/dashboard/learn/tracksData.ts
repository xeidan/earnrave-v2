export type LessonExercise = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export type LessonIllustration = {
  src: string;
  alt: string;
  caption: string;
};

export type SimpleLesson = {
  id: string;
  title: string;
  readTime: string;
  summary: string;
  objectives?: string[];
  points: string[];
  illustration?: LessonIllustration;
  exercise?: LessonExercise;
  keyTakeaway?: string;
};

export type SimplePhase = {
  id: string;
  phaseNumber: 1 | 2 | 3 | 4;
  title: string;
  description: string;
  lessons: SimpleLesson[];
};

const FOREX_PHASE_SOURCE: SimplePhase[] = [
  {
    id: "fx-phase-1",
    phaseNumber: 1,
    title: "Phase 1: What Is Forex & Currency Pairs",
    description:
      "Learn how Forex works, what is traded, why the market exists, and how to read currency pairs.",
    lessons: [
      {
        id: "fx-1-1",
        title: "How to Use This Course & Risk Notice",
        readTime: "4 min",
        summary:
          "Learn how to study this course and understand the risks before you trade.",
        points: [
          "This course teaches the basic ideas behind the foreign exchange market. It is written for a new learner. You do not need to know anything about trading before you start.",
          "Read one lesson at a time. Do not rush. After each lesson, explain the main idea in your own words. Then answer the short questions without looking at the lesson.",
          "When you practise, use a demo account first. A demo account uses pretend money. It lets you learn how the platform works without risking your own money. A demo result does not prove that you will get the same result with real money.",
          "Keep a notebook. Write down new words, examples, and questions. If a term is not clear, stop and learn it before you move on.",
          "Important risk notice: Forex trading can cause you to lose money. You can lose some or all of the money in your trading account. Leverage can make losses happen faster. A stop loss can also close at a worse price than the one you selected.",
          "This course is for learning. It is not a promise that you will make money. It is not a request to trade with real money. Do not use rent, food, school, medical, emergency, or borrowed money to trade.",
          "Do not trust anyone who promises fixed profits, guaranteed returns, or a strategy that never loses. Every trading method can have losing trades."
        ]
      },
      {
        id: "fx-1-2",
        title: "Lesson 1 — What Is Forex?",
        readTime: "8 min",
        summary:
          "Understand foreign exchange, exchange rates, what Forex traders trade, why the market is large, and when it is open.",
        objectives: [
            "Explain what Forex means.",
            "Understand why people exchange currencies.",
            "Explain what an exchange rate is.",
          ],

          illustration: {
            src: "/learn/forex/phase-1/currency-exchange.svg",
            alt: "Ten thousand Nigerian naira being exchanged for five British pounds.",
            caption: "Currency exchange: one type of money is changed into another.",
          },

          keyTakeaway:
            "Forex is the market where one currency is exchanged for another.",
          points: [
          "1.1 What does Forex mean? Forex is short for foreign exchange. It means changing one country's money into another country's money.",
          "Example: You travel from Nigeria to the United Kingdom. You have naira, but shops in the UK use pounds. You exchange naira for pounds. That exchange is foreign exchange.",
          "The price used to change one currency into another is called the exchange rate. The exchange rate can change. One day, one pound may cost one amount of naira. Another day, it may cost more or less.",
          "Example: Imagine that £1 costs ₦2,000 today. If the rate changes to ₦2,100, you need more naira to buy the same £1. The pound has become more expensive in naira. If the rate falls to ₦1,900, you need fewer naira to buy £1.",
          "Forex traders try to make money from changes in currency prices. They buy a currency pair if they expect its price to rise. They sell a currency pair if they expect its price to fall. Their idea can be wrong. A trade can lose money.",
          "1.2 What is traded in Forex? Forex traders trade currencies. In many retail trading accounts, you do not receive notes or coins. You trade a contract whose value follows the exchange rate between two currencies. The exact product depends on the broker.",
          "A currency's value can be affected by many things. These include interest rates, inflation, jobs, trade, politics, central-bank decisions, and what people expect to happen next.",
          "Example: If investors think the UK economy will do better than expected, they may want more pounds. More demand can help the pound rise. This is not certain. Other events can move the price the other way.",
          "1.3 Why is the Forex market large? Banks, companies, governments, investment firms, and traders exchange currencies for many reasons. A company may need another currency to pay a supplier. A bank may exchange money for a customer. An investor may exchange money to buy an asset in another country. A trader may try to earn money from a price change.",
          "The global Forex market is very large. It is often described as the world's largest financial market. Market size figures change over time. Do not treat an old daily trading-volume figure as a current figure.",
          "1.4 Is Forex open all day? The main global Forex market runs for about 24 hours a day, five days a week. Trading moves from one financial centre to another as the day moves around the world. It is not open in the same way every minute. Some brokers may offer different hours for some products.",
          "1.5 Different ways to exchange or trade currencies: People can exchange currencies at banks or exchange offices. Large firms can trade currencies with banks. Retail traders often use an online broker. Some retail products are contracts for difference (CFDs). A CFD lets a trader try to benefit from a price change without owning the currency itself.",
          "A spot currency exchange, a CFD, and a futures contract are not the same product. They can have different costs, rules, settlement methods, and risks. Check exactly what your broker is offering before you open an account."
        ]
      },
      {
        id: "fx-1-3",
        title: "Lesson 2 — Currency Pairs",
        readTime: "8 min",
        summary:
          "Learn why currencies are shown in pairs, how to read a quote, and what it means to buy or sell a pair.",
        points: [
          "2.1 Why do currencies come in pairs? In Forex, one currency is compared with another. This is called a currency pair. For example, EUR/USD compares the euro with the US dollar.",
          "A currency pair has two parts. The first currency is the base currency. The second currency is the quote currency.",
          "Example: In GBP/USD, GBP is the base currency. USD is the quote currency. If GBP/USD is 1.2500, one pound is worth 1.25 US dollars.",
          "2.2 Currency codes: Most currency codes have three letters. USD means the US dollar. EUR means the euro. GBP means the British pound. JPY means the Japanese yen. AUD means the Australian dollar. NZD means the New Zealand dollar. NGN means the Nigerian naira.",
          "These are standard currency codes. Do not assume that the first two letters always show the country name in a simple way.",
          "2.3 How to read a price: A quote tells you how much quote currency is needed to buy one unit of the base currency.",
          "Example: EUR/USD = 1.0800 means €1 is worth $1.08. If the price rises to 1.0900, the euro has risen against the US dollar. If the price falls to 1.0700, the euro has fallen against the US dollar.",
          "2.4 Does the first currency always have more value? No. The base currency is simply the currency written first. It is not always worth more than the quote currency.",
          "Example: EUR/GBP = 0.8500 means €1 is worth £0.85. The euro is the base currency even though one euro is worth less than one pound.",
          "Some common pairs are EUR/USD, GBP/USD, USD/JPY, AUD/USD, NZD/USD, and USD/CAD. The order of the currencies is a market convention. It does not tell you which currency is stronger.",
          "2.5 What does it mean to buy a pair? When you buy a pair, you buy the base currency and sell the quote currency at the same time. You buy when you expect the pair's price to rise.",
          "Example: If you buy EUR/USD, you are buying euros and selling US dollars. You expect the euro to become stronger against the US dollar, or the US dollar to become weaker against the euro.",
          "2.6 What does it mean to sell a pair? When you sell a pair, you sell the base currency and buy the quote currency at the same time. You sell when you expect the pair's price to fall.",
          "Example: If you sell EUR/USD, you are selling euros and buying US dollars. You expect the euro to become weaker against the US dollar, or the US dollar to become stronger against the euro.",
          "Worked example: You buy EUR/USD at 1.0800. If the price rises to 1.0850, the price has moved in your favour by 50 pips for a pair that uses 0.0001 as one pip. If it falls to 1.0750, it has moved against you by 50 pips. Your final money result also depends on trade size, costs, and the price at which the trade closes."
        ]
      }
    ]
  },
  {
    id: "fx-phase-2",
    phaseNumber: 2,
    title: "Phase 2: Sessions, Pips, Bid/Ask, Brokers & Orders",
    description:
      "Understand market sessions, price movement, trading costs, brokers, platforms, and trade orders.",
    lessons: [
      {
        id: "fx-2-1",
        title: "Lesson 3 — When Can You Trade Forex?",
        readTime: "8 min",
        summary:
          "Learn the four main sessions, time differences, overlaps, volatility, and liquidity.",
        points: [
          "3.1 What is a trading session? A trading session is a period when banks and other market users in a part of the world are active. The four session names used in this course are Sydney, Tokyo, London, and New York.",
          "The sessions do not have one fixed opening time all year. Daylight-saving time changes in some countries can move the session times. Broker hours can also differ. Always check a current market-hours calendar.",
          "3.2 Sydney session: Sydney is in Australia. It often starts the global trading week. Activity can be quieter in some currency pairs during this session.",
          "3.3 Tokyo session: Tokyo is in Japan. It is part of the Asian trading period. It can be important for the Japanese yen and other Asian currencies.",
          "3.4 London session: London is in the United Kingdom. It is a major financial centre. This session often has high activity, especially in European currency pairs.",
          "3.5 New York session: New York is in the United States. This session often has high activity, especially in currency pairs that include the US dollar.",
          "Nigeria uses West Africa Time (WAT), which is UTC+1. To change a time from UTC to Nigerian time, add one hour. But first check whether the source time is UTC and whether daylight-saving time affects the session.",
          "Example: If a calendar says a session starts at 07:00 UTC, that is 08:00 in Nigeria when the time difference is UTC+1.",
          "3.6 What is a session overlap? An overlap happens when two trading sessions are open at the same time. More banks and traders may be active during an overlap. This can lead to more price movement and more trading activity.",
          "The London and New York overlap is often one of the busiest periods for major currency pairs. This does not mean every trade made during that time will win. High activity can also mean fast price changes.",
          "3.7 What is volatility? Volatility means how much and how quickly a price moves. A market with high volatility can move a lot in a short time. This can create chances to gain, but it can also create larger or faster losses.",
          "3.8 What is liquidity? Liquidity means how easily traders can buy or sell without causing a large change in price. A market often has more liquidity when many buyers and sellers are active.",
          "A market can have high volatility and good liquidity at the same time. These words do not mean the same thing. Volatility describes price movement. Liquidity describes how easily trades can be made.",
          "3.9 Are some days better than others? Tuesday, Wednesday, and Thursday can be active days for some major currency pairs. Activity changes from week to week. Holidays, news, and world events can change market activity.",
          "Trading late on Friday or during quiet holiday periods may mean less activity. But there is no day or time that guarantees a good trade.",
          "Do not trade only because a session is open or because a chart is moving fast. First check your plan, your risk, and the reason for the trade."
        ]
      },
      {
        id: "fx-2-2",
        title: "Lesson 4 — Pips and Price Movement",
        readTime: "9 min",
        summary:
          "Learn what a pip is, how to count pips, what a pipette is, and why pips do not equal a fixed cash amount.",
        points: [
          "4.1 What is a pip? A pip is a standard unit used to measure a change in a currency pair's price. For many currency pairs, one pip is 0.0001. For many yen pairs, one pip is 0.01.",
          "Example: EUR/USD moves from 1.0800 to 1.0801. That is a rise of 1 pip. USD/JPY moves from 150.20 to 150.21. That is also a rise of 1 pip.",
          "4.2 Count pips in a normal pair: For many pairs that show four decimal places, look at the fourth digit after the decimal point. A move from 1.2500 to 1.2510 is 10 pips.",
          "Worked example: EUR/USD moves from 1.0733 to 1.0738. Subtract 1.0733 from 1.0738. The difference is 0.0005. Divide 0.0005 by 0.0001. The move is 5 pips.",
          "Another example: EUR/USD moves from 1.0800 to 1.0825. The difference is 0.0025. Divide 0.0025 by 0.0001. The move is 25 pips up.",
          "If the price moves down, the calculation gives the size of the move. You must also state the direction. For example, a move from 1.0800 to 1.0780 is 20 pips down.",
          "4.3 Count pips in a yen pair: For many yen pairs, one pip is 0.01. Count the second digit after the decimal point.",
          "Worked example: USD/JPY moves from 150.20 to 150.35. The difference is 0.15. Divide 0.15 by 0.01. The move is 15 pips up.",
          "If USD/JPY moves from 150.35 to 150.20, it has moved 15 pips down.",
          "4.4 What is a pipette? Some brokers show one extra decimal place. This extra digit is often called a pipette. It is one tenth of a pip.",
          "Example: EUR/USD moves from 1.08000 to 1.08001. That is one pipette, or one tenth of a pip. A move from 1.08000 to 1.08010 is one full pip.",
          "4.5 What about gold? Gold is often shown as XAU/USD. XAU is the market code for one troy ounce of gold. Gold is not a currency pair. Brokers can use different price steps and contract sizes for gold.",
          "Do not assume that one pip in gold always equals 0.10 or that every broker uses the same definition. Read your broker's contract details before you calculate a gold trade.",
          "4.6 Does a pip tell you how much money you made? No. A pip tells you how far the price moved. Your money gain or loss also depends on your trade size, the currency pair, the account currency, and costs.",
          "Example: Two people each gain 10 pips. One uses a small trade size. The other uses a trade size ten times larger. The second person's money result may be much larger. The second person can also lose much more if the price moves against them.",
          "Pip value is not the same for every trade. It can change with the pair, trade size, exchange rate, and the currency used in your account. Use your broker's contract details or a reliable pip-value calculator."
        ]
      },
      {
        id: "fx-2-3",
        title: "Lesson 5 — Bid, Ask, and Spread",
        readTime: "7 min",
        summary:
          "Understand the two prices shown by a broker and how the spread adds to your trading cost.",
        points: [
          "5.1 What is the bid price? The bid is the price at which you can sell to the market. It is the price a buyer is willing to pay.",
          "5.2 What is the ask price? The ask is the price at which you can buy from the market. It is the price a seller is asking you to pay.",
          "The ask price is normally higher than the bid price. This difference is called the spread.",
          "Example: EUR/USD shows a bid of 1.0800 and an ask of 1.0802. If you place a market buy, you normally enter near the ask. If you place a market sell, you normally enter near the bid.",
          "5.3 What is the spread? The spread is the difference between the ask price and the bid price. It is one of the costs of trading.",
          "Worked example: Ask = 1.0802. Bid = 1.0800. Spread = 1.0802 − 1.0800 = 0.0002. For this pair, that is 2 pips.",
          "When you open a buy trade, the position may start with a small loss because you buy at the higher ask price. When you open a sell trade, it may also start with a small loss because you sell at the lower bid price.",
          "Spreads can change. They may become wider when the market is quiet, when important news is released, or when there is less liquidity. Some brokers also charge a separate commission.",
          "The spread is not always the only cost. You may also pay commission, overnight financing or swap charges, and other fees. Check the full cost before you trade.",
          "Currency exchange example: If an exchange office buys dollars from you at ₦580 and sells dollars to you at ₦610, the difference is ₦30 per dollar, not ₦30,000 by itself. For $10,000, the difference would be ₦300,000 before any other fees."
        ]
      },
      {
        id: "fx-2-4",
        title: "Lesson 6 — Brokers and Trading Platforms",
        readTime: "7 min",
        summary:
          "Learn what a broker does, how brokers earn money, what to check before choosing one, and how to practise.",
        points: [
          "6.1 What is a broker? A broker is a company that gives you access to a trading service. A retail Forex broker may provide an account, a trading platform, prices, and a way to place orders.",
          "A broker may earn money from the spread, a commission, overnight financing charges, or other fees. The way it earns money depends on the product and account type.",
          "6.2 What should you check before choosing a broker? First, check the full legal name of the company. A trading brand may use a different legal company name.",
          "Check which regulator, if any, supervises the legal company that will hold your account. Do not rely only on a logo or a claim on the broker's website. Check the regulator's own register.",
          "Read the rules for deposits and withdrawals. Check the payment methods, withdrawal limits, processing times, and possible fees.",
          "Check the spread, commission, swap or overnight fees, leverage limits, minimum trade size, and the products you are allowed to trade.",
          "Check how the broker handles complaints and whether customer support is easy to contact. Read the account terms before you send money.",
          "Do not choose a broker only because an advert or an online personality recommends it. A broker's name on a website does not prove that it is safe or regulated in your country.",
          "6.3 What is a trading platform? A trading platform is the app or computer program you use to view prices, read charts, and place trades. MetaTrader 4 (MT4) and MetaTrader 5 (MT5) are examples.",
          "A platform is not the same as a broker. A platform is the software. The broker provides the trading account and access to its services. A broker may offer one or more platforms.",
          "6.4 What is a demo account? A demo account lets you practise with pretend money. You can learn how to find a currency pair, read prices, open a practice trade, set orders, and close a trade.",
          "Practice task: Install a platform only from its official app store or official website. Open a demo account. Find EUR/USD. Look at its bid and ask prices. Place a small practice trade, add a stop loss and take profit, and then close or review the trade.",
          "Do not deposit real money just to learn where the buttons are. Learn the platform and understand the risks first."
        ]
      },
      {
        id: "fx-2-5",
        title: "Lesson 7 — Orders: How to Enter and Leave a Trade",
        readTime: "10 min",
        summary:
          "Learn market orders, pending orders, limit orders, stop-entry orders, stop loss, take profit, and slippage.",
        points: [
          "7.1 What is an order? An order is an instruction to a broker or trading platform. It tells the platform when you want to buy or sell.",
          "7.2 Market order: A market order tells the platform to buy or sell now, at the best price available. The final price can be different from the price you saw a moment earlier. This is called slippage.",
          "Example: You see EUR/USD near 1.0800 and press Buy. The order may fill at 1.0801 or another price if the market changes before it is filled. The price can also be worse than you expected.",
          "Slippage can happen when prices move quickly or when there is not enough liquidity at the price you requested. It can be positive or negative, but you should plan for the risk of negative slippage.",
          "7.3 Pending order: A pending order waits until the market reaches a price or condition that you set. It can help you plan a trade before the price gets there. A pending order is not a promise that the trade will fill at the exact price.",
          "7.4 Limit orders: A buy limit is usually placed below the current market price. It tells the platform that you want to buy if the price falls to your chosen level.",
          "A sell limit is usually placed above the current market price. It tells the platform that you want to sell if the price rises to your chosen level.",
          "Example: EUR/USD is 1.0800. You want to buy only if it falls to 1.0750. You can place a buy limit at 1.0750. The order may not fill if the price never reaches that level.",
          "7.5 Stop-entry orders: A buy stop is usually placed above the current market price. It tells the platform to buy if the price rises to your chosen level.",
          "A sell stop is usually placed below the current market price. It tells the platform to sell if the price falls to your chosen level.",
          "Example: EUR/USD is 1.0800. You want to buy only if the price rises to 1.0850. You can place a buy stop at 1.0850. The order may fill at a different price if the market moves quickly.",
          "7.6 Stop loss: A stop loss is an instruction to close a trade if the price moves against you and reaches a set level. It helps limit risk. It does not guarantee that the trade will close at that exact price. A fast price move or a gap can cause a worse fill.",
          "Example: You buy EUR/USD at 1.0800. You set a stop loss at 1.0770. Your planned price risk is 30 pips. If the price reaches the stop level, the platform tries to close the trade. The final loss in money depends on trade size, costs, and the fill price.",
          "7.7 Take profit: A take-profit order is an instruction to close a trade when the price reaches a level where you plan to take a gain. It can close the trade when you are away from the screen. It does not guarantee a fixed cash profit.",
          "Example: You buy EUR/USD at 1.0800. You set take profit at 1.0850. The target is 50 pips above your entry price. If the market reaches the target and the order fills, the trade closes.",
          "7.8 Plan both sides of the trade: Before you enter a trade, know your entry price, stop-loss level, take-profit level, and trade size. Also know how much money you could lose if the stop loss is reached.",
          "Know why you want to enter. Know what would prove your trade idea wrong. Know where you will exit if the trade does not work. Do not enter first and decide your risk later.",
          "Important correction: A stop loss and take profit are not simply 'market orders'. They are exit instructions that may trigger a market order or another execution method, depending on the broker and platform. The exact rules matter. Read your broker's order policy."
        ]
      }
    ]
  },
  {
    id: "fx-phase-3",
    phaseNumber: 3,
    title: "Phase 3: Lot Size, Leverage, Margin & Market Analysis",
    description:
      "Understand trade size, leverage, margin, and the three common ways traders study the market.",
    lessons: [
      {
        id: "fx-3-1",
        title: "Lesson 8 — Lot Size, Leverage, and Margin",
        readTime: "9 min",
        summary:
          "Learn how trade size works, what leverage and margin mean, and why high leverage can cause large losses.",
        points: [
          "8.1 What is a lot? A lot is a way to measure the size of a trade. In many standard Forex contracts, one standard lot is 100,000 units of the base currency. A mini lot is often 10,000 units. A micro lot is often 1,000 units. Some brokers offer smaller sizes.",
          "These are common sizes, not a rule for every product. Check the contract details for the pair or product you want to trade.",
          "Example: If you buy 1 standard lot of EUR/USD, the trade is usually for 100,000 euros against the US dollar. If you buy 0.10 lot, it is usually 10,000 euros. If you buy 0.01 lot, it is usually 1,000 euros.",
          "8.2 Why does trade size matter? A larger trade can make a larger gain if the market moves in your favour. It can also make a larger loss if the market moves against you.",
          "Example: If a 10-pip move causes a $1 gain on a small trade, the same move might cause a $10 gain on a trade ten times larger. The loss can also be ten times larger. The exact pip value depends on the pair, account currency, and contract details.",
          "8.3 What is leverage? Leverage lets you control a trade that is larger than the money you put down as margin. It can increase both gains and losses. It does not make a trade safer.",
          "Example: With 100:1 leverage, a trader may be able to control a position worth $10,000 with about $100 of margin. This is a simple example. The broker's margin rules and the product determine the real amount.",
          "Leverage is shown as a ratio, such as 10:1, 30:1, or 100:1. A higher ratio can allow you to open a larger position with the same margin. It does not mean that the broker will protect you from losses.",
          "8.4 What is margin? Margin is money your broker sets aside while a leveraged trade is open. It is not a trading fee. But it is still your money at risk. If the trade loses money, your account equity can fall.",
          "Free margin is the part of your account equity that is not being used as margin for open trades. Margin level is a measure brokers may use to decide whether your account has enough equity to support open trades. The exact calculation and rules can differ.",
          "If your account does not have enough equity to support the open trades, the broker may issue a margin call or close some trades. The rules depend on the broker and the product. Read them before trading.",
          "8.5 Why high leverage is dangerous: High leverage allows a small price move to cause a large change in your account. You can lose money very quickly. A broker may close your trade before you expect it to close.",
          "Never choose a trade size because the platform allows it. Choose a size based on the amount you can afford to lose and the distance to your stop loss. Practise the calculation before using real money.",
          "A simple risk process is: decide the money amount you are willing to risk; choose the stop-loss distance; calculate the trade size that fits that risk; then check the costs and contract details. Do not choose a large lot size first and hope the trade works."
        ]
      },
      {
        id: "fx-3-2",
        title: "Lesson 9 — Three Ways to Study the Market",
        readTime: "9 min",
        summary:
          "Learn technical, fundamental, and sentiment analysis and understand the limits of each method.",
        points: [
          "Traders often use three types of analysis: technical analysis, fundamental analysis, and sentiment analysis. Each looks at the market in a different way. None can predict the future with certainty.",
          "9.1 Technical analysis: Technical analysis means studying price charts. A trader looks at past and current price movement to find trends, repeated price areas, and possible trade setups.",
          "A chart can show whether price has been moving up, moving down, or moving sideways. Traders may also study support, resistance, chart patterns, and indicators. These tools do not guarantee what price will do next.",
          "A trend is the general direction of price. An uptrend has a pattern of higher highs and higher lows. A downtrend has a pattern of lower highs and lower lows. A sideways market moves within an area without a clear upward or downward direction.",
          "Support is a price area where buying interest has appeared before. Resistance is a price area where selling interest has appeared before. These are areas to watch, not walls that price cannot cross.",
          "Example: EUR/USD has reached 1.0800 several times and then moved up. A trader may watch 1.0800 as a possible support area. But the price can still fall below it.",
          "Technical analysis can be subjective. Two traders can look at the same chart and reach different conclusions. A good trader writes down clear rules so that the decision is not based only on a feeling.",
          "9.2 Fundamental analysis: Fundamental analysis means studying information about the economy and the world. This can include interest rates, inflation, jobs, economic growth, central-bank decisions, elections, and major events.",
          "This information can affect how people value a currency. For example, a central bank may raise interest rates. This may make its currency more attractive to some investors. But the price can still move the other way if the news was already expected or other facts matter more.",
          "A trader can use an economic calendar to see when important reports are due. Check the time, the country, the event, and the expected level of market impact. Be careful around major news because prices can move quickly and spreads can widen.",
          "9.3 Sentiment analysis: Sentiment means the general mood or view of traders. Sentiment analysis tries to understand whether traders are mostly positive or negative about a currency or market.",
          "Bullish means a trader expects the price to rise. Bearish means a trader expects the price to fall.",
          "Example: Many traders expect the US dollar to rise. This is bullish sentiment for the dollar. If new information surprises the market, the dollar can still fall.",
          "Sentiment is not a guarantee. A market can move against the view held by many traders. Do not copy a crowd without understanding your own trade rules.",
          "9.4 Which type is best? There is no single type that is always best. Some traders use one type. Others combine two or three. The useful method is the one you understand, can test, and can follow with discipline.",
          "Example: A trader may use fundamental analysis to know that a major US jobs report is due. The trader may use technical analysis to mark important price levels. The trader may also check sentiment. The trader still needs a clear risk plan.",
          "Do not add many tools just because they look advanced. Learn what each tool measures. Test whether it helps your decisions. Keep the method simple enough to follow."
        ]
      }
    ]
  },
  {
    id: "fx-phase-4",
    phaseNumber: 4,
    title: "Phase 4: Trading Plan, Risk, Mistakes & Review",
    description:
      "Build a written trading plan, understand risk, avoid common mistakes, keep a journal, and test what you have learned.",
    lessons: [
      {
        id: "fx-4-1",
        title: "Lesson 10 — Build a Trading Plan",
        readTime: "10 min",
        summary:
          "Learn what a trading plan does, how to set SMART goals, choose a trading style, and answer 21 planning questions.",
        points: [
          "10.1 What is a trading plan? A trading plan is a written set of rules for how you will trade. It says what you will trade, when you will trade, why you will enter, when you will leave, and how much you will risk.",
          "A plan helps you make decisions before emotions take over. It cannot make a bad strategy profitable. You must test the plan and review the results.",
          "A useful plan should state the markets or pairs you will study, the trading sessions you will use, the setup you are looking for, the entry rules, the stop-loss rule, the exit rule, the trade-size rule, and the maximum loss you will accept.",
          "10.2 Make goals SMART: A useful goal can be SMART. Specific means the goal is clear. Measurable means you can check your progress. Achievable means it is possible for you. Relevant means it supports your real aim. Time-bound means it has a set period.",
          "Weak goal: 'I want to become rich from Forex.' This goal is not clear and does not tell you what action to take.",
          "Better goal: 'For the next four weeks, I will practise one tested setup on a demo account, record every trade, and review the results every Friday.' This goal gives you clear actions and a time period.",
          "10.3 Choose a trading style: Scalping means trying to take small price moves over a short time. It often requires close attention and quick decisions.",
          "Day trading means opening and closing trades within the same day. A day trader normally does not plan to hold a position overnight.",
          "Swing trading means holding trades for several days or weeks to try to benefit from a larger price move.",
          "Position trading means holding trades for a longer period. A position trader may study long-term economic and market conditions.",
          "Choose a style that fits your time, experience, and ability to handle risk. A style that needs you to watch charts all day may not suit someone who is busy at work or school. No trading style is automatically more profitable than another.",
          "10.4 Questions for your trading plan: Write an honest answer to each question. Your answers should guide your rules.",
          "1. Why do I want to learn to trade?",
          "2. What do I expect to learn or achieve?",
          "3. What are my strengths?",
          "4. What are my weaknesses?",
          "5. How will I manage those weaknesses?",
          "6. What skill or method will I test?",
          "7. What evidence will show that the method may have an edge?",
          "8. Which market or currency pairs will I study?",
          "9. How much time can I spend on the market?",
          "10. Which trading style will I use?",
          "11. Does that style fit my daily life?",
          "12. When will I study, practise, and review trades?",
          "13. What rules must be true before I enter a trade?",
          "14. How much will I risk on one trade?",
          "15. What result would make me stop and review my method?",
          "16. What will I do if the method stops working?",
          "17. What software and equipment do I need?",
          "18. Which broker or provider will I use, and why?",
          "19. How much money can I afford to lose without harming my needs?",
          "20. Where will any extra trading money come from?",
          "21. If I make a profit, how much will I withdraw and how much, if any, will I keep in the account?",
          "Do not write answers only to complete the exercise. Use them to make real rules. If you cannot explain how your method works or how much you can lose, you are not ready to use real money."
        ]
      },
      {
        id: "fx-4-2",
        title: "Lesson 11 — Risk, Discipline, and Common Mistakes",
        readTime: "12 min",
        summary:
          "Understand win rate, reward-to-risk, seven common mistakes, and how to keep a useful trading journal.",
        points: [
          "11.1 Understand risk before you trade: A win is not guaranteed. A stop loss does not remove all risk. Prices can move quickly. Costs can reduce your result. You should only use money that you can afford to lose.",
          "Many new retail traders lose money. Do not believe anyone who says Forex is easy money or that a strategy wins all the time. Be careful with people who promise fixed returns or ask you to send them money to trade for you.",
          "11.2 Know your win rate: Your win rate is the number of winning trades divided by the total number of trades, shown as a percentage.",
          "Formula: Win rate = (number of winning trades ÷ total number of trades) × 100.",
          "Example: You make 100 trades. 55 are wins and 45 are losses. Your win rate is 55%.",
          "A high win rate does not always mean a strategy makes money. The size of the average win and average loss also matters. Costs matter too. A strategy can win often but lose money if its losing trades are much larger than its winning trades.",
          "11.3 Know your reward-to-risk ratio: Reward-to-risk compares the possible gain with the amount you plan to risk. If you risk $10 to try to make $20, the planned reward-to-risk ratio is 2:1.",
          "Worked example: Entry price is 1.0800. Stop loss is 1.0790, which is 10 pips away. Take profit is 1.0820, which is 20 pips away. The planned reward-to-risk ratio is 2:1 before costs and slippage.",
          "The ratio compares the planned price distances or money amounts. It does not tell you whether the trade will win. A 2:1 target can still be missed. A stop loss can also fill at a worse price.",
          "11.4 Seven common mistakes: Learn these mistakes and understand why they are dangerous.",
          "Mistake 1: Keep trading after repeated losses. Do not try to win back a loss by placing more trades. This can lead to rushed decisions and larger losses. Stop and review your decisions. Use a daily loss limit in your plan. If you reach that limit, stop trading for the day.",
          "Mistake 2: Trade without a stop loss. A trade without a clear exit plan can create a very large loss. Decide where the trade idea is no longer valid before you enter. A stop loss does not remove all risk, but trading without a planned exit can leave you exposed to much larger losses.",
          "Mistake 3: Add more money to a losing trade. Adding to a losing trade can make the loss much larger. It may feel like a way to improve your entry price, but the market can keep moving against you. Do not do it unless it is part of a tested plan with a clear total risk limit. A new trader should avoid this practice.",
          "Mistake 4: Risk too much money. A large trade can damage your account after a small price move. Set a risk limit before you enter. Some traders use less than 1% of account value as a guide, but no percentage is safe for everyone. The right amount depends on your situation, method, and ability to accept a loss.",
          "Mistake 5: Revenge trade. Revenge trading means taking a new trade because you are angry about a loss and want your money back. This often leads to poor choices because the decision comes from emotion, not from your trading rules. Take a break. Review the trade when you are calm.",
          "Mistake 6: Choose a broker without checking it. Check the broker's legal name, regulator, fees, withdrawal rules, and customer support. Do not send money to a person who claims they can open or manage an account for you without proper checks. A popular advert is not proof that a broker is safe.",
          "Mistake 7: Expect quick or easy money. Learning takes time. A few winning trades do not prove that you have a good strategy. Test your method over many trades. Do not borrow money or use rent, food, school, or emergency money to trade. Be careful of anyone who promises guaranteed returns.",
          "11.5 Keep a trading journal: A trading journal is a record of your trades. It helps you see what you did, why you did it, and whether you followed your plan.",
          "For each trade, write down the date, currency pair, buy or sell direction, entry price, stop-loss level, take-profit level, trade size, reason for entry, result, and lesson. You can also record the market session, important news, spread, and a chart image if it helps.",
          "Example journal note: 'I bought EUR/USD because my rules showed an upward trend and a price pullback. I risked 0.5% of the demo account. The stop loss was hit. I followed my plan. I will review whether the setup met all my rules.'",
          "A losing trade is not always a bad trade. If you followed a tested plan and accepted the planned risk, you may have made a good decision even though the trade lost. A winning trade is not always a good trade if you broke your rules and were simply lucky.",
          "The goal is not to avoid every loss. The goal is to follow a tested process, keep losses within limits, and learn from your records."
        ]
      },
      {
        id: "fx-4-3",
        title: "Final Practice — Check What You Have Learned",
        readTime: "8 min",
        summary:
          "Test your understanding of the main ideas from all eleven lessons.",
        points: [
          "Answer these questions without looking back at the lessons. If you cannot answer a question, return to the lesson and study that part again.",
          "1. What does Forex mean?",
          "2. What is a currency pair?",
          "3. In EUR/USD, which currency is the base currency?",
          "4. What does EUR/USD at 1.0800 mean?",
          "5. What does it mean to buy EUR/USD?",
          "6. What is a pip in most non-yen major pairs?",
          "7. What is one pip in many yen pairs?",
          "8. What is the spread?",
          "9. What is the difference between a market order and a pending order?",
          "10. What does a stop loss do?",
          "11. What does a take-profit order do?",
          "12. What is a lot?",
          "13. What is leverage?",
          "14. What is margin?",
          "15. Name the four trading sessions in this course.",
          "16. What is a session overlap?",
          "17. What does technical analysis study?",
          "18. What does fundamental analysis study?",
          "19. What does sentiment analysis study?",
          "20. Why should you write a trading plan?",
          "21. Name three mistakes a new trader should avoid."
        ]
      },
      {
        id: "fx-4-4",
        title: "Answer Guide",
        readTime: "5 min",
        summary:
          "Check your answers and review any topic that is still not clear.",
        points: [
          "1. Forex means foreign exchange. It is the exchange of one currency for another.",
          "2. A currency pair is two currencies shown together, such as EUR/USD.",
          "3. EUR, the euro, is the base currency.",
          "4. One euro is worth 1.08 US dollars.",
          "5. You buy euros and sell US dollars. You expect EUR/USD to rise.",
          "6. Usually 0.0001.",
          "7. Usually 0.01.",
          "8. The spread is the difference between the ask price and the bid price.",
          "9. A market order tries to trade now. A pending order waits for a set price or condition.",
          "10. A stop loss tries to close a trade if the price moves against you and reaches your chosen level. It does not guarantee an exact exit price.",
          "11. A take-profit order tries to close a trade at a planned profit level. It does not guarantee a fixed cash profit.",
          "12. A lot is a unit used to measure trade size.",
          "13. Leverage lets you control a larger position with less margin. It increases both gains and losses.",
          "14. Margin is money set aside to support a leveraged trade.",
          "15. Sydney, Tokyo, London, and New York.",
          "16. A time when two trading sessions are open together.",
          "17. Technical analysis studies price charts and price movement.",
          "18. Fundamental analysis studies economic information and world events.",
          "19. Sentiment analysis studies the general mood or view of traders.",
          "20. A trading plan sets rules before emotions affect decisions. It defines what, when, why, and how much you will trade.",
          "21. Examples include trading without a stop loss, risking too much, revenge trading, choosing an unchecked broker, adding to a losing trade, continuing after repeated losses, and expecting quick money.",
          "If your answer is different, check the lesson wording. Some answers may use different words but still explain the same idea correctly."
        ]
      },
      {
        id: "fx-4-5",
        title: "Glossary — Simple Meanings",
        readTime: "6 min",
        summary:
          "A simple reference list for the main words used in this Forex course.",
        points: [
          "Ask price: The price at which you can buy from the market.",
          "Base currency: The first currency in a currency pair.",
          "Bearish: Expecting a price to fall.",
          "Bid price: The price at which you can sell to the market.",
          "Bullish: Expecting a price to rise.",
          "Broker: A company that gives you access to a trading service.",
          "Currency pair: Two currencies shown together, such as EUR/USD.",
          "Demo account: A practice account that uses pretend money.",
          "Equity: Your account value, including open gains and losses.",
          "Forex: Foreign exchange; changing one currency into another.",
          "Fundamental analysis: Studying economic information and world events that may affect prices.",
          "Leverage: Using margin to control a trade that is larger than the money set aside for it.",
          "Liquidity: How easily something can be bought or sold without causing a large price change.",
          "Lot: A unit used to measure trade size.",
          "Margin: Money set aside to support a leveraged trade.",
          "Market order: An instruction to buy or sell now at the best available price.",
          "Pending order: An instruction that waits for a set price or condition before it becomes active.",
          "Pip: A standard unit used to measure a change in a currency pair's price.",
          "Pipette: One tenth of a pip.",
          "Quote currency: The second currency in a currency pair.",
          "Sentiment: The general mood or view of traders.",
          "Slippage: The difference between the price you expected and the price at which your order is filled.",
          "Spread: The difference between the ask price and the bid price.",
          "Stop loss: An instruction to try to close a trade if the price moves against you and reaches a set level.",
          "Support: A price area where buying interest has appeared before.",
          "Take profit: An instruction to try to close a trade at a planned profit level.",
          "Technical analysis: Studying charts and price movement.",
          "Volatility: How much and how quickly a price moves.",
          "Resistance: A price area where selling interest has appeared before."
        ]
      },
      {
        id: "fx-4-6",
        title: "Important Learning Notes and Corrections",
        readTime: "5 min",
        summary:
          "Review key points that prevent common misunderstandings about Forex trading.",
        points: [
          "1. The base currency is not always stronger or more valuable than the quote currency. It is only the first currency written in the pair.",
          "2. A currency pair price tells you how much of the quote currency is needed to buy one unit of the base currency. For example, EUR/USD at 1.0800 means one euro is worth 1.08 US dollars.",
          "3. A pip is a measure of price movement. It is not a fixed amount of money. The cash value of a pip depends on trade size, currency pair, account currency, and other contract details.",
          "4. Gold (XAU/USD) is not a currency pair. XAU is the code for gold. Brokers may use different contract sizes and price steps for gold. Always check the contract details.",
          "5. Bid and ask are described from the trader's point of view. The bid is the price at which you can sell. The ask is the price at which you can buy.",
          "6. The spread is one trading cost. A broker may also charge commission, overnight financing, or other fees. Do not assume that every broker earns money in only one way.",
          "7. A stop loss helps control risk, but it cannot guarantee an exact exit price. Fast markets and price gaps can cause slippage.",
          "8. Forex session times can change when countries move between standard time and daylight-saving time. Do not treat session times as fixed all year. Check a current session calendar and confirm the time zone.",
          "9. A demo account is useful for learning the platform and testing basic ideas. Demo results do not guarantee the same results in a live account. Real trading can involve different emotions, costs, and execution.",
          "10. A high win rate does not automatically mean a strategy is profitable. Average win, average loss, trade costs, and the number of trades all matter.",
          "11. A high reward-to-risk ratio does not guarantee a winning trade. It only compares the planned reward with the planned risk.",
          "12. Leverage does not make a trade safer. It can increase the size of both gains and losses. Choose trade size based on your risk limit, not the maximum size the platform allows.",
          "13. A broker's advert, popularity, or online reviews do not prove that it is safe. Check the legal company, regulator, fees, withdrawal rules, and account terms.",
          "14. No trading session, currency pair, indicator, chart pattern, or strategy guarantees profit. A trade can lose even when your analysis looks reasonable.",
          "15. Do not borrow money or use money needed for living costs to trade. Learn first, practise on a demo account, and understand the full risk before making any decision about live trading."
        ]
      }
    ]
  }
  ,
  {
    id: "fx-phase-supplemental",
    phaseNumber: 1,
    title: "Additional Forex Lessons",
    description: "Core concepts used across the four learning phases.",
    lessons: [
      {
        id: "fx-1-4",
        title: "Why Currencies Are Exchanged",
        readTime: "6 min",
        summary: "Understand why people, companies, banks and governments need different currencies.",
        objectives: [
          "Name common reasons people exchange currencies.",
          "Explain why demand for a currency can change.",
          "Identify the main groups that use the Forex market."
        ],
        points: [
          "Currencies are exchanged because people and organisations need to make payments in different countries.",
          "A traveller may exchange naira for pounds before visiting the United Kingdom.",
          "A Nigerian company may need US dollars to pay a supplier in another country.",
          "An investor may exchange naira for dollars before buying an asset priced in dollars.",
          "Banks and financial companies also exchange currencies for customers and for their own business.",
          "Governments and central banks may hold or manage foreign currency reserves. They may also take part in currency markets.",
          "Some traders try to earn money from changes in exchange rates. They do not know the future price. Their trades can lose money.",
          "When more people want a currency, its price may rise. When demand falls, its price may fall. Supply, demand and new information all affect prices.",
          "Remember: the Forex market exists because people and organisations need to exchange currencies. Trading for profit is only one reason."
        ],
        illustration: {
          src: "/learn/forex/phase-1/why-currencies-are-exchanged.svg",
          alt: "A traveller, a business and an investor exchanging currencies for different reasons.",
          caption: "Different people exchange currencies to make payments, invest and manage business."
        },
        keyTakeaway: "People exchange currencies to pay, travel, invest, do business and manage risk.",
        exercise: {
          id: "fx-1-4-check",
          question: "A Nigerian company must pay a supplier in the United States. Why might it need dollars?",
          options: [
            "The supplier may require payment in dollars.",
            "The company wants to change the price of the naira.",
            "All international payments must use pounds."
          ],
          correctAnswer: 0,
          explanation: "A company may need the currency accepted by its supplier. In this example, that may be US dollars."
        }
      },
      {
        id: "fx-2-6",
        title: "Stop Loss and Take Profit",
        readTime: "7 min",
        summary: "Learn how traders plan where to exit a trade if it loses or reaches a target.",
        objectives: [
          "Explain what a stop loss does.",
          "Explain what a take-profit order does.",
          "Understand why neither order guarantees an exact result."
        ],
        points: [
          "Before opening a trade, a trader should plan how to leave it. Two common exit instructions are stop loss and take profit.",
          "A stop loss tells the platform to try to close a trade if the price moves against the trader and reaches a chosen level.",
          "Example: You buy EUR/USD at 1.0800. You place a stop loss at 1.0770. The planned distance is 30 pips.",
          "A take-profit order tells the platform to try to close a trade when the price reaches a level chosen by the trader.",
          "Example: You buy EUR/USD at 1.0800. You place take profit at 1.0850. The target is 50 pips above the entry.",
          "A stop loss does not guarantee the exact exit price. Fast price changes or gaps can cause slippage. The final loss may be larger than planned.",
          "A take-profit order does not guarantee a fixed cash profit. The money result depends on trade size, costs and the price at which the order is filled.",
          "Do not move a stop loss farther away just because you do not want to accept a loss. Any change should follow a written and tested rule.",
          "Before you enter, know your entry, stop loss, take profit, trade size and possible money loss."
        ],
        illustration: {
          src: "/learn/forex/phase-2/stop-loss-take-profit.svg",
          alt: "A trade entry between a stop-loss level below and a take-profit level above.",
          caption: "A planned trade has an entry, a level that limits risk and a target."
        },
        keyTakeaway: "Plan your exit and your possible loss before you open a trade.",
        exercise: {
          id: "fx-2-6-check",
          question: "You buy EUR/USD at 1.0800 and set a stop loss at 1.0770. What is the planned price distance?",
          options: ["3 pips", "30 pips", "300 pips"],
          correctAnswer: 1,
          explanation: "The difference is 0.0030. For many EUR/USD quotes, that equals 30 pips."
        }
      },
      {
        id: "fx-3-3",
        title: "Reading a Forex Chart and Candlesticks",
        readTime: "8 min",
        summary: "Learn what a price chart shows and how to read the basic parts of a candlestick.",
        objectives: [
          "Identify the time and price axes.",
          "Explain what one candlestick represents.",
          "Identify the open, close, high and low."
        ],
        points: [
          "A price chart shows how the price of a market changes over time. The bottom line usually shows time. The side line usually shows price.",
          "A candlestick is a picture of price movement during one chosen period. The period may be one minute, one hour, one day or another time setting.",
          "Each candle shows four prices: the open, close, high and low.",
          "The open is the first price in the period. The close is the last price in the period. The high is the highest price reached. The low is the lowest price reached.",
          "The thick part of the candle is called the body. The thin lines above or below it are called wicks or shadows.",
          "If the close is above the open, many chart platforms show a bullish candle. If the close is below the open, they show a bearish candle. The colours can differ between platforms.",
          "A candle does not tell you what will happen next. It only summarises what price did during that period.",
          "A one-hour candle and a five-minute candle show different periods. Always check the chart timeframe before reading a candle.",
          "Do not make a trade because one candle looks strong. Use clear rules, check the wider market and decide your risk first."
        ],
        illustration: {
          src: "/learn/forex/phase-3/candlestick-anatomy.svg",
          alt: "A candlestick diagram labelled open, close, high, low, body and wick.",
          caption: "A candlestick summarises four prices during one chart period."
        },
        keyTakeaway: "A candlestick shows the open, close, high and low for one time period.",
        exercise: {
          id: "fx-3-3-check",
          question: "Which part of a candlestick shows the highest price reached?",
          options: ["The body", "The high", "The open"],
          correctAnswer: 1,
          explanation: "The high is the highest price reached during that candle's time period."
        }
      },
      {
        id: "fx-3-4",
        title: "Trends, Support and Resistance",
        readTime: "9 min",
        summary: "Learn to describe the direction of price and identify areas traders may watch.",
        objectives: [
          "Recognise an uptrend, downtrend and sideways market.",
          "Explain support and resistance.",
          "Understand that price levels can fail."
        ],
        points: [
          "A trend is the general direction in which price has been moving. It can move up, move down or move sideways.",
          "An uptrend often forms higher highs and higher lows. Each new high is above the last high. Each pullback low is also above the last low.",
          "A downtrend often forms lower highs and lower lows. Each new high is below the last high. Each new low is also below the last low.",
          "A sideways market moves within an area. It does not show a clear upward or downward direction.",
          "Support is a price area where buyers have shown interest before. Price may rise from that area, but it can also break below it.",
          "Resistance is a price area where sellers have shown interest before. Price may fall from that area, but it can also break above it.",
          "Support and resistance are areas, not exact walls. Price can move through them. A level that held before may fail later.",
          "Example: EUR/USD has moved up several times after reaching the area around 1.0800. A trader may watch that area as possible support. It is not a promise that price will rise again.",
          "Do not draw many lines until every small price move looks important. Mark only areas that have a clear reason in your trading method.",
          "Use trends and levels as information, not as a complete trading strategy. You still need entry rules, an exit plan and a risk limit."
        ],
        illustration: {
          src: "/learn/forex/phase-3/trends-support-resistance.svg",
          alt: "Three simple price diagrams showing an uptrend, downtrend and sideways range, with support and resistance areas.",
          caption: "Price can trend up, trend down or move sideways. Support and resistance are areas to watch."
        },
        keyTakeaway: "Trends describe direction. Support and resistance mark areas where price has reacted before.",
        exercise: {
          id: "fx-3-4-check",
          question: "A market makes higher highs and higher lows. What is this pattern commonly called?",
          options: ["An uptrend", "A downtrend", "A sideways market"],
          correctAnswer: 0,
          explanation: "Higher highs and higher lows are common features of an uptrend."
        }
      }
    ]
  }

];

export const CRYPTO_PHASES: SimplePhase[] = [
  {
    id: "cr-phase-1",
    phaseNumber: 1,
    title: "Phase 1: Understanding Cryptocurrency",
    description: "Learn what cryptocurrency is, how blockchain works, and how digital assets are created, transferred and valued.",
    lessons: [
      {
        id: "cr-1-1",
        title: "Introduction to Cryptocurrency",
        readTime: "10 min",
        summary: "Understand cryptocurrency and why digital currencies exist.",
        points: [
          "Cryptocurrency is a form of digital asset that uses cryptography and computer networks to record and verify transactions.",
          "Unlike traditional bank money, many cryptocurrencies operate on decentralised networks without one central organisation controlling every transaction.",
          "Bitcoin was introduced in 2009. Since then, thousands of other crypto assets and blockchain projects have emerged.",
          "Cryptocurrency prices can change sharply. Digital assets are not guaranteed to increase in value, and some can lose most or all of their value."
        ]
      },
      {
        id: "cr-1-2",
        title: "Understanding Blockchain Technology",
        readTime: "12 min",
        summary: "Learn how blockchains record transactions and maintain a shared record.",
        points: [
          "A blockchain is a shared digital record made up of groups of transactions called blocks.",
          "Blocks are linked using cryptographic methods, making past records difficult to alter without detection.",
          "A network of computers follows agreed rules to validate transactions and maintain the ledger.",
          "Different blockchains use different designs, consensus methods, transaction speeds and security models."
        ]
      },
      {
        id: "cr-1-3",
        title: "Coins, Tokens and Crypto Networks",
        readTime: "10 min",
        summary: "Understand the difference between coins, tokens and the networks they use.",
        points: [
          "A coin is generally the native asset of its own blockchain, such as BTC on Bitcoin or ETH on Ethereum.",
          "A token is usually created using an existing blockchain and its token standards.",
          "One asset can exist in different forms across different networks. These versions are not automatically interchangeable.",
          "Always confirm the receiving network and token contract before sending or receiving an asset."
        ]
      },
      {
        id: "cr-1-4",
        title: "Stablecoins and Cryptocurrency Categories",
        readTime: "10 min",
        summary: "Explore stablecoins and the main categories of crypto assets.",
        points: [
          "Stablecoins are designed to track the value of another asset, often a currency such as the US dollar.",
          "Stablecoins can use cash reserves, other assets, crypto collateral or algorithmic mechanisms to support their design.",
          "Payment tokens, utility tokens, governance tokens and stablecoins serve different purposes.",
          "A stablecoin can still lose its intended peg. Its reserves, issuer, redemption process and technical design all matter."
        ]
      }
    ]
  },
  {
    id: "cr-phase-2",
    phaseNumber: 2,
    title: "Phase 2: Wallets, Exchanges and Security",
    description: "Learn how to store crypto, use exchanges, transfer assets and protect your accounts.",
    lessons: [
      {
        id: "cr-2-1",
        title: "How Cryptocurrency Wallets Work",
        readTime: "12 min",
        summary: "Understand public addresses, private keys and seed phrases.",
        points: [
          "A crypto wallet manages the keys used to access and authorise transactions involving digital assets.",
          "A public address can be shared to receive assets. A private key gives control over the assets associated with it.",
          "A seed phrase can restore access to a wallet. Anyone who obtains it may be able to take control of the funds.",
          "Never share a private key or seed phrase, including with someone claiming to be customer support."
        ]
      },
      {
        id: "cr-2-2",
        title: "Hot Wallets, Cold Wallets and Custody",
        readTime: "10 min",
        summary: "Compare different ways of storing and controlling cryptocurrency.",
        points: [
          "Hot wallets are connected to the internet and are often convenient for regular transactions.",
          "Cold storage keeps private keys offline and can reduce exposure to some online attacks.",
          "Self-custody means you control the keys. Custodial services hold or manage keys on your behalf.",
          "Each method has different security, access, recovery and operational risks."
        ]
      },
      {
        id: "cr-2-3",
        title: "Centralised and Decentralised Exchanges",
        readTime: "12 min",
        summary: "Understand how centralised exchanges and decentralised exchanges operate.",
        points: [
          "A centralised exchange is operated by a company that manages customer accounts and trading services.",
          "A decentralised exchange uses blockchain-based systems, commonly smart contracts, to facilitate trades.",
          "Centralised exchanges can introduce custody, company, withdrawal and account-access risks.",
          "Decentralised exchanges can introduce smart-contract, liquidity, token and transaction risks.",
          "An exchange listing does not prove that an asset is safe or valuable."
        ]
      },
      {
        id: "cr-2-4",
        title: "Crypto Transactions, Networks and Fees",
        readTime: "12 min",
        summary: "Learn how to send and receive cryptocurrency safely.",
        points: [
          "A crypto transfer must use a network supported by both the sending and receiving services.",
          "Transaction fees are paid according to the rules of the network or service being used.",
          "Some transfers are difficult or impossible to reverse after confirmation.",
          "Check the address, network, asset and any required memo or destination tag before confirming a transfer.",
          "A small test transfer can reduce the risk of making a costly mistake with a large amount."
        ]
      },
      {
        id: "cr-2-5",
        title: "Scams, Phishing and Wallet Protection",
        readTime: "12 min",
        summary: "Recognise common attacks and protect your digital assets.",
        points: [
          "Phishing websites and fake applications imitate trusted services to steal passwords or wallet access.",
          "Scammers may use fake giveaways, impersonation, investment promises and urgent messages.",
          "Use unique passwords, multi-factor authentication and verified websites.",
          "Never approve a wallet transaction or sign a message unless you understand what it permits.",
          "No legitimate support agent needs your seed phrase or private key."
        ]
      }
    ]
  },
  {
    id: "cr-phase-3",
    phaseNumber: 3,
    title: "Phase 3: Understanding Crypto Markets",
    description: "Learn how crypto assets are priced, traded and affected by liquidity, supply and market behaviour.",
    lessons: [
      {
        id: "cr-3-1",
        title: "How Crypto Markets Work",
        readTime: "12 min",
        summary: "Understand buyers, sellers, exchanges and how prices are formed.",
        points: [
          "Crypto market prices are influenced by the available supply of an asset and the demand from buyers and sellers.",
          "Different exchanges can show different prices because their orders, liquidity and participants differ.",
          "Crypto markets operate continuously, including weekends and public holidays.",
          "A displayed price does not guarantee that a large order can be filled at that exact price."
        ]
      },
      {
        id: "cr-3-2",
        title: "Trading Pairs, Order Books and Liquidity",
        readTime: "12 min",
        summary: "Learn how trading pairs and order books help match buyers and sellers.",
        points: [
          "A trading pair shows the price of one asset in terms of another, such as BTC/USDT.",
          "An order book lists outstanding buy and sell orders at different prices.",
          "Liquidity describes how easily an asset can be bought or sold without causing a large price change.",
          "Low liquidity can lead to larger spreads, slippage and difficulty exiting a position."
        ]
      },
      {
        id: "cr-3-3",
        title: "Market Orders, Limit Orders and Slippage",
        readTime: "10 min",
        summary: "Understand common order types and the difference between expected and actual execution prices.",
        points: [
          "A market order seeks immediate execution at the best available prices.",
          "A limit order sets the maximum price a buyer will pay or the minimum price a seller will accept.",
          "A stop order becomes active when its trigger condition is reached, subject to the platform's rules.",
          "Slippage occurs when an order executes at a different price from the expected price.",
          "Order execution is affected by liquidity, volatility, order size and exchange design."
        ]
      },
      {
        id: "cr-3-4",
        title: "Market Capitalisation, Supply and Tokenomics",
        readTime: "12 min",
        summary: "Learn how supply, demand and token design affect how crypto assets are evaluated.",
        points: [
          "Market capitalisation is commonly calculated by multiplying an asset's price by its circulating supply.",
          "Maximum supply, total supply and circulating supply describe different measures of token availability.",
          "Token unlocks, emissions, burns and vesting schedules can affect the available supply.",
          "A low token price does not automatically mean an asset is cheap or undervalued.",
          "Market capitalisation is one measure, not proof of quality, adoption or future performance."
        ]
      },
      {
        id: "cr-3-5",
        title: "Why Crypto Prices Move",
        readTime: "12 min",
        summary: "Explore the forces that can cause rapid changes in cryptocurrency prices.",
        points: [
          "Prices can respond to news, regulation, economic conditions, technology changes and market sentiment.",
          "Large orders and changes in liquidity can cause sharp price movements.",
          "Leverage and forced liquidations can increase volatility during fast market moves.",
          "Social media attention can influence short-term demand but does not establish the value of an asset.",
          "Past price movements do not guarantee future results."
        ]
      }
    ]
  },
  {
    id: "cr-phase-4",
    phaseNumber: 4,
    title: "Phase 4: Risk, Research and Responsible Participation",
    description: "Learn to assess risk, research projects, understand derivatives and build a disciplined approach.",
    lessons: [
      {
        id: "cr-4-1",
        title: "Understanding Cryptocurrency Risk",
        readTime: "12 min",
        summary: "Identify the main financial, technical and operational risks of crypto.",
        points: [
          "Crypto assets can experience extreme price changes and may become difficult to sell.",
          "Risks include market losses, exchange failure, wallet theft, software bugs and regulatory changes.",
          "Never assume that an asset, exchange or wallet is safe because it is popular.",
          "Only risk money you can afford to lose. Do not borrow money to speculate."
        ]
      },
      {
        id: "cr-4-2",
        title: "Position Sizing and Leverage",
        readTime: "15 min",
        summary: "Understand how trade size, leverage and liquidation affect potential losses.",
        points: [
          "Position size determines how much exposure a trader has to a market movement.",
          "Leverage allows a trader to control a larger position with less initial margin, but it also increases risk.",
          "Liquidation can occur when account equity falls below the exchange's required maintenance margin.",
          "Stop-loss orders do not guarantee the exact exit price, especially during gaps or extreme volatility.",
          "A beginner should understand unleveraged spot trading before considering leveraged products."
        ]
      },
      {
        id: "cr-4-3",
        title: "Researching a Cryptocurrency Project",
        readTime: "15 min",
        summary: "Learn how to examine a project's purpose, technology, supply and risks.",
        points: [
          "Read the project's documentation and identify the problem it claims to solve.",
          "Examine the team, governance, development activity and real-world use where verifiable.",
          "Review token distribution, unlock schedules, supply changes and concentration of ownership.",
          "Check whether the project's claims can be independently verified.",
          "Be cautious of anonymous promotion, guaranteed returns and pressure to buy quickly."
        ]
      },
      {
        id: "cr-4-4",
        title: "Building a Crypto Participation Plan",
        readTime: "12 min",
        summary: "Create clear rules for research, security, exposure and reviewing decisions.",
        points: [
          "Define your purpose before acquiring or trading a digital asset.",
          "Set limits for how much money and time you are willing to expose to crypto.",
          "Choose a storage method that matches your security needs and ability to manage recovery.",
          "Record the reason for each decision and review what happened without relying only on profit or loss.",
          "Avoid decisions driven by fear of missing out, panic or pressure from online communities."
        ]
      },
      {
        id: "cr-4-5",
        title: "Introduction to Crypto Derivatives",
        readTime: "15 min",
        summary: "Understand futures and perpetual contracts without treating leverage as a beginner shortcut.",
        points: [
          "A derivative is a contract whose value is linked to an underlying asset.",
          "Futures contracts create an agreement to buy or sell an asset at a specified time or under specified settlement rules.",
          "Perpetual contracts do not have a fixed expiry date and may use funding payments to keep contract prices near the underlying market.",
          "Derivatives can involve leverage, margin calls and liquidation.",
          "These products are complex and can cause rapid losses. Understanding the contract rules is essential before use."
        ]
      }
    ]
  }
];


// Course resources are kept separate from the main learning phases.
export const FOREX_RESOURCES: SimpleLesson[] = [
  ...FOREX_PHASE_SOURCE.flatMap((phase) => phase.lessons)
    .filter((lesson) =>
      ["fx-4-3", "fx-4-4", "fx-4-5", "fx-4-6"].includes(lesson.id)
    ),
];

const forexLessonMap = new Map(
  FOREX_PHASE_SOURCE.flatMap((phase) =>
    phase.lessons.map((lesson) => [lesson.id, lesson] as const)
  )
);

function getForexLessons(ids: string[]): SimpleLesson[] {
  return ids.map((id) => {
    const lesson = forexLessonMap.get(id);
    if (!lesson) {
      throw new Error(`Missing Forex lesson: ${id}`);
    }
    return lesson;
  });
}

export const FOREX_PHASES: SimplePhase[] = [
  {
    id: "fx-phase-1",
    phaseNumber: 1,
    title: "Phase 1: Forex Foundations",
    description: "Learn what Forex is, why currencies are exchanged, and how currency pairs and prices work.",
    lessons: getForexLessons(["fx-1-1", "fx-1-2", "fx-1-3", "fx-1-4"]),
  },
  {
    id: "fx-phase-2",
    phaseNumber: 2,
    title: "Phase 2: How the Forex Market Works",
    description: "Understand trading sessions, pips, spreads, brokers, orders and trade exits.",
    lessons: getForexLessons(["fx-2-1", "fx-2-2", "fx-2-3", "fx-2-4", "fx-2-5", "fx-2-6"]),
  },
  {
    id: "fx-phase-3",
    phaseNumber: 3,
    title: "Phase 3: Reading Price and Understanding Trades",
    description: "Learn charts, candlesticks, market structure, trade size, leverage and analysis.",
    lessons: getForexLessons(["fx-3-3", "fx-3-4", "fx-3-1", "fx-3-2"]),
  },
  {
    id: "fx-phase-4",
    phaseNumber: 4,
    title: "Phase 4: Becoming a Responsible Trader",
    description: "Build a trading plan, manage risk, review decisions and test what you have learned.",
    lessons: getForexLessons(["fx-4-1", "fx-4-2", "fx-4-3", "fx-4-4", "fx-4-5", "fx-4-6"]),
  },
];
