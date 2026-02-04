document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");
    const pickup = document.getElementById("pickup");
    const returnDate = document.getElementById("return");
    const car = document.getElementById("car");
    const totalPrice = document.getElementById("totalPrice");

    function calculatePrice() {
        if (pickup.value && returnDate.value) {
            const start = new Date(pickup.value);
            const end = new Date(returnDate.value);
            const days = (end - start) / (1000 * 60 * 60 * 24);

            if (days > 0) {
                totalPrice.textContent = "₱" + (days * car.value);
            } else {
                totalPrice.textContent = "₱0";
            }
        }
    }

    pickup.addEventListener("change", calculatePrice);
    returnDate.addEventListener("change", calculatePrice);
    car.addEventListener("change", calculatePrice);

    bookingForm.addEventListener("submit", function (e) {
        const start = new Date(pickup.value);
        const end = new Date(returnDate.value);

        if (end <= start) {
            alert("Return date must be after pick-up date.");
            e.preventDefault();
        } else {
            alert("Booking submitted successfully!");
        }
    });

});


const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        if (email === "admin@car.com" && password === "admin123") {
            alert("Login successful!");
        } else {
            alert("Invalid credentials");
        }
    });
}
