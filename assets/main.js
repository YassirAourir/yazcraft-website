// Yazcraft Labs — contact form composes a pre-filled email client-side (no backend).
(function () {
  "use strict";

  var CONTACT = "yassir.aourir@gmail.com";
  var form = document.getElementById("contact-form");
  var note = document.getElementById("form-note");
  if (!form || !note) return;

  var DEFAULT_NOTE = note.textContent;

  function setError(msg) {
    note.textContent = msg;
    note.classList.add("is-error");
  }
  function clearError() {
    note.textContent = DEFAULT_NOTE;
    note.classList.remove("is-error");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearError();

    var name = form.elements.name.value.trim();
    var email = form.elements.email.value.trim();
    var message = form.elements.message.value.trim();

    if (!name || !email || !message) {
      setError("Merci de renseigner votre nom, votre email et votre message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("L'adresse email ne semble pas valide.");
      return;
    }

    var subject = "Projet — Yazcraft Labs (" + name + ")";
    var body =
      "Nom : " + name + "\n" +
      "Email : " + email + "\n\n" +
      "Projet :\n" + message + "\n";

    var href =
      "mailto:" + CONTACT +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    window.location.href = href;
    note.textContent =
      "Votre logiciel de messagerie devrait s'ouvrir. S'il ne s'ouvre pas, écrivez-nous à " + CONTACT + ".";
    note.classList.remove("is-error");
  });
})();
