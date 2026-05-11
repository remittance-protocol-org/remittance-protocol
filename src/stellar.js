// src/stellar.js — thin wrapper around Stellar SDK for remittance ops
import { Keypair, Networks, TransactionBuilder, Operation, Asset, BASE_FEE, Horizon } from "@stellar/stellar-sdk";

const server = new Horizon.Server("https://horizon-testnet.stellar.org");

export async function createAccount() {
  const kp = Keypair.random();
  await fetch(`https://friendbot.stellar.org?addr=${kp.publicKey()}`);
  return { publicKey: kp.publicKey(), secretKey: kp.secret() };
}

export async function getBalance(publicKey) {
  const account = await server.loadAccount(publicKey);
  return account.balances.map(b => ({ asset: b.asset_type === "native" ? "XLM" : b.asset_code, balance: b.balance }));
}

export async function send({ senderSecret, recipientPublicKey, amount, asset = Asset.native() }) {
  const sender = Keypair.fromSecret(senderSecret);
  const account = await server.loadAccount(sender.publicKey());
  const tx = new TransactionBuilder(account, { fee: BASE_FEE, networkPassphrase: Networks.TESTNET })
    .addOperation(Operation.payment({ destination: recipientPublicKey, asset, amount: String(amount) }))
    .setTimeout(30)
    .build();
  tx.sign(sender);
  const result = await server.submitTransaction(tx);
  return result.hash;
}
