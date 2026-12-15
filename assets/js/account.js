const login = document.getElementById("login");
restoreForm(login);

// After signing in, go back to the checkout that requested a profile.
function openProfile(user) {
  sessionStorage.setItem("safarnaUser", JSON.stringify(user));
  const next = sessionStorage.getItem("pendingTrip");
  sessionStorage.removeItem("pendingTrip");
  if (user.admin) location.href = "admin.html";
  else if (next) location.href = "booking.html?" + next;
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
      error.textContent = translate(
        "That email is registered. Sign in below.",
        "البريد مسجل بالفعل. سجل دخولك من الرابط بالأسفل.",
      );
      return;
    }
    const person = { name: login.elements.traveler.value.trim(), email };
    addRecord("users", person);
    openProfile(person);
  } else if (match) {
    openProfile(match);
  } else {
    error.textContent = translate(
      "No profile found here. Sign up or try the traveler demo.",
      "البريد غير مسجل هنا. أنشئ حسابًا أو جرّب حساب مسافر.",
    );
  }
};

if (page === "signin") {
  document.getElementById("adminDemo").onclick = function () {
    openProfile({ admin: true });
  };
  document.getElementById("guest").onclick = function () {
    openProfile({ name: "Nour Ali", email: "demo@travel.example", demo: true });
  };
}
