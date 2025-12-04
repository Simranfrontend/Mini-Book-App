let books = [];
let ascending = true;

const form = document.getElementById("bookForm");
const bookContainer = document.getElementById("bookContainer");
const sortBtn = document.getElementById("sortBtn");
const filterSelect = document.getElementById("filterCategory");

const imageUrl = "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg";

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const category = document.getElementById("category").value;

  const book = { title, author, category, imageUrl };

  books.push(book);
  form.reset();
  renderBooks(books);
});

sortBtn.addEventListener("click", () => {
  ascending = !ascending;
  books.sort((a, b) => ascending ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title));

  sortBtn.textContent = ascending ? "Sort by Title A → Z" : "Sort by Title Z → A";
  renderBooks(books);
});

filterSelect.addEventListener("change", () => {
  const selected = filterSelect.value;

  if (selected === "All") {
    renderBooks(books);
  } else {
    renderBooks(books.filter(book => book.category === selected));
  }
});

function renderBooks(bookList) {
  bookContainer.innerHTML = "";

  bookList.forEach((book, index) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${book.imageUrl}" />
      <h3>${book.title}</h3>
      <p>Author: ${book.author}</p>
      <p>Category: ${book.category}</p>
      <button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
    `;

    bookContainer.appendChild(card);
  });
}

function deleteBook(index) {
  books.splice(index, 1);
  renderBooks(books);
}
