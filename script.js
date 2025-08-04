// ===== Navbar Hamburger Toggle (for mobile) =====

const ham = document.getElementById("ham");
const nav = document.getElementById("navLinks");

ham.addEventListener("click", () => {
  nav.classList.toggle("open");
});
document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// ===== Custom Auto Slide Config (already works if data-bs-ride used) =====

const carouselElement = document.querySelector("#myCarousel");
const carousel = new bootstrap.Carousel(carouselElement, {
  interval: 3000,
  ride: "carousel",
  wrap: true,
});

// ===== Initialize EmailJS =====
emailjs.init("m5Ks8FQ9j9ccV1x5C");

// ===== Volunteer Form Submission =====
document
  .getElementById("volunteerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const form = e.target;
    const errorDiv = document.getElementById("formError");
    errorDiv.textContent = "";

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const interest = form.interest.value.trim();
    const availability = form.availability.value;

    form.querySelectorAll("input, textarea, select").forEach((el) => {
      el.classList.remove("invalid");
    });

    const phonePattern = /^[6-9]\d{9}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;
    let errorMsg = "";

    if (!name) {
      errorMsg += "Name is required.<br/>";
      form.name.classList.add("invalid");
      isValid = false;
    }

    if (!email || !emailPattern.test(email)) {
      errorMsg += "Enter a valid email address.<br/>";
      form.email.classList.add("invalid");
      isValid = false;
    }

    if (!phone || !phonePattern.test(phone)) {
      errorMsg +=
        "Enter a valid 10-digit Indian phone number starting with 6-9.<br/>";
      form.phone.classList.add("invalid");
      isValid = false;
    }

    if (!interest) {
      errorMsg += "Please mention your interest in volunteering.<br/>";
      form.interest.classList.add("invalid");
      isValid = false;
    }

    if (!availability) {
      errorMsg += "Please select your availability.<br/>";
      form.availability.classList.add("invalid");
      isValid = false;
    }

    if (!isValid) {
      errorDiv.innerHTML = errorMsg;
      return;
    }

    emailjs
      .send("service_yx17k3h", "template_rehdl7y", {
        name: name,
        email: email,
        phone: phone,
        message: `Interest: ${interest}\nAvailability: ${availability}`,
        time: new Date().toLocaleString(),
      })
      .then(() => {
        errorDiv.innerHTML =
          "✅ Thank you for volunteering! We will reach out to you soon.";
        errorDiv.style.color = "green";
        form.reset();
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        errorDiv.innerHTML = "❌ Failed to send. Please try again later.";
        errorDiv.style.color = "red";
      });
  });

// ===== Contact Us Form Submission =====
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const phoneError = document.getElementById("phoneError");
  const emailError = document.getElementById("emailError");
  const formStatus = document.getElementById("formStatus");

  phoneError.textContent = "";
  emailError.textContent = "";
  formStatus.textContent = "";
  formStatus.style.color = "";

  const phoneRegex = /^[6-9]\d{9}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!phoneRegex.test(phone)) {
    phoneError.textContent =
      "Please enter a valid 10-digit Indian mobile number.";
    return;
  }

  if (!emailRegex.test(email)) {
    emailError.textContent = "Please enter a valid email address.";
    return;
  }

  const form = this;

  emailjs
    .send("service_yx17k3h", "template_rehdl7y", {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      message: form.message.value,
      time: new Date().toLocaleString(),
    })
    .then(() => {
      formStatus.textContent = "✅ Message sent successfully!";
      formStatus.style.color = "green";
      form.reset();
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      formStatus.textContent = "❌ Failed to send message. Try again later.";
      formStatus.style.color = "red";
    });
});

// smooths scroll on click
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetID = this.getAttribute("href").substring(1);
    const target = document.getElementById(targetID);
    const offset = 80; // Adjust if your navbar is taller or shorter

    if (target) {
      const topPosition =
        target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: topPosition,
        behavior: "smooth",
      });

      // Optionally, close mobile nav after click (if nav toggles)
      const nav = document.getElementById("navLinks");
      if (nav.classList.contains("open")) {
        nav.classList.remove("open");
      }
    }
  });
});
