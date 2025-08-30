# 🚀 Crowdsale dApp with KYC

Một ứng dụng minh họa cơ bản về **mua bán token (ERC20)** thông qua **Crowdsale (token sale)**, có tích hợp **KYC (Know Your Customer)** để chỉ cho phép người dùng đã xác thực tham gia.

## 📝 Giới thiệu

DApp này gồm 3 phần chính:

1. **ERC20 Token**  
   - Token có thể mint khi người dùng tham gia crowdsale.  
   - Chuẩn OpenZeppelin ERC20, 18 decimals.  

2. **Crowdsale Contract**  
   - Bán token với tỷ lệ cố định (rate).  
   - Hỗ trợ: `cap` (số BNB tối đa raise), `opening/closing time`, `min contribution`.  
   - Chỉ người dùng đã KYC mới được phép mua.  
   - Số token được **mint** và chuyển trực tiếp cho buyer khi mua.  

3. **KYC Contract**  
   - Admin có thể đánh dấu một địa chỉ là **KYC-completed**.  
   - Crowdsale sẽ chỉ cho phép địa chỉ đã KYC tham gia.  

---

## ⚙️ Công nghệ

- **Smart Contracts**: Solidity (OpenZeppelin ERC20 + crowdsale logic).  
- **Dev framework**: Hardhat.  
- **Frontend**: Next.js + wagmi + RainbowKit (kết nối ví MetaMask).  
- **Chain**: BNB Smart Chain Testnet (Chapel).  

---

