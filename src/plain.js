import { configurePlandalf } from "./index.js";
const options = document.currentScript.dataset;
configurePlandalf({
  host: options.host,
  mode: options.mode,
  loadOnEveryPage: options.loadOnEveryPage === "true",
});
