const form = document.getElementById("registrationForm");
const message = document.getElementById("mesage");

form.addEventListener("submit", function(event) {
  event.preventDefault();

        const name = document.getElementById("name").value;

                      message.textContent =
                        "Thank you, " + name + "! Your registration details have been received.";

                      form.reset();
});
