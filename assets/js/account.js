const login = document.getElementById("login");

// After signing in, go back to the checkout that requested a profile.
function openProfile(user) {
  sessionStorage.setItem("safarnaUser", JSON.stringify(user));
  const next = sessionStorage.getItem("pendingTrip");
  sessionStorage.removeItem("pendingTrip");
  if (next) location.href = "booking.html?" + next;
  else location.href = "my-bookings.html";
}

login.onsubmit = function (event) {
  event.preventDefault();
  const email = login.elements.email.value.trim().toLowerCase();
  const error = login.querySelector(".error");
  const users = readList("users");
  const match = users.find(function (user) {
    return user.email === email;
  });
  if (page === "signup") {
    if (match) {
      error.textContent = "That email is registered. Sign in below.";
      return;
    }
    const person = { name: login.elements.traveler.value.trim(), email };
    addRecord("users", person);
    openProfile(person);
  } else if (match) {
    openProfile(match);
  } else {
    error.textContent = "No profile found here. Sign up or try the traveler demo.";
  }
};

if (page === "signin") {
  document.getElementById("guest").onclick = function () {
    openProfile({ name: "Nour Ali", email: "demo@travel.example", demo: true });
  };
}
