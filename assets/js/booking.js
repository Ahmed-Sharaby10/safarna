function calculateTotal(pricePerPerson, passengerCount) {
  return pricePerPerson * passengerCount;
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
  const selectedTripId = query.get("id");
  let trip = null;
  for (const availableTrip of getTrips()) {
    if (availableTrip.id === selectedTripId) {
      trip = availableTrip;
      break;
    }
  }
  if (!trip || trip.start <= egyptNow()) {
    document.getElementById("journey").innerHTML =
      `<h1>Departure unavailable</h1>
      <a class="action" href="../index.html">Find another trip</a>`;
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
      "Traveler",
      escapeText(profile.name) + " · " + escapeText(profile.email),
    );
  }
  const form = document.getElementById("reservation");
  const input = form.elements.count;
  const button = form.querySelector("button");
  const error = form.querySelector(".error");
  input.value = query.get("count") || 1;

  const availability = document.createElement("strong");
  summary.append(availability);

  function updateTotal() {
    const count = Number(input.value);
    const availableSeats = placesLeft(trip);
    const total = calculateTotal(trip.fare, count);
    document.getElementById("total").value = price(total);
    availability.textContent = "";
    if (availableSeats > 0) {
      availability.textContent = seatLabel(availableSeats);
    }

    error.textContent = "";
    if (availableSeats === 0) {
      error.textContent = "Sold out";
    } else if (count > availableSeats) {
      error.textContent = "Reduce the passenger count to continue.";
    } else if (!input.validity.valid) {
      error.textContent = "Choose 1 to 12 passengers.";
    }
    if (trip.start <= egyptNow()) {
      error.textContent = "This trip has departed.";
    }
    button.disabled = error.textContent !== "";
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
    // Recheck availability immediately before saving the ticket.
    function confirm() {
      updateTotal();
      if (button.disabled) {
        return;
      }
      button.disabled = true;
      saveBooking(trip, count);
    }
    // A browser lock lets tabs take turns when confirming bookings.
    if (navigator.locks) {
      await navigator.locks.request("safarna-booking", confirm);
    } else {
      confirm();
    }
  };
}

// Remember the selection so sign-in can bring the traveler back to checkout.
if (page === "booking" && !profile) {
  sessionStorage.setItem("pendingTrip", query.toString());
  location.replace("sign-in.html");
} else {
  showReservation();
}
