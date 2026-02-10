// Fake visitor counter
document.getElementById("visitor").innerText =
  "Visitor #" + Math.floor(Math.random() * 99999);

// Fake error popup
function fakeError() {
  alert("Error 404: Social skills not found.");
}

// EASTER EGG #3 – Konami Code
let keys = [];
const secret = "arrowuparrowuparrowdownarrowdownarrowleftarrowrightarrowleftarrowrightba";

document.addEventListener("keydown", (e) => {
  keys.push(e.key.toLowerCase());
  if (keys.join("").includes(secret)) {
    window.location.href = "secret.html";
  }
});
