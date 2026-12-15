const search = document.getElementById("search");
const from = document.getElementById("from");
const to = document.getElementById("to");
const dateField = document.getElementById("date");
const countField = document.getElementById("count");
const swap = document.getElementById("swap");
const home = page === "home";
const trips = getTrips();

from.add(new Option("All cities", ""));
to.add(new Option("All destinations", ""));
cityOptions(from);
cityOptions(to);
for (let i = 1; i <= 12; i++) {
  const text = i === 1 ? "1 passenger" : i + " passengers";
  countField.add(new Option(text, i));
}

from.value = home ? "cairo" : query.get("from") || "";
to.value = home ? "alexandria" : query.get("to") || "";
dateField.min = dateAfter(0);
dateField.value = home ? dateAfter(1) : query.get("date") || "";
countField.value = query.get("count") || "1";
if (!countField.value) countField.value = "1";

function updateDate() {
  document.getElementById("dateText").textContent = dateField.value
    ? showDate(dateField.value)
    : "Any date";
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

swap.onclick = function () {
  const first = from.value;
  from.value = to.value;
  to.value = first;
  swap.classList.toggle("swapped");
};

search.onsubmit = function (event) {
  if (from.value && from.value === to.value) {
    event.preventDefault();
    search.querySelector(".error").textContent = "Choose two different cities.";
    to.focus();
  }
};

function showHome() {
  const popular = document.getElementById("popular");
  for (const route of routes.slice(0, 4)) {
    popular.innerHTML += `<div class="col-6 col-lg-3">
      <a class="route" href="pages/trips.html?from=cairo&to=${route.to}&date=${dateAfter(1)}">
      <img src="assets/images/${route.to}.webp" alt="">
      <div>
        <h3>${city("cairo")} <i class="bi bi-arrow-right"></i> ${city(route.to)}</h3>
        <span>From <b>${price(route.fare)}</b></span>
      </div>
      </a></div>`;
  }
}

function findTrips() {
  const matches = [];
  const origin = query.get("from");
  const destination = query.get("to");
  const date = query.get("date");
  const now = egyptNow();
  for (const trip of trips) {
    if (trip.start <= now) continue;
    if (origin && trip.from !== origin) continue;
    if (destination && trip.to !== destination) continue;
    if (date && !trip.start.startsWith(date)) continue;
    matches.push(trip);
  }
  return matches;
}

function busRow(trip, count) {
  const left = placesLeft(trip);
  const seats = seatLabel(left);
  const arrival = trip.start.slice(0, 10) === trip.end.slice(0, 10) ? "" : showDate(trip.end);
  return `<article class="listing">
  <div><h3>${tripTitle(trip)}</h3>${trip.point}</div>
  <div><b>${showDate(trip.start)}</b><br>${showTime(trip.start)} <i class="bi bi-arrow-right"></i> ${showTime(trip.end)} ${arrival}</div>
  <div><b>${price(trip.fare)}</b> per person<br>${seats}</div>
  <a class="outline" href="details.html?id=${trip.id}&count=${count}">View details</a>
  </article>`;
}

function showListing() {
  const matches = findTrips();
  const results = document.getElementById("results");
  const more = document.getElementById("more");
  const count = Number(countField.value);
  const reset = document.getElementById("reset");
  reset.href = page + ".html";
  const label = matches.length === 1 ? " result" : " results";
  document.getElementById("resultTitle").textContent = matches.length + label;
  if (!matches.length) {
    results.innerHTML = `<p>No departures found. Try a different city or date.</p>`;
  }
  let shown = 0;
  function showMore() {
    const next = matches.slice(shown, shown + 9);
    for (const trip of next) {
      results.insertAdjacentHTML("beforeend", busRow(trip, count));
    }
    shown += next.length;
    more.hidden = shown >= matches.length;
  }
  showMore();
  more.onclick = showMore;
}

if (home) showHome();
else showListing();
