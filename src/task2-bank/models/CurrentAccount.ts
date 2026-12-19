import { BankAccount } from "./BankAccount.js";
import { InsufficientFundsError, InvalidAmountError } from "../errors/BankErrors.js";

export class CurrentAccount extends BankAccount {
  constructor(
    owner: string,
    initialBalance: number,
    pin: string,
    public readonly overdraftLimit: number
  ) {
    super(owner, initialBalance, pin);
  }

  public override withdraw(amount: number, pin: string): void {
    if (amount <= 0) {
      throw new InvalidAmountError("Withdrawal amount must be greater than 0");
    }
    if (!this.verifyPin(pin)) {
      throw new Error("Invalid PIN");
    }
    const maxAllowed = this.balance + this.overdraftLimit;
    if (amount > maxAllowed) {
      throw new InsufficientFundsError(amount, maxAllowed);
    }
    this.balance -= amount;
    this.log(`Overdraft withdraw -${amount} EGP`);
  }
}