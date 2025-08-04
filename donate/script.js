document.getElementById("method").addEventListener("change", function () {
  const method = this.value;
  const upiDetails = document.getElementById("upiDetails");
  const bankDetails = document.getElementById("bankDetails");

  upiDetails.classList.add("hidden");
  bankDetails.classList.add("hidden");

  if (method === "upi") {
    upiDetails.classList.remove("hidden");
  } else if (method === "bank") {
    bankDetails.classList.remove("hidden");
  }
});

document
  .getElementById("donationForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("donorName").value.trim();
    const email = document.getElementById("donorEmail").value.trim();
    const amount = document.getElementById("amount").value;
    const method = document.getElementById("method").value;
    const statusMsg = document.getElementById("donationStatus");

    if (!name || !email || !amount || !method) {
      statusMsg.textContent = "❌ Please fill all required fields.";
      statusMsg.style.color = "red";
      return;
    }

    // Simulate submission
    statusMsg.textContent = `✅ Thank you, ${name}, for your generous donation of ₹${amount}!`;
    statusMsg.style.color = "green";

    // Optional: send data to EmailJS, backend, or store in DB
    this.reset();
    document.getElementById("upiDetails").classList.add("hidden");
    document.getElementById("bankDetails").classList.add("hidden");
  });
