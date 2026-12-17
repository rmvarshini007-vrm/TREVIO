// TREVIO INTERNATIONAL DESTINATIONS

const destinations = [
    {
        name: "Paris",
        country: "France 🇫🇷",
        price: 45999,
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600"
    },
    {
        name: "Seychelles",
        country: "Seychelles 🇸🇨",
        price: 74999,
        image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=600"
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
    },
    {
        name: "Hallstatt",
        country: "Austria 🇦🇹",
        price: 54999,
        image: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=600"
    },
    {
        name: "Santorini",
        country: "Greece 🇬🇷",
        price: 49999,
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=600"
    },
    {
        name: "Bora Bora",
        country: "French Polynesia 🇵🇫",
        price: 89999,
        image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=600"
    },
    {
        name: "Cappadocia",
        country: "Turkey 🇹🇷",
        price: 44999,
        image: "https://images.unsplash.com/photo-1533903345306-15d1c30952de?w=600"
    },
    {
        name: "Venice",
        country: "Italy 🇮🇹",
        price: 64999,
        image: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=600"
    },
    {
        name: "Kyoto",
        country: "Japan 🇯🇵",
        price: 59999,
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600"
    },
    {
        name: "Amalfi Coast",
        country: "Italy 🇮🇹",
        price: 69999,
        image: "https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=600"
    }
];

// RAZORPAY PAYMENT LINK

const razorpayTestLink =
"https://rzp.io/rzp/yHdCQ9un";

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
                    onclick="bookNow(${index})">
                    BOOK NOW
                </button>

            </div>
        </div>
    `;
});

// BOOK NOW

function bookNow (index) {

    selectedPlace = destinations[index];

    document.getElementById("place").textContent =
        selectedPlace.name + ", " + selectedPlace.country;

    document.getElementById("price").textContent =
        selectedPlace.price.toLocaleString("en-IN");

    document.getElementById("persons").value = 1;

    calculateTotal();

    document.getElementById("booking").style.display = "block";
    document.getElementById("payment").style.display = "none";

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

// CALCULATE TOTAL

function calculateTotal() {

    if (!selectedPlace) return;

    const persons = Number(
        document.getElementById("persons").value
    );

    if (!Number.isInteger(persons) ||
        persons < 1 || persons > 20) {
        totalAmount = 0;
        document.getElementById("total").textContent = "0";
        return;
    }

    totalAmount = selectedPlace.price * persons;

    document.getElementById("total").textContent =
        totalAmount.toLocaleString("en-IN");
}

document.getElementById("persons").addEventListener(
    "input", calculateTotal
);

// BOOKING FORM

document.getElementById("bookingForm").addEventListener(
    "submit", function(event) {

        event.preventDefault();

        if (!selectedPlace) {
            alert("Please select a destination.");
            return;
        }

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const date =
            document.getElementById("date").value;

        const persons =
            Number(document.getElementById("persons").value);

        if (!name || !email || !/^[0-9]{10}$/.test(phone) ||
            !date || !Number.isInteger(persons) ||
            persons < 1 || persons > 20) {

            alert("Please enter valid booking details.");
            return;
        }

        const selectedDate = new Date(date + "T00:00:00");
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            alert("Please select a future travel date.");
            return;
        }

        calculateTotal();

        if (totalAmount <= 0) {
            alert("Please check traveller details.");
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

// RAZORPAY PAY NOW

function payNow() {

    if (!selectedPlace || totalAmount <= 0) {
        alert("Please complete your booking first.");
        return;
    }

    // Opens your supplied Razorpay payment link
    window.location.href = razorpayTestLink;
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
    totalAmount = 0;
}

// SET MINIMUM TRAVEL DATE

const dateInput = document.getElementById("date");

const localToday = new Date();
const year = localToday.getFullYear();
const month = String(localToday.getMonth() + 1).padStart(2, "0");
const day = String(localToday.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;