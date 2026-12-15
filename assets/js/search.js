const search = document.getElementById("search");
const from = document.getElementById("from");
const to = document.getElementById("to");
const dateField = document.getElementById("date");
const countField = document.getElementById("count");
const busMode = document.getElementById("busMode");
const tourMode = document.getElementById("tourMode");
const swap = document.getElementById("swap");
const home = page === "home";
const trips = getTrips();

from.add(new Option(translate("All cities", "كل المدن"), ""));
to.add(new Option(translate("All destinations", "كل الوجهات"), ""));
cityOptions(from);
cityOptions(to);
for (let i = 1; i <= 12; i++) {
  let text = i.toLocaleString(locale) + translate(" passengers", i <= 10 ? " مسافرين" : " مسافرًا");
  if (i === 1) text = translate("1 passenger", "مسافر واحد");
  if (i === 2) text = translate("2 passengers", "مسافران");
  countField.add(new Option(text, i));
}

from.value = home ? "cairo" : query.get("from") || "";
to.value = home ? "alexandria" : query.get("to") || "";
dateField.min = dateAfter(0);
dateField.value = home ? dateAfter(1) : query.get("date") || "";
countField.value = query.get("count") || "1";
if (!countField.value) countField.value = "1";
restoreForm(search);

function setMode(tours) {
  search.action = pagesFolder + (tours ? "tours.html" : "trips.html");
  busMode.setAttribute("aria-pressed", !tours);
  tourMode.setAttribute("aria-pressed", tours);
  document.getElementById("origin").hidden = tours;
  swap.hidden = tours;
  from.disabled = tours;
  document.getElementById("toLabel").textContent = tours
    ? translate("Destination", "الوجهة")
    : translate("To", "إلى");
  document.querySelector("#find span").textContent = tours
    ? translate("Explore tours", "استكشف الجولات")
    : translate("Search trips", "ابحث عن رحلة");
  search.querySelector(".error").textContent = "";
}

function updateDate() {
  document.getElementById("dateText").textContent = dateField.value
    ? showDate(dateField.value)
    : translate("Any date", "أي تاريخ");
}
dateField.onchange = updateDate;
// Let keyboard users open the same calendar as pointer users.
dateField.onkeydown = function (event) {
  if (event.key === "Enter" && dateField.showPicker) {
    event.preventDefault();
    dateField.showPicker();
  }
};
updateDate();

const savedTour = home && savedForm?.mode === "tours";
setMode(page === "tours" || savedTour);
busMode.onclick = function () {
  if (!home) {
    if (page !== "trips") location.href = "trips.html";
    return;
  }
  if (!from.disabled) return;
  setMode(false);
  if (!to.value) to.value = "alexandria";
};
tourMode.onclick = function () {
  if (!home) {
    if (page !== "tours") location.href = "tours.html";
    return;
  }
  if (!from.disabled) to.value = "";
  setMode(true);
};
swap.onclick = function () {
  const first = from.value;
  from.value = to.value;
  to.value = first;
  swap.classList.toggle("swapped");
};

search.onsubmit = function (event) {
  if (!from.disabled && from.value && from.value === to.value) {
    event.preventDefault();
    search.querySelector(".error").textContent = translate(
      "Choose two different cities.",
      "اختار مدينتين مختلفتين.",
    );
    to.focus();
  }
};

function tourCard(trip, count) {
  const seats = placesLeft(trip);
  return `<article class="col-md-6 col-lg-4">
   <a class="tour" href="${pagesFolder}details.html?id=${trip.id}&count=${count}">
    <img src="${siteRoot}assets/images/${trip.photo}.webp" alt="" loading="lazy">
    <h3>${tripTitle(trip)}</h3>
    <p>${city(trip.from)} · ${showDate(trip.start)} · ${duration(trip)}</p>
    <strong>${price(trip.fare)}</strong> ${translate("per person", "للفرد")}
    ${seats < count ? " · " + seatLabel(seats) : ""}
   </a></article>`;
}

function showHome() {
  const popular = document.getElementById("popular");
  for (const route of routes.slice(0, 4)) {
    popular.innerHTML += `<div class="col-6 col-lg-3">
      <a class="route" href="pages/trips.html?from=cairo&to=${route.to}&date=${dateAfter(1)}">
      <img src="assets/images/${route.to}.webp" alt="">
      <div>
        <h3>${city("cairo")} <i class="bi bi-arrow-right"></i> ${city(route.to)}</h3>
        <span>${translate("From", "من")} <b>${price(route.fare)}</b></span>
      </div>
      </a></div>`;
  }
  for (const trip of trips) {
    if (trip.type === "tour" && trip.start.startsWith(dateAfter(1)) && trip.id.startsWith("tour-")) {
      document.getElementById("featured").innerHTML += tourCard(trip, 1);
    }
  }
}

function findTrips() {
  const matches = [];
  const now = egyptNow();
  for (const trip of trips) {
    if (trip.start <= now) continue;
    if (page === "tours" && trip.type !== "tour") continue;
    if (page === "trips" && trip.type !== "bus") continue;
    if (page === "trips" && query.get("from") && trip.from !== query.get("from")) continue;
    if (query.get("to") && trip.to !== query.get("to")) continue;
    if (query.get("date") && !trip.start.startsWith(query.get("date"))) continue;
    matches.push(trip);
  }
  return matches;
}

function busRow(trip, count) {
  const left = placesLeft(trip);
  const seats = seatLabel(left);
  const arrival = trip.start.slice(0, 10) === trip.end.slice(0, 10) ? "" : showDate(trip.end);
  return `<article class="listing">
  <div><h3>${tripTitle(trip)}</h3>${escapeText(localText(trip.point))}</div>
  <div><b>${showDate(trip.start)}</b><br>${showTime(trip.start)} <i class="bi bi-arrow-right"></i> ${showTime(trip.end)} ${arrival}</div>
  <div><b>${price(trip.fare)}</b> ${translate("per person", "للفرد")}<br>${seats}</div>
  <a class="outline" href="details.html?id=${trip.id}&count=${count}">${translate("View details", "التفاصيل")}</a>
  </article>`;
}

function showListing() {
  const matches = findTrips();
  const results = document.getElementById("results");
  const more = document.getElementById("more");
  const count = Number(query.get("count")) || 1;
  const reset = document.getElementById("reset");
  reset.href = page + ".html";
  document.getElementById("resultTitle").textContent = translate(
    matches.length + (matches.length === 1 ? " result" : " results"),
    "النتائج (" + matches.length.toLocaleString(locale) + ")",
  );
  if (page === "tours") results.className = "row g-4";
  if (!matches.length) {
    results.innerHTML = `<p>${translate("No departures found. Try a different city or date.", "مفيش رحلات مطابقة. جرّب مدينة أو تاريخ تاني.")}</p>`;
  }
  let shown = 0;
  function showMore() {
    const next = matches.slice(shown, shown + 9);
    for (const trip of next) {
      const html = page === "tours" ? tourCard(trip, count) : busRow(trip, count);
      results.insertAdjacentHTML("beforeend", html);
    }
    shown += next.length;
    more.hidden = shown >= matches.length;
  }
  showMore();
  more.onclick = showMore;
}

if (home) showHome();
else showListing();
