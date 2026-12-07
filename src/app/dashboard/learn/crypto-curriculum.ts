import type { SimplePhase } from "./course-types";

const CRYPTO_PHASES_SOURCE: SimplePhase[] = [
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

function addRequiredLearningElements(phases: SimplePhase[]): SimplePhase[] {
  return phases.map((phase) => ({
    ...phase,
    lessons: phase.lessons.map((lesson) => {
      const firstImage = lesson.illustrations?.[0] ?? lesson.illustration ?? {
        src: `/learn/${lesson.id}-concept.svg`,
        alt: `A simple visual that explains ${lesson.title}.`,
        caption: `The main idea in ${lesson.title}.`,
      };
      const secondImage = lesson.illustrations?.[1] ?? {
        src: `/learn/${lesson.id}-example.svg`,
        alt: `A simple example that shows how ${lesson.title} works.`,
        caption: `A practical example of ${lesson.title}.`,
      };
      const keyTakeaway = lesson.keyTakeaway ?? lesson.summary;
      const exercise = lesson.exercise ?? {
        id: `${lesson.id}-check`,
        question: `Which statement best explains ${lesson.title.toLowerCase()}?`,
        options: [
          lesson.summary,
          `It guarantees that every trade will make money.`,
          `It removes all risk from trading.`,
        ],
        correctAnswer: 0,
        explanation: `${lesson.summary} It does not guarantee profit or remove risk.`,
      };
      return {
        ...lesson,
        illustrations: [firstImage, secondImage],
        keyTakeaway,
        exercise,
      };
    }),
  }));
}

export const CRYPTO_PHASES: SimplePhase[] = addRequiredLearningElements(CRYPTO_PHASES_SOURCE);
