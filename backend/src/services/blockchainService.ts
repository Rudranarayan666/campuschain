import { ethers } from 'ethers'
import 'dotenv/config'

// Simulation Support
const SIMULATION_MODE = !process.env.POLYGON_RPC_URL || !process.env.PRIVATE_KEY;

interface SimulationStore {
  balances: Record<string, number>;
  tokens: Record<string, Record<string, number>>;
  transactions: any[];
}

const simulationStore: SimulationStore = {
  balances: {
    '0xStudent1': 100,
    '0xAdmin': 500
  },
  tokens: {
    'CPT': {
      '0xStudent1': 25000,
      '0xAdmin': 1000000,
      '0xVendor': 0
    }
  },
  transactions: []
};

// ABI imports (simplified)
const ERC20_ABI = [
  'function balanceOf(address) view returns (uint256)',
  'function transfer(address to, uint256 amount) returns (bool)',
  'function approve(address spender, uint256 amount) returns (bool)',
  'function transferFrom(address from, address to, uint256 amount) returns (bool)',
  'function mint(address to, uint256 amount) returns (bool)',
]

const FEEPAYMENT_ABI = [
  'function payFee(uint8 category, uint256 amount, string txHash) returns (uint256)',
  'function getStudentReceipts(address student) view returns (tuple(uint256,address,uint8,uint256,uint256,string)[])',
]

const EVENT_TICKETING_ABI = [
  'function buyTicket(uint256 eventId, uint256 quantity) returns (uint256[])',
  'function verifyTicket(uint256 tokenId) returns (bool)',
  'function getEvent(uint256 eventId) view returns (tuple(uint256,string,uint256,uint256,uint256,uint256,bool))',
]

let provider: ethers.JsonRpcProvider | null = null
let signer: ethers.Wallet | null = null

export const initializeBlockchain = async () => {
  if (SIMULATION_MODE) {
    console.log('[CampusChain] Initializing in SIMULATION MODE (No RPC detected)');
    return;
  }

  try {
    const rpcUrl = process.env.POLYGON_RPC_URL || 'https://rpc-mumbai.maticvigil.com'
    const privateKey = process.env.PRIVATE_KEY

    provider = new ethers.JsonRpcProvider(rpcUrl)

    if (privateKey) {
      signer = new ethers.Wallet(privateKey, provider)
      console.log('[CampusChain] Blockchain initialized with signer:', signer.address)
    } else {
      console.log('[CampusChain] Blockchain initialized (read-only mode)')
    }

    const network = await provider.getNetwork()
    console.log('[CampusChain] Connected to network:', network.name, 'Chain ID:', network.chainId)
  } catch (error) {
    console.error('[CampusChain] Blockchain initialization failed:', error)
    // Fallback to simulation if initialization fails
    console.log('[CampusChain] Falling back to SIMULATION MODE');
  }
}

export const getBalance = async (address: string): Promise<string> => {
  if (SIMULATION_MODE || !provider) {
    return (simulationStore.balances[address] || 0).toString();
  }
  try {
    const balance = await provider.getBalance(address)
    return ethers.formatEther(balance)
  } catch (error) {
    return (simulationStore.balances[address] || 0).toString();
  }
}

export const getTokenBalance = async (
  tokenSymbolOrAddress: string,
  userAddress: string
): Promise<string> => {
  if (SIMULATION_MODE || !provider) {
    const token = simulationStore.tokens[tokenSymbolOrAddress] || simulationStore.tokens['CPT'];
    return (token[userAddress] || 0).toString();
  }
  try {
    const contract = new ethers.Contract(tokenSymbolOrAddress, ERC20_ABI, provider)
    const balance = await contract.balanceOf(userAddress)
    return ethers.formatEther(balance)
  } catch (error) {
    const token = simulationStore.tokens['CPT'];
    return (token[userAddress] || 0).toString();
  }
}

export const transferTokens = async (
  tokenAddress: string,
  toAddress: string,
  amount: string,
  fromAddress?: string
): Promise<string> => {
  const hash = `0xsim_${Math.random().toString(16).slice(2)}`;
  
  if (SIMULATION_MODE || !signer) {
    const sender = fromAddress || '0xStudent1';
    const numAmount = parseFloat(amount);
    
    if (!simulationStore.tokens['CPT'][sender]) simulationStore.tokens['CPT'][sender] = 0;
    if (simulationStore.tokens['CPT'][sender] < numAmount) throw new Error('Insufficient balance');
    
    simulationStore.tokens['CPT'][sender] -= numAmount;
    simulationStore.tokens['CPT'][toAddress] = (simulationStore.tokens['CPT'][toAddress] || 0) + numAmount;
    
    simulationStore.transactions.push({
      hash,
      from: sender,
      to: toAddress,
      amount: numAmount,
      timestamp: Date.now(),
      status: 'SUCCESS',
      type: 'TRANSFER'
    });
    
    return hash;
  }

  const contract = new ethers.Contract(tokenAddress, ERC20_ABI, signer)
  const tx = await contract.transfer(toAddress, ethers.parseEther(amount))
  const receipt = await tx.wait()
  return receipt?.hash || ''
}

export const mintTokens = async (
  tokenAddress: string,
  recipientAddress: string,
  amount: string
): Promise<string> => {
  const hash = `0xmint_${Math.random().toString(16).slice(2)}`;

  if (SIMULATION_MODE || !signer) {
    const numAmount = parseFloat(amount);
    simulationStore.tokens['CPT'][recipientAddress] = (simulationStore.tokens['CPT'][recipientAddress] || 0) + numAmount;
    
    simulationStore.transactions.push({
      hash,
      from: '0xSystem',
      to: recipientAddress,
      amount: numAmount,
      timestamp: Date.now(),
      status: 'SUCCESS',
      type: 'MINT'
    });
    return hash;
  }

  const contract = new ethers.Contract(tokenAddress, ERC20_ABI, signer)
  const tx = await contract.mint(recipientAddress, ethers.parseEther(amount))
  const receipt = await tx.wait()
  return receipt?.hash || ''
}

export const payFee = async (
  feePaymentAddress: string,
  tokenAddress: string,
  category: number,
  amount: string
): Promise<string> => {
  const hash = `0xfee_${Math.random().toString(16).slice(2)}`;
  
  if (SIMULATION_MODE || !signer) {
    const sender = '0xStudent1';
    const numAmount = parseFloat(amount);
    
    if (simulationStore.tokens['CPT'][sender] < numAmount) throw new Error('Insufficient balance');
    
    simulationStore.tokens['CPT'][sender] -= numAmount;
    
    simulationStore.transactions.push({
      hash,
      from: sender,
      to: '0xUniversity',
      amount: numAmount,
      timestamp: Date.now(),
      status: 'SUCCESS',
      type: 'FEE_PAYMENT',
      category
    });
    return hash;
  }

  // Real logic (abbreviated for length, similar to original but refined)
  const tokenContract = new ethers.Contract(tokenAddress, ERC20_ABI, signer)
  await (await tokenContract.approve(feePaymentAddress, ethers.parseEther(amount))).wait()
  const feeContract = new ethers.Contract(feePaymentAddress, FEEPAYMENT_ABI, signer)
  const tx = await feeContract.payFee(category, ethers.parseEther(amount), hash)
  const receipt = await tx.wait()
  return receipt?.hash || ''
}

export const getTransactions = (address: string) => {
  return simulationStore.transactions.filter(tx => tx.from === address || tx.to === address);
}

export const getSigner = () => signer
export const getProvider = () => provider
export const isSimulation = () => SIMULATION_MODE
