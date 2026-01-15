const bookContainer = document.getElementById("container");
const addBtn = document.getElementById("add-btn");
const dialog = document.getElementById("dialog");
const save = document.querySelector('input[type="submit"');
const formElement = document.querySelector("form");
// const removeBtnEl = document.querySelectorAll(".remove");

const myLibrary = [];

function Book (author, title, pages) {
    this.author = author;
    this.title = title;
    this.pages = pages;
}

function addBookToLibrary (author, title, pages) {
    const obj = new Book(author, title, pages);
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
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove");

    removeBtn.addEventListener("click", (e) => {
        const index = myLibrary.findIndex(e => e.id === book.id);
        if (index !== -1) {
            myLibrary.splice(index, 1);
        }
        displayBook(arr);
    })

    div.append(author, title, pages, removeBtn);
    bookContainer.appendChild(div);
   });
}

function removeBook(arr) {

}

addBtn.addEventListener("click", () => {
    dialog.showModal();
    formElement.reset();
})

save.addEventListener("click", () => {
    let bookAuthor = "";
    let bookTitle = "";
    let bookPages = "";
    bookAuthor = document.getElementById("author").value;
    bookTitle = document.getElementById("title").value;
    bookPages = document.getElementById("pages").value;

    if (bookAuthor !== "" || bookTitle !== "" || bookPages !== "") {
        addBookToLibrary(bookAuthor, bookTitle, bookPages);
        displayBook(myLibrary);
    }

    bookAuthor = "";
    bookTitle = "";
    bookPages = "";
});
