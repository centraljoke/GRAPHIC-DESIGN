// ================= MOBILE MENU =================

function toggleMenu() {

    const navbar = document.querySelector(".navbar");

    navbar.classList.toggle("mobile-active");

}


// ================= BOOKING FORM =================

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value;

    const contact =
        document.getElementById("contact").value;

    const service =
        document.getElementById("service").value;

    const message =
        document.getElementById("message").value;


    const whatsappMessage =
        `Hello Graphix Designify!%0A%0A` +
        `👤 Name: ${encodeURIComponent(name)}%0A` +
        `📞 Contact: ${encodeURIComponent(contact)}%0A` +
        `🛠️ Service: ${encodeURIComponent(service)}%0A` +
        `📝 Request: ${encodeURIComponent(message)}`;


    window.open(
        `https://wa.me/254757897596?text=${whatsappMessage}`,
        "_blank"
    );


    document.getElementById("successMessage").textContent =
        "✅ Your booking request has been prepared for WhatsApp!";


    bookingForm.reset();

});