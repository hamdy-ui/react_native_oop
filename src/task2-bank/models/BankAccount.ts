import { InsufficientFundsError, InvalidAmountError } from "../errors/BankErrors.js";

export class BankAccount {
  private static nextNumber = 1001;
  public readonly accountNumber: string;
  protected balance: number;
  #pin: string;
  private transactions: string[] = [];

  constructor(
    public owner: string,
    initialBalance: number,
    pin: string
  ) {
    if (initialBalance < 0) {
      throw new InvalidAmountError("Initial balance cannot be negative");
    }
    this.accountNumber = `EG-${BankAccount.nextNumber++}`;
    this.balance = initialBalance;
    this.#pin = pin;
    this.log(`Opened with ${initialBalance} EGP`);
  }

  public get history(): readonly string[] {
    return this.transactions;
  }

  public verifyPin(pin: string): boolean {
    return this.#pin === pin;
  }

  protected log(message: string): void {
    this.transactions.push(message);
  }

  public deposit(amount: number): void {
    if (amount <= 0) {
      throw new InvalidAmountError("Deposit amount must be greater than 0");
    }
    this.balance += amount;
    this.log(`Deposit +${amount} EGP`);
  }

  public withdraw(amount: number, pin: string): void {
    if (amount <= 0) {
      throw new InvalidAmountError("Withdrawal amount must be greater than 0");
    }
    if (!this.verifyPin(pin)) {
      throw new Error("Invalid PIN");
    }
    if (amount > this.balance) {
      throw new InsufficientFundsError(amount, this.balance);
    }
    this.balance -= amount;
    this.log(`Withdraw -${amount} EGP`);
  }

  public getBalance(): number {
    return this.balance;
  }
}