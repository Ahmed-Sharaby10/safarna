// The URL carries the selected route, date and passenger count between pages.
const query = new URLSearchParams(location.search);

const cities = {
  cairo: "Cairo",
  alexandria: "Alexandria",
  hurghada: "Hurghada",
  luxor: "Luxor",
  dahab: "Dahab",
  aswan: "Aswan",
  fayoum: "Fayoum",
  sharm: "Sharm El Sheikh",
  siwa: "Siwa",
};

function city(id) {
  return cities[id];
}

function cityOptions(select) {
  for (const id in cities) {
    select.add(new Option(city(id), id));
  }
}

// Egypt local dates in YYYY-MM-DDTHH:mm format sort in chronological order.
function egyptNow() {
  const egyptTime = new Date().toLocaleString("sv-SE", { timeZone: "Africa/Cairo" });
  const dateAndTime = egyptTime.slice(0, 16);
  return dateAndTime.replace(" ", "T");
}

function dateAfter(days) {
  const date = new Date(egyptNow().slice(0, 10) + "T00:00Z");
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

const routes = [
  { to: "alexandria", fare: 250, hours: 3 },
  { to: "hurghada", fare: 450, hours: 6 },
  { to: "luxor", fare: 550, hours: 10 },
  { to: "dahab", fare: 500, hours: 8 },
  { to: "aswan", fare: 650, hours: 13 },
  { to: "sharm", fare: 480, hours: 7 },
  { to: "fayoum", fare: 180, hours: 2 },
  { to: "siwa", fare: 600, hours: 10 },
];

// Each bus departure has a stable ID for its date, even when the sample calendar moves forward.
function getTrips() {
  const trips = [];

  // Generate departures for today and the next 14 days.
  for (let day = 0; day <= 14; day++) {
    const date = dateAfter(day);
    for (const route of routes) {
      // Each route has an outward bus and a separate return bus.
      for (const isReturnTrip of [false, true]) {
        let from = "cairo";
        let to = route.to;
        let departureTime = "T07:00";
        let meetingPoint = "Ramses Square";

        if (isReturnTrip) {
          from = route.to;
          to = "cairo";
          departureTime = "T09:00";
          meetingPoint = "Central bus station";
        }

        const start = date + departureTime;
        // Add the route's travel hours to find the arrival date and time.
        const end = new Date(start + "Z");
        end.setUTCHours(end.getUTCHours() + route.hours);
        trips.push({
          id: from + "-" + to + date,
          from,
          to,
          start,
          end: end.toISOString().slice(0, 16),
          point: meetingPoint,
          capacity: 32,
          fare: route.fare,
          photo: to,
        });
      }
    }
  }
  return trips.sort(function (firstTrip, secondTrip) {
    return firstTrip.start.localeCompare(secondTrip.start);
  });
}

function placesLeft(trip) {
  let places = trip.capacity;
  for (const booking of readList("bookings")) {
    if (booking.trip.id === trip.id) places -= booking.count;
  }
  return places;
}

function tripTitle(trip) {
  return city(trip.from) + ' <i class="bi bi-arrow-right"></i> ' + city(trip.to);
}

function seatLabel(places) {
  if (places === 0) return "Sold out";
  if (places === 1) return "1 seat left";
  return places + " seats left";
}

// Show the same prices and Egypt departure times on every device.
function price(amount) {
  return "EGP " + amount.toLocaleString("en-GB");
}

function showDate(value) {
  return new Date(value.slice(0, 10) + "T12:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function showTime(value) {
  return new Date(value + "Z").toLocaleTimeString("en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  });
}

// Display names and saved ticket details as plain text inside a summary.
function escapeText(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

function line(label, value) {
  return `<div class="line"><span>${label}</span><b>${value}</b></div>`;
}

function tripSummary(trip) {
  let html = line("Departure", showDate(trip.start) + " · " + showTime(trip.start));
  html += line("Meeting point", city(trip.from) + " · " + escapeText(trip.point));
  html += line("Arrival", showDate(trip.end) + " · " + showTime(trip.end));
  return html + line("Per person", price(trip.fare));
}
