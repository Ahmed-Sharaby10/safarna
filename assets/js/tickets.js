function myTickets() {
  const tickets = readList("bookings").filter(function (ticket) {
    return (
      ticket.email === profile.email &&
      ticket.demo === profile.demo &&
      Boolean(ticket.trip.end)
    );
  });

  // Show the English meeting point from older saved bus tickets.
  for (const ticket of tickets) {
    const trip = ticket.trip;
    if (Array.isArray(trip.point)) trip.point = trip.point[0];
  }
  return tickets;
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
      <a class="outline" href="confirmation.html?ref=${ticket.ref}">Open ticket</a>
    </article>`;
  }
  if (upcoming.children.length === 1) {
    upcoming.insertAdjacentHTML(
      "beforeend",
      "<p>No upcoming bookings yet.</p>",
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
