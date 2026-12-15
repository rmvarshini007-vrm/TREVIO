// TREVIO INTERNATIONAL DESTINATIONS

const destinations = [
    {
        name: "Paris",
        country: "France 🇫🇷",
        price: 45999,
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600"
    },
    {
        name: "Dubai",
        country: "UAE 🇦🇪",
        price: 29999,
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600"
    },
    {
        name: "Switzerland",
        country: "Switzerland 🇨🇭",
        price: 59999,
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600"
    },
    {
        name: "Bali",
        country: "Indonesia 🇮🇩",
        price: 34999,
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600"
    },
    {
        name: "Maldives",
        country: "Maldives 🇲🇻",
        price: 39999,
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600"
    },
    {
        name: "Singapore",
        country: "Singapore 🇸🇬",
        price: 32999,
        image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600"
    },
    {
        name: "Thailand",
        country: "Thailand 🇹🇭",
        price: 27999,
        image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=600"
    },
    {
        name: "Tokyo",
        country: "Japan 🇯🇵",
        price: 49999,
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600"
    }
];

let selectedPlace = null;
let totalAmount = 0;

// DISPLAY DESTINATIONS

const destinationList =
    document.getElementById("destinationList");

destinations.forEach((place, index) => {

    destinationList.innerHTML += `
        <div class="destination-card">

            <img src="${place.image}" alt="${place.name}">

            <div class="card-content">

                <h3>${place.name}</h3>

                <p>${place.country}</p>

                <p>5 Days / 4 Nights</p>

                <p class="price">
                    ₹${place.price.toLocaleString("en-IN")}
                </p>

                <button class="buy-button"
                    onclick="buyNow(${index})">
                    Buy Now
                </button>

            </div>
        </div>
    `;
});


// BUY NOW BUTTON

function buyNow(index) {

    selectedPlace = destinations[index];

    document.getElementById("place").textContent =
        selectedPlace.name + ", " + selectedPlace.country;

    document.getElementById("price").textContent =
        selectedPlace.price.toLocaleString("en-IN");

    document.getElementById("persons").value = 1;

    calculateTotal();

    document.getElementById("booking").style.display = "block";

    document.getElementById("payment").style.display = "none";

    document.getElementById("success").style.display = "none";

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}


// TOTAL PRICE CALCULATION

function calculateTotal() {

    if (!selectedPlace) return;

    let persons = Number(
        document.getElementById("persons").value
    );

    if (persons < 1 || persons > 20) return;

    totalAmount = selectedPlace.price * persons;

    document.getElementById("total").textContent =
        totalAmount.toLocaleString("en-IN");
}

document.getElementById("persons").addEventListener(
    "input", calculateTotal
);


// CUSTOMER BOOKING FORM

document.getElementById("bookingForm").addEventListener(
    "submit", function(event) {

        event.preventDefault();

        if (!selectedPlace) return;

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let date = document.getElementById("date").value;
        let persons = Number(document.getElementById("persons").value);

        if (!name || !email || !phone || !date ||
            persons < 1 || persons > 20) {

            alert("Please enter valid booking details.");
            return;
        }

        let selectedDate = new Date(date + "T00:00:00");

        let today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            alert("Please select a future travel date.");
            return;
        }

        if (totalAmount <= 0) {
            alert("Please check the traveller details.");
            return;
        }

        document.getElementById("paymentAmount").textContent =
            totalAmount.toLocaleString("en-IN");

        document.getElementById("booking").style.display = "none";

        document.getElementById("payment").style.display = "block";

        document.getElementById("payment").scrollIntoView({
            behavior: "smooth"
        });
    }
);


// DEMO PAYMENT

function demoPayment() {

    let name = document.getElementById("name").value;

    let persons = document.getElementById("persons").value;

    let bookingId = "TRV" + Date.now().toString().slice(-8);

    document.getElementById("bookingId").textContent =
        bookingId;

    document.getElementById("successName").textContent =
        name;

    document.getElementById("successPlace").textContent =
        selectedPlace.name + ", " + selectedPlace.country;

    document.getElementById("successPersons").textContent =
        persons;

    document.getElementById("successAmount").textContent =
        totalAmount.toLocaleString("en-IN");

    document.getElementById("payment").style.display = "none";

    document.getElementById("success").style.display = "block";

    document.getElementById("success").scrollIntoView({
        behavior: "smooth"
    });

    alert("Demo booking confirmation generated!");

}


// BACK TO BOOKING

function backToBooking() {

    document.getElementById("payment").style.display = "none";

    document.getElementById("booking").style.display = "block";

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}


// CANCEL BOOKING

function cancelBooking() {

    document.getElementById("booking").style.display = "none";

    document.getElementById("bookingForm").reset();

    selectedPlace = null;
}


// BACK TO HOME

function goHome() {

    document.getElementById("success").style.display = "none";

    document.getElementById("bookingForm").reset();

    selectedPlace = null;

    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });
}
const razorpayTestLink=
"https://rzp.io/rzp/yHdCQ9un";
function paynow() {
    window.location.href=razorpayTestLink;
}