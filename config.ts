import { Connection, Keypair, LAMPORTS_PER_SOL } from "@solana/web3.js";
import dotenv from "dotenv";
dotenv.config();

const RPC_URL = process.env.RPC_URL || "";
const STAKED_RPC = process.env.STAKED_RPC || "";
const WALLET_SECRETKEY = process.env.WALLET_SECRETKEY || '';
const secretKey = Uint8Array.from(WALLET_SECRETKEY.split(',').map(num => parseInt(num)));
export const GRPC_URL = process.env.GRPC_URL || "";
export const X_TOKEN = process.env.X_TOKEN || "";
export const GEYSER_URL = process.env.GEYSER_URL || "";
export const BLOX_AUTH_HEADER = process.env.BLOX_AUTH_HEADER || "";
export const connection = new Connection(RPC_URL, "processed");
export const stakedConnection = new Connection(STAKED_RPC, "processed");
export const user_keypair = Keypair.fromSecretKey(secretKey);

export enum SignalMode {
  Geyser,
  GRPC,
}

export enum TxnMode {
  Normal,
  Jito,
  BloxRoute
}

export const TxnConfig = {
  TxnType: TxnMode.Normal, // txn type
  Units: 430000, 
  Microlamports: 300000,
  Tip: { // buy/sell tip amount
    Buy: 0.001 * LAMPORTS_PER_SOL,
    Sell: 0.001 * LAMPORTS_PER_SOL,
  },
  Slippage: 100, // slippage 100%
}

export const BotConfig = {
  SignalType: SignalMode.GRPC, // signal type
  SnipeAt: { // sniping condition
    Min: 0.5 * LAMPORTS_PER_SOL,
    Max: 3.5 * LAMPORTS_PER_SOL,
  },
  SnipeAmount: 0.00001 * LAMPORTS_PER_SOL, // sniping amount
  KeepBuy: false, // keep buy
  CheckDevSell: true, // wait dev's sell
  CheckBuy: true, // wait buy amount hits MinBuyAmount
  CheckBuyAmount: 2.5 * LAMPORTS_PER_SOL, // sell if buy amount >= this
  MaxWaitTime:  5 * 60 * 1000, // 5 min
  SellSteps: [ // sell steps
    { delay: 10 * 1000, amount: 1.0 },
    //{ delay: 2 * 1000, amount: 0.5 },
  ]
}