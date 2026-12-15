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

// Ten sample departures. Each one leaves tomorrow, using Egypt's date.
const routes = [
  { from: "cairo", to: "alexandria", time: "07:00", fare: 250, hours: 3 },
  { from: "cairo", to: "hurghada", time: "07:00", fare: 450, hours: 6 },
  { from: "cairo", to: "luxor", time: "07:00", fare: 550, hours: 10 },
  { from: "cairo", to: "dahab", time: "07:00", fare: 500, hours: 8 },
  { from: "cairo", to: "aswan", time: "07:00", fare: 650, hours: 13 },
  { from: "cairo", to: "sharm", time: "07:00", fare: 480, hours: 7 },
  { from: "cairo", to: "fayoum", time: "07:00", fare: 180, hours: 2 },
  { from: "cairo", to: "siwa", time: "07:00", fare: 600, hours: 10 },
  { from: "alexandria", to: "cairo", time: "09:00", fare: 250, hours: 3 },
  { from: "hurghada", to: "cairo", time: "09:00", fare: 450, hours: 6 },
];

function getTrips() {
  const trips = [];
  const date = dateAfter(1);

  for (const route of routes) {
    const start = date + "T" + route.time;
    // Add the travel hours to the departure time to calculate arrival.
    const end = new Date(start + "Z");
    end.setUTCHours(end.getUTCHours() + route.hours);

    let meetingPoint = "Central bus station";
    if (route.from === "cairo") {
      meetingPoint = "Ramses Square";
    }

    trips.push({
      id: route.from + "-" + route.to + date,
      from: route.from,
      to: route.to,
      start,
      end: end.toISOString().slice(0, 16),
      point: meetingPoint,
      capacity: 32,
      fare: route.fare,
      photo: route.to,
    });
  }
  return trips;
}

function placesLeft(trip) {
  let places = trip.capacity;
  for (const booking of readList("bookings")) {
    if (booking.trip.id === trip.id) {
      places = places - booking.count;
    }
  }
  return places;
}

function tripTitle(trip) {
  return city(trip.from) + ' <i class="bi bi-arrow-right"></i> ' + city(trip.to);
}

function seatLabel(places) {
  if (places === 0) {
    return "Sold out";
  }
  if (places === 1) {
    return "1 seat left";
  }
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
