import type { LearnTrack } from "./types";

export const LEARN_TRACKS: LearnTrack[] = [
{
id: "fx-school",
title: "Forex & Market Basics",
badge: "Beta",
description:
  "Structured lessons modeled on clear school-style progression—ready for your pasted lessons and chart images.",
modules: [
  {
    id: "fx-m1",
    code: "MOD 01",
    title: "Market & Order Foundations",
    description: "Pairs, pips, lots, spreads, and core order types.",
    lessons: [
      {
        id: "fx-l1",
        title: "What Is Traded in Forex & How Quotes Work",
        duration: "7 min",
        summary:
          "Read base and quote currencies, understand exchange rate moves, and spot key session windows.",
        blocks: [
          {
            type: "paragraph",
            text: "In forex, you always buy one currency while selling another. In EUR/USD = 1.0850, EUR is the base currency and USD is the quote currency.",
          },
          {
            type: "list",
            items: [
              "EUR is the unit you buy or sell (1 base unit).",
              "USD is the quote price showing how much 1 EUR costs.",
              "A rise from 1.0850 to 1.0900 means EUR strengthened against USD.",
            ],
          },
          {
            type: "image",
            src: "/education/fx-quote-example.png",
            alt: "Example currency pair quote breakdown",
            caption: "Place chart/diagram image at public/education/fx-quote-example.png",
          },
        ],
        keyTakeaway: "Always track both currencies in a pair—economic news on either side moves price.",
        quiz: {
          question: "If EUR/USD moves from 1.0850 to 1.0900, what happened?",
          options: ["EUR rose against USD", "EUR fell against USD", "Spread became zero"],
          correctIndex: 0,
          explanation: "A higher quote price means 1 EUR buys more USD.",
        },
      },
      {
        id: "fx-l2",
        title: "Pips, Lot Sizes & Position Risk Math",
        duration: "8 min",
        summary:
          "Connect stop-loss distance and lot size to a fixed dollar risk per trade.",
        blocks: [
          {
            type: "paragraph",
            text: "Most FX pairs measure pips at the fourth decimal place (0.0001), while JPY pairs measure pips at the second decimal place (0.01).",
          },
          {
            type: "formula",
            label: "Position Size Formula",
            formula: "Lot Size = Dollar Risk / (Stop Loss in Pips × Pip Value per Lot)",
            note: "Keep risk per trade controlled (for example 0.50% to 1.00% of account equity).",
          },
        ],
        keyTakeaway: "Never pick lot size first—calculate it from your stop-loss and risk limit.",
      },
    ],
  },
],
},
{
id: "crypto-school",
title: "Crypto & Security Basics",
badge: "Beta",
description:
  "Spot vs. perpetual futures, leverage traps, wallet custody, and scam protection.",
modules: [
  {
    id: "cr-m1",
    code: "CR 01",
    title: "Crypto Mechanics & Custody",
    description: "Spot vs. leverage, wallets, and protecting funds.",
    lessons: [
      {
        id: "cr-l1",
        title: "Spot vs. Futures & Leverage Risk",
        duration: "7 min",
        summary:
          "Understand how leverage amplifies both gains and liquidation risk in fast crypto moves.",
        blocks: [
          {
            type: "paragraph",
            text: "Spot trades settle directly in the underlying asset without liquidation mechanics. Leveraged derivatives amplify small price swings and can liquidate over-leveraged accounts fast.",
          },
          {
            type: "callout",
            title: "Safety Rule",
            text: "Never share seed phrases, connect unknown wallets to blind approvals, or treat social-media signal hype as guaranteed.",
          },
        ],
        keyTakeaway: "Position size and stop placement control risk—high leverage is a trap for oversized bets.",
      },
    ],
  },
],
},
];
