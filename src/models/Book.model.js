// UI model of Book

export class Book {
  /**
   * @param {string | null} coverURL
   * @param {string} title
   * @param {string} author
   * @param {number} yearPublication
   */
  constructor(coverURL = null, title, author, yearPublication) {
    this.coverURL = coverURL;
    this.title = title;
    this.author = author;
    this.yearPublication = yearPublication;
  }
}
