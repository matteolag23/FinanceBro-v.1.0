const { JSDOM } = require("jsdom");
const { window } = new JSDOM("");
const { document } = window;
const input = document.createElement("input");
input.type = "date";
try {
  input.value = "2026-07-21T05:45:51.000Z";
} catch(e) {
  console.log("input.date.value:", e.message);
}
