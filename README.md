# Tip Jar

A "Buy me a coffee" dApp on Ethereum. Anyone can send a tip in ETH with a short message, and every tip is stored on-chain and shown on the page. Only the contract owner can withdraw the collected tips.

Built with **Solidity**, **React**, **TypeScript**, **wagmi** and **viem**, deployed on the **Sepolia** testnet.

> 🚧 Work in progress. See the [Roadmap](#roadmap) below.

---

## Features

- ✅ View all tips: sender address, message, amount (ETH) and time, read directly from the contract
- ✅ Smart contract with owner-only withdrawal
- 🔜 Connect wallet (MetaMask)
- 🔜 Send a tip with a message
- 🔜 Live updates when someone else sends a tip
- 🔜 Owner dashboard with withdraw button

## Tech Stack

| Layer | Tools |
|---|---|
| Smart contract | Solidity `^0.8.24`, Remix |
| Frontend | React, TypeScript, Vite |
| Web3 | wagmi v3, viem, TanStack Query |
| Network | Ethereum Sepolia testnet |

## Smart Contract

**Address (Sepolia):** [`0xYOUR_CONTRACT_ADDRESS`](https://sepolia.etherscan.io/address/0xYOUR_CONTRACT_ADDRESS)

| Function | Type | Description |
|---|---|---|
| `tip(string message)` | `payable` | Send ETH with a message. Reverts if no ETH is sent. |
| `getTips()` | `view` | Returns all tips |
| `withdraw(address to)` | owner only | Sends the full contract balance to `to` |
| `owner()` | `view` | Address that deployed the contract |

**Event:** `NewTip(address indexed from, string message, uint256 amount, uint256 timestamp)`

## Project Structure

```
tip-jar/
├── contracts/
│   └── src/
│       └── TipJar.sol      # Solidity smart contract
└── frontend/               # React + Vite app
    └── src/
        ├── wagmi.ts        # wagmi config (Sepolia)
        ├── contract.ts     # contract address + ABI
        ├── TipList.tsx     # list of all tips
        └── main.tsx        # providers setup
```

## Getting Started

### Prerequisites

- Node.js 22+
- [MetaMask](https://metamask.io/) browser extension
- Some Sepolia test ETH (from any Sepolia faucet)

### Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Deploy your own contract (optional)

1. Open [Remix](https://remix.ethereum.org) and paste `contracts/src/TipJar.sol`
2. Compile with Solidity `0.8.24` or newer
3. In **Deploy & Run**, choose **Injected Provider - MetaMask** (on Sepolia) and deploy
4. Copy the new contract address and ABI into `frontend/src/contract.ts`

## Roadmap

- [x] Smart contract: tip, getTips, owner-only withdraw
- [x] Tip list
- [ ] Connect wallet
- [ ] Tip form (message + ETH amount)
- [ ] Auto-refresh after sending a tip
- [ ] Owner withdraw panel
- [ ] Live updates with contract events
- [ ] Styling
- [ ] Deploy frontend to Vercel
