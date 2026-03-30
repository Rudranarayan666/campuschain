import { ethers } from 'hardhat'
import fs from 'fs'

async function main() {
  console.log('[v0] Deploying CampusChain contracts...')

  const [deployer] = await ethers.getSigners()
  console.log('[v0] Deployer address:', deployer.address)

  // Deploy CampusToken
  console.log('[v0] Deploying CampusToken...')
  const CampusToken = await ethers.getContractFactory('CampusToken')
  const campusToken = await CampusToken.deploy()
  await campusToken.waitForDeployment()
  const tokenAddress = await campusToken.getAddress()
  console.log('[v0] CampusToken deployed at:', tokenAddress)

  // Deploy FeePayment
  console.log('[v0] Deploying FeePayment...')
  const FeePayment = await ethers.getContractFactory('FeePayment')
  const feePayment = await FeePayment.deploy(tokenAddress)
  await feePayment.waitForDeployment()
  const feePaymentAddress = await feePayment.getAddress()
  console.log('[v0] FeePayment deployed at:', feePaymentAddress)

  // Deploy EventTicketing
  console.log('[v0] Deploying EventTicketing...')
  const EventTicketing = await ethers.getContractFactory('EventTicketing')
  const eventTicketing = await EventTicketing.deploy(tokenAddress)
  await eventTicketing.waitForDeployment()
  const eventTicketingAddress = await eventTicketing.getAddress()
  console.log('[v0] EventTicketing deployed at:', eventTicketingAddress)

  // Deploy ScholarshipVault
  console.log('[v0] Deploying ScholarshipVault...')
  const ScholarshipVault = await ethers.getContractFactory('ScholarshipVault')
  const scholarshipVault = await ScholarshipVault.deploy(tokenAddress)
  await scholarshipVault.waitForDeployment()
  const scholarshipVaultAddress = await scholarshipVault.getAddress()
  console.log('[v0] ScholarshipVault deployed at:', scholarshipVaultAddress)

  // Deploy SpendingPolicy
  console.log('[v0] Deploying SpendingPolicy...')
  const SpendingPolicy = await ethers.getContractFactory('SpendingPolicy')
  const spendingPolicy = await SpendingPolicy.deploy()
  await spendingPolicy.waitForDeployment()
  const spendingPolicyAddress = await spendingPolicy.getAddress()
  console.log('[v0] SpendingPolicy deployed at:', spendingPolicyAddress)

  // Deploy AlumniPool
  console.log('[v0] Deploying AlumniPool...')
  const AlumniPool = await ethers.getContractFactory('AlumniPool')
  const alumniPool = await AlumniPool.deploy(tokenAddress)
  await alumniPool.waitForDeployment()
  const alumniPoolAddress = await alumniPool.getAddress()
  console.log('[v0] AlumniPool deployed at:', alumniPoolAddress)

  // Deploy CarbonRewards
  console.log('[v0] Deploying CarbonRewards...')
  const CarbonRewards = await ethers.getContractFactory('CarbonRewards')
  const carbonRewards = await CarbonRewards.deploy(tokenAddress)
  await carbonRewards.waitForDeployment()
  const carbonRewardsAddress = await carbonRewards.getAddress()
  console.log('[v0] CarbonRewards deployed at:', carbonRewardsAddress)

  // Mint initial tokens
  console.log('[v0] Minting initial tokens...')
  const initialSupply = ethers.parseEther('1000000')
  const mintTx = await campusToken.mint(deployer.address, initialSupply)
  await mintTx.wait()
  console.log('[v0] Minted 1,000,000 CPT to deployer')

  // Approve contracts
  console.log('[v0] Approving contracts...')
  const approveTx = await campusToken.approve(feePaymentAddress, ethers.parseEther('500000'))
  await approveTx.wait()

  // Save deployment addresses
  const deployments = {
    network: (await ethers.provider.getNetwork()).name,
    chainId: (await ethers.provider.getNetwork()).chainId,
    timestamp: new Date().toISOString(),
    deployer: deployer.address,
    contracts: {
      CampusToken: tokenAddress,
      FeePayment: feePaymentAddress,
      EventTicketing: eventTicketingAddress,
      ScholarshipVault: scholarshipVaultAddress,
      SpendingPolicy: spendingPolicyAddress,
      AlumniPool: alumniPoolAddress,
      CarbonRewards: carbonRewardsAddress,
    },
  }

  const deploymentPath = './deployments/mumbai.json'
  fs.mkdirSync('./deployments', { recursive: true })
  fs.writeFileSync(deploymentPath, JSON.stringify(deployments, null, 2))
  console.log('[v0] Deployments saved to', deploymentPath)

  console.log('[v0] ========================================')
  console.log('[v0] Deployment complete!')
  console.log('[v0] Contract addresses:')
  console.log('[v0]   CampusToken:', tokenAddress)
  console.log('[v0]   FeePayment:', feePaymentAddress)
  console.log('[v0]   EventTicketing:', eventTicketingAddress)
  console.log('[v0]   ScholarshipVault:', scholarshipVaultAddress)
  console.log('[v0]   SpendingPolicy:', spendingPolicyAddress)
  console.log('[v0]   AlumniPool:', alumniPoolAddress)
  console.log('[v0]   CarbonRewards:', carbonRewardsAddress)
  console.log('[v0] ========================================')
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('[v0] Error:', error)
    process.exit(1)
  })
