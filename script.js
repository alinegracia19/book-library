const myLibrary = [];

function Book (author, title, pages) {
    this.author = author;
    this.title = title;
    this.pages = pages;
}

function addBookToLibrary () {
    const obj = new Book("hsdhsh", "hbshfs", 746);
    obj.id = crypto.randomUUID();
    myLibrary.push(obj);
}