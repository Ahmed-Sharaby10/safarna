function myTickets() {
  const bookings = readList("bookings");
  const tickets = bookings.filter(function (ticket) {
    const belongsToTraveler = ticket.email === profile.email && ticket.demo === profile.demo;
    const isBusTicket = Boolean(ticket.trip.end);
    return belongsToTraveler && isBusTicket;
  });

  // Older bus tickets stored the meeting point in two languages.
  for (const ticket of tickets) {
    if (Array.isArray(ticket.trip.point)) {
      ticket.trip.point = ticket.trip.point[0];
    }
  }
  return tickets;
}

function showBookings() {
  document.getElementById("traveler").textContent = profile.name;
  const upcoming = document.getElementById("upcoming");
  const past = document.getElementById("past");
  const tickets = myTickets();
  tickets.reverse();
  let upcomingCount = 0;
  let pastCount = 0;

  for (const ticket of tickets) {
    const trip = ticket.trip;
    let section = past;
    if (trip.start > egyptNow()) {
      section = upcoming;
      upcomingCount++;
    } else {
      pastCount++;
    }
    section.innerHTML += `<article class="listing">
      <h3>${tripTitle(trip)}</h3>
      <div>${showDate(trip.start)} · ${showTime(trip.start)}</div>
      <b>${price(ticket.total)}</b>
      <a class="outline" href="confirmation.html?ref=${ticket.ref}">Open ticket</a>
    </article>`;
  }
  if (upcomingCount === 0) {
    upcoming.insertAdjacentHTML(
      "beforeend",
      "<p>No upcoming bookings yet.</p>",
    );
  }
  past.hidden = pastCount === 0;
}

function showTicket() {
  const bookingReference = query.get("ref");
  let ticket = null;
  for (const savedTicket of myTickets()) {
    if (savedTicket.ref === bookingReference) {
      ticket = savedTicket;
      break;
    }
  }
  const box = document.getElementById("ticket");
  if (!ticket) {
    box.textContent = "Ticket unavailable for this profile.";
    return;
  }
  box.innerHTML =
    `<div class="success">Booking reference <bdi>${ticket.ref}</bdi></div>
    <h2>${tripTitle(ticket.trip)}</h2>` +
    line("Traveler", escapeText(profile.name)) +
    tripSummary(ticket.trip) +
    line("Passengers", ticket.count) +
    line("Total", price(ticket.total));
}

if (!profile) {
  location.replace("sign-in.html");
} else if (page === "bookings") {
  showBookings();
} else {
  showTicket();
}
