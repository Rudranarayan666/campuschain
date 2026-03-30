import { expect } from 'chai'
import { ethers } from 'hardhat'

describe('CampusChain Integration Tests', () => {
  let campusToken: any
  let feePayment: any
  let eventTicketing: any
  let owner: any
  let student1: any
  let student2: any

  beforeEach(async () => {
    ;[owner, student1, student2] = await ethers.getSigners()

    // Deploy CampusToken
    const CampusToken = await ethers.getContractFactory('CampusToken')
    campusToken = await CampusToken.deploy()

    // Deploy FeePayment
    const FeePayment = await ethers.getContractFactory('FeePayment')
    feePayment = await FeePayment.deploy(await campusToken.getAddress())

    // Deploy EventTicketing
    const EventTicketing = await ethers.getContractFactory('EventTicketing')
    eventTicketing = await EventTicketing.deploy(await campusToken.getAddress())

    // Mint tokens to students
    await campusToken.mint(student1.address, ethers.parseEther('100000'))
    await campusToken.mint(student2.address, ethers.parseEther('100000'))
  })

  describe('Fee Payment Flow', () => {
    it('should record fee payment and generate receipt', async () => {
      const amount = ethers.parseEther('50000')
      
      // Approve token transfer
      await campusToken.connect(student1).approve(await feePayment.getAddress(), amount)

      // Pay fee
      const txHash = '0x' + Math.random().toString(16).substr(2, 40)
      const tx = await feePayment.connect(student1).payFee(0, amount, txHash)
      
      // Check receipt was created
      const receipts = await feePayment.getStudentReceipts(student1.address)
      expect(receipts.length).to.equal(1)
      expect(receipts[0].amount).to.equal(amount)
    })
  })

  describe('Event Ticketing Flow', () => {
    it('should allow students to buy event tickets', async () => {
      // Create event (admin)
      await eventTicketing.createEvent('Test Event', Math.floor(Date.now() / 1000) + 86400, ethers.parseEther('500'), 100)

      // Approve and buy ticket
      const cost = ethers.parseEther('500')
      await campusToken.connect(student1).approve(await eventTicketing.getAddress(), cost)
      
      const tx = await eventTicketing.connect(student1).buyTicket(1, 1)
      expect(tx).to.not.be.null
    })
  })

  describe('P2P Token Transfer', () => {
    it('should allow students to send tokens to each other', async () => {
      const amount = ethers.parseEther('1000')
      const initialBalance = await campusToken.balanceOf(student2.address)

      await campusToken.connect(student1).transfer(student2.address, amount)

      const finalBalance = await campusToken.balanceOf(student2.address)
      expect(finalBalance).to.equal(initialBalance + amount)
    })
  })

  describe('Token Burning', () => {
    it('should allow students to burn tokens', async () => {
      const burnAmount = ethers.parseEther('1000')
      const initialBalance = await campusToken.balanceOf(student1.address)

      await campusToken.connect(student1).burn(burnAmount)

      const finalBalance = await campusToken.balanceOf(student1.address)
      expect(finalBalance).to.equal(initialBalance - burnAmount)
    })
  })
})
