import "./style.css";
import "./assets/book.svg";
import { App } from "./app/app.js";

const app = new App();
app.render(document.querySelector("#app"));
