import { Bank } from "./models/Bank.js";
import { SavingsAccount } from "./models/SavingsAccount.js";
import { CurrentAccount } from "./models/CurrentAccount.js";
import { InsufficientFundsError, InvalidAmountError } from "./errors/BankErrors.js";

const bank = new Bank();

const sara = new SavingsAccount("Sara", 10000, "1234", 0.102);
const omar = new CurrentAccount("Omar", 2000, "5678", 5000);

bank.openAccount(sara);
bank.openAccount(omar);

console.log(`Opened ${sara.accountNumber} for ${sara.owner} (Savings, 10,000 EGP)`);
console.log(`Opened ${omar.accountNumber} for ${omar.owner} (Current, 2,000 EGP, overdraft 5,000)`);

try {
  bank.transfer(sara.accountNumber, omar.accountNumber, 1500, "1234");
  console.log(`Transfer 1,500 EGP ${sara.accountNumber} -> ${omar.accountNumber}: done`);

  omar.withdraw(6000, "5678");
  console.log(`Omar withdrew 6,000 EGP balance ${omar.getBalance()} EGP`);

  omar.withdraw(4000, "5678");
} catch (err) {
  if (err instanceof InvalidAmountError) {
    console.log(`Invalid Amount: ${err.message}`);
  } else if (err instanceof InsufficientFundsError) {
    console.log(err.message);
  } else if (err instanceof Error) {
    console.log(`Error: ${err.message}`);
  }
}

const interest = sara.addMonthlyInterest();
console.log(`Sara monthly interest added: ${interest.toFixed(2)} EGP`);
console.log(`Total deposits: ${bank.getTotalDeposits().toFixed(2)} EGP`);