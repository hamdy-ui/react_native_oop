import { BankAccount } from "./BankAccount.js";

export class SavingsAccount extends BankAccount {
  private withdrawalsThisMonth = 0;

  constructor(
    owner: string,
    initialBalance: number,
    pin: string,
    public readonly interestRate: number
  ) {
    super(owner, initialBalance, pin);
  }

  public addMonthlyInterest(): number {
    const interest = (this.balance * this.interestRate) / 12;
    this.balance += interest;
    this.log(`Monthly interest +${interest.toFixed(2)} EGP`);
    return interest;
  }

  public override withdraw(amount: number, pin: string): void {
    if (this.withdrawalsThisMonth >= 3) {
      throw new Error("Monthly withdrawal limit (3) reached");
    }
    super.withdraw(amount, pin);
    this.withdrawalsThisMonth++;
  }
}