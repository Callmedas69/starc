import type { Mission } from "@/types";

/** The 6 MVP missions: the onboarding spine. Order matters. */
export const missions: Mission[] = [
  {
    id: "understand-arc",
    order: 1,
    title: "Understand Arc",
    phase: "Foundation",
    objective: "Understand what Arc is and the problem it solves.",
    why: "Builders need context before building. Five minutes of orientation prevents hours of confusion later.",
    actions: [
      'Read the "What Is Arc?" guide',
      "Understand the ecosystem overview (Identity, Commerce, Payments, Wallet)",
      "Note Arc's value proposition in one sentence",
    ],
    verify: 'You can answer: "What problem does Arc solve?"',
    reward: "Arc Explorer",
    nextId: "create-wallet",
    guideSlug: "what-is-arc",
  },
  {
    id: "create-wallet",
    order: 2,
    title: "Create Wallet",
    phase: "Setup",
    objective: "Create a wallet capable of interacting with Arc.",
    why: "A wallet is required for every blockchain interaction: deploying, signing, and paying.",
    actions: [
      "Install a compatible wallet (MetaMask, Rabby, Coinbase Wallet, or Rainbow)",
      "Add Arc Testnet manually: RPC https://rpc.testnet.arc.network, Chain ID 5042002, currency USDC, explorer https://testnet.arcscan.app",
      "Securely back up your recovery phrase, then switch to Arc Testnet",
    ],
    verify: "A wallet address has been generated and Arc Testnet is the active network.",
    reward: "Wallet Ready",
    nextId: "get-testnet-assets",
  },
  {
    id: "get-testnet-assets",
    order: 3,
    title: "Get Testnet Assets",
    phase: "Setup",
    objective: "Acquire testnet funds to pay for deployment.",
    why: "Deploying to the Arc testnet requires test assets for gas.",
    actions: [
      "Open the Circle Faucet at https://faucet.circle.com",
      "Select Arc Testnet and paste your wallet address to request testnet USDC",
      "Confirm the USDC balance in your wallet or on https://testnet.arcscan.app",
    ],
    verify: "Your wallet shows a non-zero testnet USDC balance.",
    reward: "Funding Ready",
    nextId: "setup-environment",
  },
  {
    id: "setup-environment",
    order: 4,
    title: "Setup Development Environment",
    phase: "Setup",
    objective: "Prepare a local environment ready to build.",
    why: "A working local environment is required before you can deploy anything.",
    actions: [
      "Install Foundry: curl -L https://foundry.paradigm.xyz | bash && foundryup",
      "Scaffold a project: forge init hello-arc && cd hello-arc",
      'Create a .env with ARC_TESTNET_RPC_URL="https://rpc.testnet.arc.network", then source it',
    ],
    verify: "forge test passes locally.",
    reward: "Builder Environment Ready",
    nextId: "deploy-first-project",
  },
  {
    id: "deploy-first-project",
    order: 5,
    title: "Deploy First Project",
    phase: "Build",
    objective: "Deploy your first application to Arc.",
    why: "The first deployment is the single most important activation milestone. Shipping beats studying.",
    actions: [
      'Follow the "Build Your First Project" guide',
      "Deploy: forge create src/Counter.sol:Counter --rpc-url $ARC_TESTNET_RPC_URL --private-key $PRIVATE_KEY --broadcast",
      "Verify the transaction hash on https://testnet.arcscan.app",
    ],
    verify: "Your deployment is visible on Arc (contract address + transaction hash).",
    reward: "Arc Builder",
    nextId: "explore-ecosystem",
    guideSlug: "build-your-first-project",
  },
  {
    id: "explore-ecosystem",
    order: 6,
    title: "Explore Ecosystem",
    phase: "Expansion",
    objective: "Discover the infrastructure available for your next build.",
    why: "Knowing what exists lets you choose a specialization and build something meaningful.",
    actions: [
      "Review ERC-8004 (Identity)",
      "Review ERC-8183 (Commerce)",
      "Review x402 + Circle Wallet (Payments)",
      "Wire Arc into your AI coding tool (MCP + Circle skills)",
      "Browse the Tools directory",
    ],
    verify: "You have chosen one area to explore next.",
    reward: "Ecosystem Navigator",
    nextId: null,
    guideSlug: "build-with-ai-tools",
  },
];

export const TOTAL_MISSIONS = missions.length;

export function getMission(id: string): Mission | undefined {
  return missions.find((m) => m.id === id);
}
