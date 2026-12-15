const cities = {
  cairo: ["Cairo", "القاهرة"],
  alexandria: ["Alexandria", "الإسكندرية"],
  hurghada: ["Hurghada", "الغردقة"],
  luxor: ["Luxor", "الأقصر"],
  dahab: ["Dahab", "دهب"],
  aswan: ["Aswan", "أسوان"],
  fayoum: ["Fayoum", "الفيوم"],
  sharm: ["Sharm El Sheikh", "شرم الشيخ"],
  siwa: ["Siwa", "سيوة"],
};

function localText(pair) {
  return translate(pair[0], pair[1]);
}

function city(id) {
  return localText(cities[id]);
}

function cityOptions(select) {
  for (const id in cities) {
    select.add(new Option(city(id), id));
  }
}

// Egypt local dates in YYYY-MM-DDTHH:mm format sort in chronological order.
function egyptNow() {
  return new Date().toLocaleString("sv-SE", { timeZone: "Africa/Cairo" }).slice(0, 16).replace(" ", "T");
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

const tourPlans = [
  {
    to: "fayoum",
    fare: 950,
    days: 1,
    title: ["Fayoum day trip", "يوم في الفيوم"],
    itinerary: [
      "Explore Tunis Village, then visit the lakes and dunes of Wadi El Rayan.",
      "زيارة قرية تونس ثم بحيرات وكثبان وادي الريان.",
    ],
    includes: ["Round-trip bus, guide and lunch", "الذهاب والعودة ومرشد وغداء"],
  },
  {
    to: "dahab",
    fare: 3200,
    days: 3,
    title: ["A weekend in Dahab", "عطلة في دهب"],
    itinerary: [
      "Walk the promenade on arrival, snorkel at the Blue Hole on day two and visit the lagoon before returning.",
      "جولة في الممشى ثم الغطس السطحي في البلو هول في اليوم الثاني وزيارة اللاجونا قبل العودة.",
    ],
    includes: [
      "Bus, two nights, breakfast and snorkeling gear",
      "أتوبيس وليلتان وإفطار ومعدات الغطس السطحي",
    ],
  },
  {
    to: "aswan",
    fare: 4200,
    days: 4,
    title: ["Aswan by felucca", "أسوان بالفلوكة"],
    itinerary: [
      "Visit Philae Temple, sail around Elephantine Island and explore a Nubian village.",
      "زيارة معبد فيلة وجولة حول جزيرة إلفنتين وزيارة قرية نوبية.",
    ],
    includes: [
      "Bus, three nights, breakfast, guide and felucca ride",
      "أتوبيس وثلاث ليالٍ وإفطار ومرشد وجولة فلوكة",
    ],
  },
];

// Each service has a stable ID for its date, even when the sample calendar moves forward.
function sampleTrips() {
  const trips = [];
  for (let day = 0; day <= 14; day++) {
    const date = dateAfter(day);
    for (const route of routes) {
      for (const reverse of [false, true]) {
        const from = reverse ? route.to : "cairo";
        const to = reverse ? "cairo" : route.to;
        const start = date + (reverse ? "T09:00" : "T07:00");
        const end = new Date(start + "Z");
        end.setUTCHours(end.getUTCHours() + route.hours);
        trips.push({
          id: from + "-" + to + date,
          type: "bus",
          from,
          to,
          start,
          end: end.toISOString().slice(0, 16),
          point: reverse ? ["Central bus station", "الموقف الرئيسي"] : ["Ramses Square", "ميدان رمسيس"],
          capacity: 32,
          fare: route.fare,
          photo: to,
        });
      }
    }
    for (const tour of tourPlans) {
      trips.push({
        ...tour,
        id: "tour-" + tour.to + date,
        type: "tour",
        from: "cairo",
        photo: tour.to,
        start: date + "T06:30",
        point: ["Tahrir Square", "ميدان التحرير"],
        capacity: 16,
      });
    }
  }
  return trips;
}

function getTrips() {
  const trips = sampleTrips().concat(readList("departures"));
  return trips.sort(function (a, b) {
    return a.start.localeCompare(b.start);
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
  if (trip.type === "tour") return escapeText(localText(trip.title));
  return city(trip.from) + ' <i class="bi bi-arrow-right"></i> ' + city(trip.to);
}

function duration(trip) {
  if (trip.days === 1) return translate("1 day", "يوم واحد");
  if (trip.days === 2) return translate("2 days", "يومان");
  return trip.days.toLocaleString(locale) + translate(" days", trip.days <= 10 ? " أيام" : " يومًا");
}

function seatLabel(places) {
  if (places === 0) return translate("Sold out", "مكتمل العدد");
  if (places === 1) return translate("1 seat left", "مقعد واحد متاح");
  if (places === 2) return translate("2 seats left", "مقعدان متاحان");
  return (
    places.toLocaleString(locale) +
    translate(" seats left", places <= 10 ? " مقاعد متاحة" : " مقعدًا متاحًا")
  );
}
