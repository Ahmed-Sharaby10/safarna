const form = document.getElementById("newTrip");
const fields = form.elements;
const busFields = document.getElementById("busFields");
const tourFields = document.getElementById("tourFields");

function changeType() {
  const tour = fields.type.value === "tour";
  busFields.hidden = tour;
  busFields.disabled = tour;
  tourFields.hidden = !tour;
  tourFields.disabled = !tour;
}

function saveDeparture(event) {
  event.preventDefault();
  const error = form.querySelector(".error");
  const trip = {
    id: "added-" + Date.now(),
    type: fields.type.value,
    from: fields.from.value,
    to: fields.to.value,
    start: fields.start.value,
    point: [fields.point.value, fields.pointAr.value],
    capacity: Number(fields.capacity.value),
    fare: Number(fields.fare.value),
    photo: fields.to.value,
  };
  if (trip.from === trip.to) {
    error.textContent = translate("Choose different cities.", "اختر مدينتين مختلفتين.");
    return;
  }
  if (trip.start <= egyptNow()) {
    error.textContent = translate("Choose a future departure.", "اختر موعدًا في المستقبل.");
    return;
  }
  if (trip.type === "bus") {
    trip.end = fields.end.value;
    if (trip.end <= trip.start) {
      error.textContent = translate("Arrival must follow departure.", "الوصول لازم يكون بعد المغادرة.");
      return;
    }
  } else {
    trip.title = [fields.title.value, fields.titleAr.value];
    trip.days = Number(fields.days.value);
    trip.itinerary = [fields.itinerary.value, fields.itineraryAr.value];
    trip.includes = [fields.includes.value, fields.includesAr.value];
    trip.photo = fields.photo.value;
  }
  addRecord("departures", trip);
  location.href = "admin.html?added=" + trip.id;
}

function showDashboard() {
  const bookings = readList("bookings");
  const reservations = document.getElementById("reservations");
  if (!bookings.length) reservations.textContent = translate("No bookings yet.", "لا توجد حجوزات بعد.");
  for (const booking of bookings.reverse()) {
    reservations.innerHTML += `<article class="listing">
    <b>${booking.ref}</b><div>${tripTitle(booking.trip)}<br>${showDate(booking.trip.start)}</div>
    <div>${escapeText(booking.email)}<br>${translate("Passengers", "المسافرون")} · ${booking.count}</div>
    <b>${price(booking.total)}</b></article>`;
  }
  const upcoming = getTrips().filter(function (trip) {
    return trip.start > egyptNow();
  });
  const departures = document.getElementById("departures");
  const more = document.getElementById("more");
  let shown = 0;
  function showMore() {
    for (const trip of upcoming.slice(shown, shown + 10)) {
      departures.insertAdjacentHTML(
        "beforeend",
        `<article class="listing">
      <h3>${tripTitle(trip)}</h3><div>${showDate(trip.start)} · ${showTime(trip.start)}</div>
      <div>${translate("Available", "المتاح")} ${placesLeft(trip)} / ${trip.capacity} · ${price(trip.fare)}</div>
      <a class="outline" href="details.html?id=${trip.id}">${translate("View details", "التفاصيل")}</a></article>`,
      );
      shown++;
    }
    more.hidden = shown >= upcoming.length;
  }
  showMore();
  more.onclick = showMore;
  const added = upcoming.find(function (trip) {
    return trip.id === query.get("added");
  });
  if (added) {
    const file = added.type === "bus" ? "trips.html" : "tours.html";
    const url = file + "?to=" + added.to + "&date=" + added.start.slice(0, 10);
    document.getElementById("add").insertAdjacentHTML(
      "beforebegin",
      `<div class="success">
      ${translate("Departure saved", "تم حفظ الرحلة")} · ${tripTitle(added)} ·
      <a class="text-decoration-underline" href="${url}">${translate("Open listing", "عرض القائمة")}</a></div>`,
    );
  }
}

if (!profile || !profile.admin) {
  location.replace("sign-in.html");
} else {
  cityOptions(fields.from);
  cityOptions(fields.to);
  cityOptions(fields.photo);
  fields.to.value = "alexandria";
  fields.photo.value = fields.to.value;
  fields.to.onchange = function () {
    fields.photo.value = fields.to.value;
  };
  fields.start.min = egyptNow();
  fields.end.min = egyptNow();
  restoreForm(form);
  if (savedForm && savedForm.expanded) document.getElementById("add").open = true;
  changeType();
  fields.type.onchange = changeType;
  form.onsubmit = saveDeparture;
  showDashboard();
}
