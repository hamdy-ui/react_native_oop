import type { BankAccount } from "./BankAccount.js";

export class Bank {
  private accounts = new Map<string, BankAccount>();

  public openAccount(account: BankAccount): void {
    this.accounts.set(account.accountNumber, account);
  }

  public transfer(fromNo: string, toNo: string, amount: number, pin: string): void {
    const from = this.accounts.get(fromNo);
    const to = this.accounts.get(toNo);
    if (!from || !to) {
      throw new Error("Account not found");
    }
    from.withdraw(amount, pin);
    try {
      to.deposit(amount);
    } catch (err) {
      from.deposit(amount); // rollback on failed deposit
      throw err;
    }
  }

  public getTotalDeposits(): number {
    let total = 0;
    for (const acc of this.accounts.values()) {
      total += acc.getBalance();
    }
    return total;
  }
}