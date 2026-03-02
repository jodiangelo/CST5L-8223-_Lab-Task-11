class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
        this.isAvailable = true; // default value
    }

    borrowBook() {
        if (this.isAvailable) {
            this.isAvailable = false;
            console.log(`You borrowed "${this.title}".`);
        } else {
            console.log(`Sorry, "${this.title}" is not available.`);
        }
    }

    returnBook() {
        this.isAvailable = true;
        console.log(`You returned "${this.title}".`);
    }

    displayBookInfo() {
        console.log("----- Book Information -----");
        console.log(`Title: ${this.title}`);
        console.log(`Author: ${this.author}`);
        console.log(`Year: ${this.year}`);
        console.log(`Available: ${this.isAvailable ? "Yes" : "No"}`);
        console.log("----------------------------");
    }
}


const book1 = new Book("Atomic Habits", "James Clear", 2018);

book1.displayBookInfo();
book1.borrowBook();
book1.displayBookInfo();
book1.returnBook();
book1.displayBookInfo();