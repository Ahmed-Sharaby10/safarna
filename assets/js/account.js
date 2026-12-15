const login = document.getElementById("login");

// After signing in, go back to the checkout that requested a profile.
function openProfile(user) {
  sessionStorage.setItem("safarnaUser", JSON.stringify(user));
  const pendingTrip = sessionStorage.getItem("pendingTrip");
  sessionStorage.removeItem("pendingTrip");
  if (pendingTrip) {
    location.href = "booking.html?" + pendingTrip;
  } else {
    location.href = "my-bookings.html";
  }
}

login.onsubmit = function (event) {
  event.preventDefault();
  const emailInput = login.elements.email.value;
  const email = emailInput.trim().toLowerCase();
  const error = login.querySelector(".error");
  const users = readList("users");
  // Look for an existing profile with the same email.
  let matchingUser = null;
  for (const user of users) {
    if (user.email === email) {
      matchingUser = user;
      break;
    }
  }

  if (page === "signup") {
    if (matchingUser) {
      error.textContent = "That email is registered. Sign in below.";
      return;
    }
    const person = { name: login.elements.traveler.value.trim(), email };
    addRecord("users", person);
    openProfile(person);
  } else if (matchingUser) {
    openProfile(matchingUser);
  } else {
    error.textContent = "No profile found here. Sign up or try the traveler demo.";
  }
};

if (page === "signin") {
  document.getElementById("guest").onclick = function () {
    openProfile({ name: "Nour Ali", email: "demo@travel.example", demo: true });
  };
}
