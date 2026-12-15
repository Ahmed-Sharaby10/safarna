// Every page loads this file for the navigation and the signed-in traveler.
const page = document.body.id;
let siteRoot = "../";
let pagesFolder = "";
if (page === "home") {
  siteRoot = "";
  pagesFolder = "pages/";
}

// localStorage keeps demo data between visits. sessionStorage belongs to the current tab.
function readList(name) {
  const savedList = localStorage.getItem("safarna-" + name);
  if (!savedList) {
    return [];
  }
  return JSON.parse(savedList);
}

function addRecord(name, item) {
  const records = readList(name);
  records.push(item);
  const savedList = JSON.stringify(records);
  localStorage.setItem("safarna-" + name, savedList);
}

// A traveler profile always has an email.
const savedUser = JSON.parse(sessionStorage.getItem("safarnaUser"));
let profile = null;
if (savedUser && savedUser.email) {
  profile = savedUser;
}

function signOut() {
  sessionStorage.removeItem("safarnaUser");
  sessionStorage.removeItem("pendingTrip");
  location.href = siteRoot + "index.html";
}

if (profile) {
  const account = document.getElementById("account");
  const link = document.createElement("a");
  link.href = pagesFolder + "my-bookings.html";
  link.textContent = "My bookings";
  const button = document.createElement("button");
  button.className = "outline";
  button.textContent = "Sign out";
  button.onclick = signOut;
  account.replaceChildren(link, button);
}

// A page restored by the browser's Back button may show old seat counts.
window.addEventListener("pageshow", function (event) {
  if (event.persisted) location.reload();
});

for (const link of document.querySelectorAll(".navbar-nav a")) {
  if (link.pathname === location.pathname || (page === "home" && link.href.endsWith("index.html"))) {
    link.setAttribute("aria-current", "page");
  }
}
