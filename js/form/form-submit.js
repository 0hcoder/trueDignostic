// form-submit.js
document.addEventListener("DOMContentLoaded", function () {
  const scriptURL =
    "https://script.google.com/macros/s/AKfycbwAcxGc8MZalBXO8sH9Bv81uy51BDpsNx9mmMbnZVk-vT8VG43cqyI2bwIJ5dNGMK8f/exec";

  const form = document.forms["contact-form"];
  const submitBtn = document.getElementById("btnSubmit");

  // ---------- VALIDATION ----------
  function validateName(name) {
    return name.trim().length >= 3;
  }

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
  }

  function validatePhone(phone) {
    const regex = /^[0-9]{10}$/;
    return regex.test(phone.trim());
  }

  function validateMessage(msg) {
    return msg.trim().length > 0;
  }

  // ---------- SWEETALERT ERROR ----------
  function errorPop(message) {
    Swal.fire({
      icon: "error",
      title: "Validation Error",
      text: message,
    });
  }

  // ---------- SUBMIT ----------
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = form.name.value;
    const email = form.email.value;
    const phone = form.phone.value;
    const message = form.message.value;

    // VALIDATION CHECKS
    if (!validateName(name)) {
      errorPop("Name must be at least 3 characters.");
      return;
    }

    if (!validateEmail(email)) {
      errorPop("Please enter a valid email address.");
      return;
    }

    if (!validatePhone(phone)) {
      errorPop("Phone number must be exactly 10 digits.");
      return;
    }

    if (!validateMessage(message)) {
      errorPop("Message field cannot be empty.");
      return;
    }

    // Disable button during submit
    submitBtn.disabled = true;
    submitBtn.innerText = "Submitting...";

    const formData = new URLSearchParams(new FormData(form));

    try {
      const res = await fetch(scriptURL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData.toString(),
      });

      if (!res.ok) throw new Error("Network error");

      // SweetAlert success popup
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Your form has been submitted successfully.",
      });

      form.reset();
    } catch (err) {
      console.error("Submit error:", err);

      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: "Something went wrong. Please try again.",
      });
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerText = "Submit";
    }
  });
});
