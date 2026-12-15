function calculateTotal(pricePerPerson, passengerCount) {
  return pricePerPerson * passengerCount;
}

function line(label, value) {
  return `<div class="line"><span>${label}</span><b>${value}</b></div>`;
}

function tripSummary(trip) {
  let html = line(
    translate("Departure", "المغادرة"),
    showDate(trip.start) + " · " + showTime(trip.start),
  );
  html += line(
    translate("Meeting point", "نقطة التجمع"),
    city(trip.from) + " · " + escapeText(localText(trip.point)),
  );
  if (trip.type === "bus") {
    html += line(translate("Arrival", "الوصول"), showDate(trip.end) + " · " + showTime(trip.end));
  } else {
    html += line(translate("Destination", "الوجهة"), city(trip.to) + " · " + duration(trip));
    html += line(translate("Itinerary", "البرنامج"), escapeText(localText(trip.itinerary)));
    html += line(translate("Includes", "يشمل"), escapeText(localText(trip.includes)));
  }
  return html + line(translate("Per person", "سعر الفرد"), price(trip.fare));
}

function myTickets() {
  return readList("bookings").filter(function (ticket) {
    return ticket.email === profile.email && ticket.demo === profile.demo;
  });
}

function showBookings() {
  document.getElementById("traveler").textContent = profile.name;
  const upcoming = document.getElementById("upcoming");
  const past = document.getElementById("past");
  for (const ticket of myTickets().reverse()) {
    const trip = ticket.trip;
    const section = trip.start > egyptNow() ? upcoming : past;
    section.innerHTML += `<article class="listing">
      <h3>${tripTitle(trip)}</h3>
      <div>${showDate(trip.start)} · ${showTime(trip.start)}</div>
      <b>${price(ticket.total)}</b>
      <a class="outline" href="confirmation.html?ref=${ticket.ref}">${translate("Open ticket", "عرض التذكرة")}</a>
    </article>`;
  }
  if (upcoming.children.length === 1) {
    upcoming.insertAdjacentHTML(
      "beforeend",
      "<p>" + translate("No upcoming bookings yet.", "لسه مفيش حجوزات قادمة.") + "</p>",
    );
  }
  past.hidden = past.children.length === 1;
}

function showTicket() {
  const ticket = myTickets().find(function (item) {
    return item.ref === query.get("ref");
  });
  const box = document.getElementById("ticket");
  if (!ticket) {
    box.textContent = translate(
      "Ticket unavailable for this profile.",
      "التذكرة غير متاحة لهذا الحساب.",
    );
    return;
  }
  box.innerHTML =
    `<div class="success">${translate("Booking reference", "رقم الحجز")} <bdi>${ticket.ref}</bdi></div>
    <h2>${tripTitle(ticket.trip)}</h2>` +
    line(translate("Traveler", "المسافر"), escapeText(profile.name)) +
    tripSummary(ticket.trip) +
    line(translate("Passengers", "عدد المسافرين"), ticket.count) +
    line(translate("Total", "الإجمالي"), price(ticket.total));
}

function saveBooking(trip, count) {
  // Store a copy of the trip so a past ticket still includes its original schedule.
  const ticket = {
    ref: "SF-" + Date.now().toString(36).toUpperCase(),
    trip,
    count,
    total: calculateTotal(trip.fare, count),
    email: profile.email,
    demo: profile.demo,
  };
  addRecord("bookings", ticket);
  location.replace("confirmation.html?ref=" + ticket.ref);
}

function showReservation() {
  const trip = getTrips().find(function (item) {
    return item.id === query.get("id");
  });
  if (!trip || trip.start <= egyptNow()) {
    document.getElementById("journey").innerHTML =
      `<h1>${translate("Departure unavailable", "الرحلة غير متاحة")}</h1>
      <a class="action" href="../index.html">${translate("Find another trip", "ابحث عن رحلة أخرى")}</a>`;
    return;
  }
  document.getElementById("title").innerHTML = tripTitle(trip);
  const summary = document.getElementById("summary");
  summary.innerHTML = tripSummary(trip);
  if (page === "details") {
    const photo = document.getElementById("photo");
    photo.src = "../assets/images/" + trip.photo + ".webp";
    photo.hidden = false;
  } else {
    summary.innerHTML += line(
      translate("Traveler", "المسافر"),
      escapeText(profile.name) + " · " + escapeText(profile.email),
    );
  }
  const form = document.getElementById("reservation");
  const input = form.elements.count;
  const button = form.querySelector("button");
  const error = form.querySelector(".error");
  input.value = query.get("count") || 1;
  restoreForm(form);
  const availability = document.createElement("strong");
  summary.append(availability);

  function updateTotal() {
    const count = Number(input.value);
    const left = placesLeft(trip);
    document.getElementById("total").value = price(calculateTotal(trip.fare, count));
    availability.textContent = left ? seatLabel(left) : "";
    error.textContent = "";
    if (left === 0) error.textContent = translate("Sold out", "مكتمل العدد");
    else if (count > left)
      error.textContent = translate(
        "Reduce the passenger count to continue.",
        "قلل عدد المسافرين للمتابعة.",
      );
    else if (!input.validity.valid)
      error.textContent = translate("Choose 1 to 12 passengers.", "اختر من ١ إلى ١٢ مسافرًا.");
    if (trip.start <= egyptNow())
      error.textContent = translate("This trip has departed.", "غادرت الرحلة.");
    button.disabled = Boolean(error.textContent);
  }

  input.oninput = updateTotal;
  updateTotal();
  window.addEventListener("storage", updateTotal);
  form.onsubmit = async function (event) {
    event.preventDefault();
    const count = Number(input.value);
    if (page === "details") {
      location.href = "booking.html?id=" + trip.id + "&count=" + count;
      return;
    }
    button.disabled = true;
    // Check seats inside one browser lock so two tabs cannot take the last place.
    function confirm() {
      updateTotal();
      if (button.disabled) return;
      button.disabled = true;
      saveBooking(trip, count);
    }
    if (navigator.locks) await navigator.locks.request("safarna-booking", confirm);
    else confirm();
  };
}

if (page !== "details" && (!profile || profile.admin)) {
  if (page === "booking") sessionStorage.setItem("pendingTrip", query.toString());
  location.replace("sign-in.html");
} else if (page === "bookings") showBookings();
else if (page === "confirmation") showTicket();
else showReservation();
