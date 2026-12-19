import { Book } from "./models/Book.js";
import { Member } from "./models/Member.js";
import { Library } from "./models/Library.js";

const library = new Library();

const b1 = new Book("Clean Code", "Robert Martin", 2008);
const b2 = new Book("Refactoring", "Martin Fowler", 2018);
const b3 = new Book("Domain-Driven Design", "Eric Evans", 2003);
const b4 = new Book("You Don't Know JS", "Kyle Simpson", 2015);

[b1, b2, b3, b4].forEach((b) => library.addBook(b));
console.log(b1.describe());

const ahmed = new Member(1, "Ahmed");
const sara = new Member(2, "Sara");
library.addMember(ahmed);
library.addMember(sara);

try {
  library.borrowBook(ahmed.memberId, b1.id);
  library.borrowBook(ahmed.memberId, b2.id);
  library.borrowBook(ahmed.memberId, b3.id);
  library.borrowBook(ahmed.memberId, b4.id);
} catch (err) {
  if (err instanceof Error) console.log(`Error: ${err.message}`);
}

library.returnBook(ahmed.memberId, b2.id);
console.log(`Available books: ${library.listAvailable().length}`);
console.log(`Total books created: ${Book.getTotalBooks()}`);