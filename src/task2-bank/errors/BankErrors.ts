export class InvalidAmountError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidAmountError";
  }
}

export class InsufficientFundsError extends Error {
  constructor(
    public readonly needed: number,
    public readonly available: number
  ) {
    super(`Insufficient Funds: needed ${needed}, available ${available}`);
    this.name = "InsufficientFundsError";
  }
}