// localStorage keeps demo data between visits. sessionStorage belongs to the current tab.
function readList(name) {
  return JSON.parse(localStorage.getItem("safarna-" + name) || "[]");
}

function addRecord(name, item) {
  const records = readList(name);
  records.push(item);
  localStorage.setItem("safarna-" + name, JSON.stringify(records));
}

const profile = JSON.parse(sessionStorage.getItem("safarnaUser") || "null");

function signOut() {
  sessionStorage.removeItem("safarnaUser");
  sessionStorage.removeItem("pendingTrip");
  location.href = siteRoot + "index.html";
}

if (profile) {
  const account = document.getElementById("account");
  const link = document.createElement("a");
  link.href = pagesFolder + "my-bookings.html";
  link.textContent = translate("My bookings", "حجوزاتي");
  if (profile.admin) {
    link.href = pagesFolder + "admin.html";
    link.textContent = translate("Dashboard", "لوحة التحكم");
  }
  const button = document.createElement("button");
  button.className = "outline";
  button.textContent = translate("Sign out", "خروج");
  button.onclick = signOut;
  account.replaceChildren(link, button);
}

// A page restored by the browser's Back button may show old seat counts.
window.addEventListener("pageshow", function (event) {
  if (event.persisted) location.reload();
});
