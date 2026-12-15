const contact = document.getElementById("contactForm");
const preview = document.getElementById("preview");
restoreForm(contact);
contact.oninput = function () {
  preview.textContent = "";
  preview.className = "";
};
contact.onsubmit = function (event) {
  event.preventDefault();
  const fields = contact.elements;
  const message = fields.message.value.trim();
  if (!message) {
    preview.textContent = translate("Please enter a message.", "اكتب رسالتك أولًا.");
    fields.message.focus();
    return;
  }
  preview.className = "success";
  preview.textContent =
    fields.topic.selectedOptions[0].text +
    "\n" +
    fields.traveler.value +
    " · " +
    fields.email.value +
    "\n\n" +
    message;
};
