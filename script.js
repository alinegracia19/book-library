const bookContainer = document.getElementById("container");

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

function displayBook (arr) {
   arr.forEach(book => {
    const div = document.createElement("div");
    const author = document.createElement("p");
    const title = document.createElement("p");
    const pages = document.createElement("p");
    author.textContent = `Author : ${book.author}`;
    title.textContent = `Title : ${book.title}`;
    pages.textContent = `Pages : ${book.pages}`;
    div.append(author, title, pages);
    bookContainer.appendChild(div);
   });
}

addBookToLibrary ();
displayBook(myLibrary);
console.log(myLibrary);