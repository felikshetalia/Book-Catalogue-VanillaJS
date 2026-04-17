import appTemplate from "./app.html?raw";
import { Book } from "../models/Book.model.js";
import { getSearchResults } from "../api/booksApi.js";
import heartIcon from "../assets/heart.svg";

// default placeholder for an unknown book cover i found online
const defaultCoverURL =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4ykNM0I11LP_txjBPttduEQWuMT3dBN_FfA&s";

export class App {
  constructor() {
    this.books = [];
    this.favourites = [];
    this.bookBtnMap = new Map();
    // maps book card with the relevant book info
  }

  render(container) {
    container.innerHTML = appTemplate;
    this.setupEventListeners();
    this.loadFavourites();
  }

  setupEventListeners() {
    const searchBtn = document.querySelector(".search-btn");
    const searchInput = document.querySelector(".search-input");

    searchBtn?.addEventListener("click", () =>
      this.handleSearch(searchInput.value),
    );
    searchInput?.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.handleSearch(searchInput.value);
    });
  }

  async handleSearch(query) {
    if (!query.trim()) return;

    try {
      const results = await getSearchResults(query);
      this.books = results.map((item) => {
        const coverURL = item.cover_i
          ? `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`
          : defaultCoverURL;
        const title = item.title || "Unknown";
        const author =
          (item.author_name && item.author_name[0]) || "Unknown Author";
        const year = item.first_publish_year || 0;
        return { book: new Book(coverURL, title, author, year), key: item.key };
      });
      this.renderBooks();
    } catch (error) {
      console.error("Error fetching search results:", error);
    }
  }

  renderBooks() {
    const booksGrid = document.getElementById("books-grid");
    if (!booksGrid) return;

    booksGrid.innerHTML = "";
    this.bookBtnMap.clear();
    // if no books were found then render the following message
    if (this.books.length === 0)
      booksGrid.innerHTML = "<h3>No results found.</h3>";

    this.books.forEach((item) => {
      const bookCard = document.createElement("div");
      bookCard.className = "book-card";
      bookCard.innerHTML = `
        <div class="book-cover placeholder" style="background-image: url('${item.book.coverURL}')"></div>
        <h3 class="book-title">${item.book.title}</h3>
        <p class="book-author">${item.book.author}</p>
        <p class="book-year">${item.book.yearPublication}</p>
        <button class="fav-btn"><img src="${heartIcon}" class="heart-icon"></button>
      `;

      const favBtn = bookCard.querySelector(".fav-btn");
      // add the relationship
      this.bookBtnMap.set(favBtn, item);

      if (this.favourites.some((fav) => fav.key === item.key)) {
        favBtn.classList.add("active");
      }

      favBtn.addEventListener("click", (e) => this.handleFavourite(e));

      booksGrid.appendChild(bookCard);
    });
  }

  handleFavourite(event) {
    const btn = event.target;
    const item = this.bookBtnMap.get(btn);

    if (!item) return;

    btn.classList.toggle("active");

    if (btn.classList.contains("active")) {
      this.addBookToFavourites(item);
    } else {
      this.removeBookFromFavourites(item.key);
    }
  }

  addBookToFavourites(item) {
    if (!this.favourites.some((fav) => fav.key === item.key)) {
      this.favourites.push(item);
      this.saveFavourites();
      this.renderFavourites();
    }
  }

  removeBookFromFavourites(key) {
    this.favourites = this.favourites.filter((fav) => fav.key !== key);
    this.saveFavourites();
    this.renderFavourites();
  }

  renderFavourites() {
    const favList = document.querySelector(".fav-list");
    const favCount = document.querySelector(".fav-count");

    if (!favList) return;

    const count = this.favourites.length;
    favCount.textContent = `${count} ${count === 1 ? "book" : "books"} saved`;

    favList.innerHTML = "";

    if (this.favourites.length === 0) {
      favList.innerHTML = `<p class="empty-message">No favourites yet. Start adding your favourite books!</p>`;
      return;
    }

    this.favourites.forEach((favBook) => {
      const book = favBook.book;
      const favItem = document.createElement("div");
      favItem.className = "fav-item";
      favItem.innerHTML = `
        <div class="fav-cover" style="background-image: url('${book.coverURL}')"></div>
        <div class="fav-info">
          <h4>${book.title}</h4>
          <p>${book.author}</p>
        </div>
        <button class="remove-btn">x</button>
      `;

      const removeBtn = favItem.querySelector(".remove-btn");
      removeBtn.addEventListener("click", () => {
        this.removeBookFromFavourites(favBook.key);
        // toggle heart button off from the grid
        for (const [btn, item] of this.bookBtnMap.entries()) {
          if (item.key === favBook.key) {
            btn.classList.remove("active");
          }
        }
      });

      favList.appendChild(favItem);
    });
  }

  // loads the favourites list from local storage
  loadFavourites() {
    try {
      const favBooks = localStorage.getItem("FavouriteBooks");
      if (favBooks) {
        const parsed = JSON.parse(favBooks);
        this.favourites = parsed.map((data) => ({
          book: new Book(
            data.book.coverURL,
            data.book.title,
            data.book.author,
            data.book.yearPublication,
          ),
          key: data.key,
        }));
        this.renderFavourites();
      }
    } catch (error) {
      console.error("Error loading favourites:", error);
    }
  }

  // saves the favourites list
  saveFavourites() {
    const favBooks = this.favourites.map((fav) => ({
      key: fav.key,
      book: {
        coverURL: fav.book.coverURL,
        title: fav.book.title,
        author: fav.book.author,
        yearPublication: fav.book.yearPublication,
      },
    }));
    localStorage.setItem("FavouriteBooks", JSON.stringify(favBooks));
  }
}
