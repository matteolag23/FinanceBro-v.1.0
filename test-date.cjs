const { JSDOM } = require("jsdom");
const { window } = new JSDOM("");
const { document } = window;
const input = document.createElement("input");
input.type = "date";
try {
  input.value = "2025-1-15";
} catch(e) {
  console.log("input.date.value:", e.message);
}
