// Static labels use data-ar in HTML. JavaScript uses translate() for changing values.
const arabic = localStorage.getItem("safarnaLanguage") === "ar";
const locale = arabic ? "ar-EG" : "en-GB";
const page = document.body.id;
// Only the homepage sits outside the pages folder.
const siteRoot = page === "home" ? "" : "../";
const pagesFolder = page === "home" ? "pages/" : "";
const query = new URLSearchParams(location.search);

function translate(english, arabicText) {
  if (arabic) return arabicText;
  return english;
}

function price(amount) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "EGP",
    currencyDisplay: "code",
    minimumFractionDigits: 0,
  }).format(amount);
}

function showDate(value) {
  return new Date(value.slice(0, 10) + "T12:00").toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function showTime(value) {
  return new Date(value + "Z").toLocaleTimeString(locale, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  });
}

if (arabic) {
  document.documentElement.lang = "ar";
  document.documentElement.dir = "rtl";
  document.getElementById("bootstrap").href = siteRoot + "assets/vendor/bootstrap.rtl.min.css";
  for (const label of document.querySelectorAll("[data-ar]")) {
    label.textContent = label.dataset.ar;
  }
  document.querySelector("#language span").lang = "en";
}

// Native validation follows the browser language. Use the site's language for common errors.
document.addEventListener(
  "invalid",
  function (event) {
    const field = event.target;
    const validity = field.validity;
    if (validity.valueMissing || validity.patternMismatch) {
      field.setCustomValidity(translate("Please complete this field.", "من فضلك أكمل هذا الحقل."));
    } else if (validity.typeMismatch && field.type === "email") {
      field.setCustomValidity(translate("Enter a valid email.", "اكتب بريدًا إلكترونيًا صحيحًا."));
    } else if (validity.rangeUnderflow || validity.rangeOverflow || validity.stepMismatch) {
      field.setCustomValidity(
        translate("Check the allowed range for this value.", "تحقق من نطاق القيم المسموح بها."),
      );
    }
  },
  true,
);
document.addEventListener(
  "input",
  function (event) {
    if (event.target.setCustomValidity) event.target.setCustomValidity("");
  },
  true,
);

// Keep the current form while reloading this page in the other language.
document.getElementById("language").onclick = function () {
  const fields = {};
  if (page === "home" && document.getElementById("from").disabled) fields.mode = "tours";
  if (page === "admin") fields.expanded = document.getElementById("add").open;
  for (const field of document.querySelectorAll("[name]:is(input,select,textarea)")) {
    fields[field.name] = field.value;
  }
  sessionStorage.setItem("safarnaForm", JSON.stringify(fields));
  localStorage.setItem("safarnaLanguage", arabic ? "en" : "ar");
  location.reload();
};

const savedForm = JSON.parse(sessionStorage.getItem("safarnaForm") || "null");
sessionStorage.removeItem("safarnaForm");
function restoreForm(form) {
  if (!savedForm) return;
  for (const field of form.elements) {
    if (field.name && savedForm[field.name] !== undefined) {
      field.value = savedForm[field.name];
    }
  }
}

for (const link of document.querySelectorAll(".navbar-nav a")) {
  if (link.pathname === location.pathname || (page === "home" && link.href.endsWith("index.html"))) {
    link.setAttribute("aria-current", "page");
  }
}

// Insert form text safely when building a card from a saved departure.
function escapeText(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}
