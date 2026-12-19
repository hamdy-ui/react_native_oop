import type { Book } from "./Book.js";

export class Member {
  public static readonly MAX_BOOKS = 3;
  private borrowed: Book[] = [];

  constructor(
    public readonly memberId: number,
    public name: string
  ) {}

  public get borrowedCount(): number {
    return this.borrowed.length;
  }

  public addBook(book: Book): void {
    if (this.borrowed.length >= Member.MAX_BOOKS) {
      throw new Error(`${this.name} cannot borrow more than ${Member.MAX_BOOKS} books`);
    }
    this.borrowed.push(book);
  }

  public removeBook(bookId: number): Book | undefined {
    const idx = this.borrowed.findIndex((b) => b.id === bookId);
    if (idx === -1) return undefined;
    const [removed] = this.borrowed.splice(idx, 1);
    return removed;
  }
}