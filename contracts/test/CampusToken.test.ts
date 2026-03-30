import { expect } from 'chai'
import { ethers } from 'hardhat'

describe('CampusToken', () => {
  let campusToken: any
  let owner: any
  let addr1: any

  beforeEach(async () => {
    const CampusToken = await ethers.getContractFactory('CampusToken')
    campusToken = await CampusToken.deploy()
    ;[owner, addr1] = await ethers.getSigners()
  })

  it('should deploy with correct name and symbol', async () => {
    expect(await campusToken.name()).to.equal('CampusToken')
    expect(await campusToken.symbol()).to.equal('CPT')
  })

  it('should mint tokens', async () => {
    const amount = ethers.parseEther('1000')
    await campusToken.mint(owner.address, amount)
    expect(await campusToken.balanceOf(owner.address)).to.equal(amount)
  })

  it('should batch mint tokens', async () => {
    const recipients = [owner.address, addr1.address]
    const amounts = [ethers.parseEther('1000'), ethers.parseEther('500')]
    await campusToken.batchMint(recipients, amounts)
    expect(await campusToken.balanceOf(owner.address)).to.equal(amounts[0])
    expect(await campusToken.balanceOf(addr1.address)).to.equal(amounts[1])
  })

  it('should allow transfers', async () => {
    const amount = ethers.parseEther('1000')
    await campusToken.mint(owner.address, amount)
    await campusToken.transfer(addr1.address, ethers.parseEther('100'))
    expect(await campusToken.balanceOf(addr1.address)).to.equal(ethers.parseEther('100'))
  })

  it('should burn tokens', async () => {
    const amount = ethers.parseEther('1000')
    await campusToken.mint(owner.address, amount)
    await campusToken.burn(ethers.parseEther('100'))
    expect(await campusToken.balanceOf(owner.address)).to.equal(ethers.parseEther('900'))
  })
})
