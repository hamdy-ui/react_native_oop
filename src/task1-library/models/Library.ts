import { Member } from "./Member.js";
import type { Book } from "./Book.js";

export class Library {
  private books: Book[] = [];
  private members: Member[] = [];

  public addBook(book: Book): void {
    this.books.push(book);
  }

  public addMember(member: Member): void {
    this.members.push(member);
  }

  public borrowBook(memberId: number, bookId: number): void {
    const member = this.members.find((m) => m.memberId === memberId);
    if (!member) throw new Error(`Member #${memberId} not found`);

    const book = this.books.find((b) => b.id === bookId);
    if (!book) throw new Error(`Book #${bookId} not found`);

    if (member.borrowedCount >= Member.MAX_BOOKS) {
      throw new Error(`${member.name} cannot borrow more than ${Member.MAX_BOOKS} books`);
    }

    book.markBorrowed();
    member.addBook(book);
    console.log(`${member.name} borrowed "${book.title}"`);
  }

  public returnBook(memberId: number, bookId: number): void {
    const member = this.members.find((m) => m.memberId === memberId);
    if (!member) throw new Error(`Member #${memberId} not found`);

    const book = member.removeBook(bookId);
    if (!book) throw new Error(`${member.name} did not borrow book #${bookId}`);

    book.markReturned();
    console.log(`${member.name} returned "${book.title}"`);
  }

  public listAvailable(): Book[] {
    return this.books.filter((b) => b.isAvailable);
  }
}