const bookContainer = document.getElementById("container");
const addBtn = document.getElementById("add-btn");
const dialog = document.getElementById("dialog");
const save = document.querySelector('input[type="submit"');
const formElement = document.querySelector("form");

const myLibrary = [];

function Book (author, title, pages, read) {
    this.author = author;
    this.title = title;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleRead = function () {
    this.read = !this.read;
}

function addBookToLibrary (author, title, pages, read) {
    const obj = new Book(author, title, pages, read);
    obj.id = crypto.randomUUID();
    myLibrary.push(obj);
}

function displayBook (arr) {
    bookContainer.innerHTML = "";
   arr.forEach(book => {
    const div = document.createElement("div");
    div.classList.add("book");
    div.setAttribute("id", book.id);
    const author = document.createElement("p");
    const title = document.createElement("p");
    const pages = document.createElement("p");
    author.textContent = `Author : ${book.author}`;
    title.textContent = `Title : ${book.title}`;
    pages.textContent = `Pages : ${book.pages}`;
    const removeBtn = document.createElement("button");
    const readBtn = document.createElement("button");
    readBtn.classList.add("status");
    readBtn.textContent = book.read ? "Read ✅" : "Unread ❌";
    
        readBtn.addEventListener("click", () => {
            book.toggleRead();
            displayBook(myLibrary);
        })

    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove");

    removeBtn.addEventListener("click", (e) => {
        const index = myLibrary.findIndex(e => e.id === book.id);
        if (index !== -1) {
            myLibrary.splice(index, 1);
        }
        displayBook(arr);
    })

    div.append(author, title, pages, removeBtn, readBtn);
    bookContainer.appendChild(div);
   });
}


addBtn.addEventListener("click", () => {
    dialog.showModal();
    formElement.reset();
})

save.addEventListener("click", () => {
    let bookAuthor = "";
    let bookTitle = "";
    let bookPages = "";
    let readBook = false;
    bookAuthor = document.getElementById("author").value;
    bookTitle = document.getElementById("title").value;
    bookPages = document.getElementById("pages").value;
    readBook = document.getElementById("read").checked;

    if (bookAuthor !== "" || bookTitle !== "" || bookPages !== "") {
        addBookToLibrary(bookAuthor, bookTitle, bookPages, readBook);
        displayBook(myLibrary);
    }

    bookAuthor = "";
    bookTitle = "";
    bookPages = "";
    readBook = false;
});
