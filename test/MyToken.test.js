// import chaiAsPromised from 'chai-as-promised';
const MyToken = artifacts.require("MyToken.sol");

const chai = require("chai");
const BN = web3.utils.BN; // Sử dụng BN có sẵn trong web3 từ Truffle
const chaiBN = require("chai-bn")(BN); // Truyền BN vào chai-bn

chai.use(require('chai-as-promised'));
chai.use(require('chai-bn')(BN));
chai.use(chaiBN);

// use(chaiAsPromised);
const { expect } = chai;
// import("chai-as-promised").then((chaiAsPromised) => {

contract("MyToken test", async (accounts) => {
  let instance;
  let totalSupply;

  beforeEach(async () => {
    instance = await MyToken.deployed(); // Đảm bảo rằng mỗi bài test sẽ sử dụng instance mới của hợp đồng
    totalSupply = await instance.totalSupply();
    console.log("Total Supply: ", totalSupply.toString()); // Log tổng cung để kiểm tra
  });

  // console.log("accounts", accounts);
  // console.log("deployerAccount", deployerAccount);
  // console.log("anotherAccount", anotherAccount);

  // it("should log this message", async () => {
  //   console.log("Test is running..."); // Thêm log để kiểm tra
  //   assert(accounts.length > 0, "There should be at least one account");
  // });

  // let instance = await MyToken.deployed();
  // let totalSupply = await instance.totalSupply();
  const [deployerAccount, anotherAccount] = accounts; // Destructure accounts

  it("All tokens should be in first account", async () => {
    // Kiểm tra nếu số dư của tài khoản đầu tiên là tổng cung
    const balance = await instance.balanceOf(deployerAccount);
    console.log("Balance of first account: ", balance.toString()); // Log số dư tài khoản đầu tiên

    expect(balance).to.be.a.bignumber.equal(totalSupply);
    // expect(balance).equal(totalSupply);
  });

  it("should be possible to send tokens between accounts", async () => {
    //   const sendToken = 1;
    //   console.log("Sending tokens from deployerAccount to anotherAccount...");

    //   // Kiểm tra số dư tài khoản deployer là chính xác
    //   const senderBalanceBefore = await instance.balanceOf(deployerAccount);
    //   const receiverBalanceBefore = await instance.balanceOf(anotherAccount);

    //   await instance.transfer(anotherAccount, sendToken, {
    //     from: deployerAccount,
    //   });
    //   instance.utils.balance.BN.sendToken()

    //   const senderBalanceAfter = await instance.balanceOf(deployerAccount);
    //   const receiverBalanceAfter = await instance.balanceOf(anotherAccount);

    //   console.log("Sender balance before:", senderBalanceBefore.toString());
    //   console.log("Sender balance after:",  senderBalanceAfter.toString());
    //   console.log("Receiver balance before:", receiverBalanceBefore.toString());
    //   console.log("Receiver balance after:", receiverBalanceAfter.toString());

    //   // Kiểm tra số dư tài khoản deployer đã được cập nhật
    //  await  expect(senderBalanceAfter).to.be.a.bignumber.equal(
    //     senderBalanceBefore.sub(new BN(sendToken))
    //   );

    //   // Kiểm tra số dư tài khoản thứ hai đã được cập nhật
    //   await expect(receiverBalanceAfter).to.be.a.bignumber.equal(
    //     receiverBalanceBefore.add(new BN(sendToken))
    //   );
    const sendToken = 1;
    let instance = await MyToken.deployed();
    let totalSupply = await instance.totalSupply();

    await expect(
      instance.balanceOf(deployerAccount)
    ).to.eventually.be.a.bignumber.equal(totalSupply);

    await expect(instance.transfer(anotherAccount, sendToken)).to.eventually.be
      .fulfilled;

    await expect(
      instance.balanceOf(deployerAccount)
    ).to.eventually.be.a.bignumber.equal(totalSupply.sub(new BN(sendToken)));

    await expect(
      instance.balanceOf(anotherAccount)
    ).to.eventually.be.a.bignumber.equal(new BN(sendToken));
  });

  it("is not possible to send more tokens than available in total", async () => {
    const balanceOfDeployer = await instance.balanceOf(deployerAccount);
    const sendTokenAmount = new BN(balanceOfDeployer).add(new BN(1)); // Số token gửi nhiều hơn số dư

    try {
      // Thử chuyển số token vượt quá số dư
      await instance.transfer(anotherAccount, sendTokenAmount, {
        from: deployerAccount,
      });
      assert.fail("The transaction should have failed");
    } catch (error) {
      // Kiểm tra xem lỗi có phải là lỗi từ việc vượt quá số dư không
      assert(
        error.message.includes("revert"),
        "Expected revert, got: " + error.message
      );
    }

    // Kiểm tra số dư của deployer không thay đổi
    const balanceAfter = await instance.balanceOf(deployerAccount);
    expect(balanceAfter).to.be.a.bignumber.equal(balanceOfDeployer);
  });
});
// });
