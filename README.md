# remittance-protocol

Modular cross-border remittance SDK built on Stellar. Each module is independently usable and claimable on Drips.

## Modules

| Module | Description |
|--------|-------------|
| `stellar.js` | Account creation, balance check, payment |
| `fees.js` | Tiered fee calculator |

## Usage

```js
import { send, netAmount } from "remittance-protocol";

const net = netAmount(500); // 499.85 XLM after 0.30% fee
const hash = await send({ senderSecret, recipientPublicKey, amount: net });
```

## Test

```bash
npm test
```

## Drips

Each module is a separate fundable dependency on [Drips Network](https://drips.network).
