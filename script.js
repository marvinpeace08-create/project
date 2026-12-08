const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const garageWhatsApp = "256701595278";

    const message = `Hello subaru Auto Repairs,
Name: ${document.getElementById("customerName").value}
Phone: ${document.getElementById("customerPhone").value}
Vehicle: ${document.getElementById("carDetails").value}
Problem: ${document.getElementById("problem").value}`;

    window.open(
      `https://wa.me/${garageWhatsApp}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  });
}
