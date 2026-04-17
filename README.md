# Book Catalogue (VanillaJS-Vite)

A single page app for a book catalogue in vanilla vite (pure HTML+CSS+JS)
Recruitment task from Innowise
Task link: https://drive.google.com/file/d/1swszcMU9rF_-zRJaA2VchPuU_d7yrAbs/view

# How to run the application?

## Prequisities (if you find this project on Github):

1. Install Node.js: https://nodejs.org/
2. Install Git: https://git-scm.com/install/

If you have them installed already, move on to the next steps

1. Copy the web URL of the repository
2. Open your IDE
3. Open the terminal and run

```bash
git clone <web_url>
cd BookCatalogue
```

4. Install the dependencies

```bash
npm install
```

5. Build the application

```bash
npm run build
```

6. Run development server

```bash
npm run dev
```

7. Go to the link given in your terminal: `http://localhost:5173`

# Folder structure of the application

```
BookCatalogue/
├── src/                          # Main source code
│   ├── main.js                   # Application entry point
│   ├── environment.js            # Environment configuration
│   ├── style.css                 # Global styles
│   ├── index.html                # Main HTML file
│   ├── api/
│   │   └── booksApi.js           # Open Library API integration
│   ├── app/
│   │   ├── app.js                # Main App class (logic)
│   │   └── app.html              # App template
│   ├── models/
│   │   └── Book.model.js         # Book data model
│   └── assets/                   # Images and icons etc.
│       ├── book.svg
│       ├── heart.svg
│       └── ...
├── public/                       # Static files
├── package.json                  # Project dependencies & scripts
├── vite.config.js                # Vite configuration
└── README.md                     # This file
```
