// Character Counter

const messageBox = document.getElementById("message");
const charCount = document.getElementById("charCount");

if (messageBox) {
    messageBox.addEventListener("input", function () {
        charCount.textContent =
            "Characters : " + this.value.length;
    });
}

// Event Fee Change

const eventType = document.getElementById("eventType");
const eventFee = document.getElementById("eventFee");

if (eventType) {

    eventType.addEventListener("change", function () {

        let fee = 500;

        if (this.value === "Food Carnival") {
            fee = 300;
        }

        else if (this.value === "Sports Meet") {
            fee = 700;
        }

        else if (this.value === "Workshop") {
            fee = 1000;
        }

        eventFee.textContent =
            "Event Fee : ₹" + fee;

    });

}

// Phone Validation

const phone = document.getElementById("phone");
const phoneMsg = document.getElementById("phoneMsg");

if (phone) {

    phone.addEventListener("blur", function () {

        const pattern = /^[0-9]{10}$/;

        if (this.value === "") {

            phoneMsg.textContent = "";

        }

        else if (!pattern.test(this.value)) {

            phoneMsg.textContent =
                "Enter valid 10 digit number";

        }

        else {

            phoneMsg.textContent = "";

        }

    });

}

// Registration Form

const form = document.getElementById("registrationForm");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name =
            document.getElementById("fullName").value;

        const email =
            document.getElementById("email").value;

        const event =
            document.getElementById("eventType").value;

        localStorage.setItem(
            "username",
            name
        );

        alert(
`Registration Successful!

Name: ${name}
Email: ${email}
Event: ${event}`
        );

        // Show registered data on page

        const details =
            document.getElementById("registrationDetails");

        if (details) {

            details.style.display = "block";

            details.innerHTML = `
                <h4>Registration Successful!</h4>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Event:</strong> ${event}</p>
            `;
        }

    });

}

// Geolocation

const locationBtn =
    document.getElementById("locationBtn");

const locationResult =
    document.getElementById("locationResult");

if (locationBtn) {

    locationBtn.addEventListener("click",
        function () {

            if (navigator.geolocation) {

                navigator.geolocation.getCurrentPosition(
                    function (position) {

                        locationResult.innerHTML =
                            "Latitude : " +
                            position.coords.latitude +
                            "<br>Longitude : " +
                            position.coords.longitude;

                    });

            }

            else {

                locationResult.textContent =
                    "Geolocation not supported";

            }

        });

}

// Video Event

const video =
    document.querySelector("video");

const videoStatus =
    document.getElementById("videoStatus");

if (video) {

    video.addEventListener("play",
        function () {

            videoStatus.textContent =
                "Video Started Playing";

        });

}

// Welcome Back Feature

const savedUser =
    localStorage.getItem("username");

if (savedUser) {

    const heroTitle =
        document.querySelector(".hero-section h1");

    if (heroTitle) {

        heroTitle.innerHTML =
            "Welcome Back, " + savedUser + "!";

    }

}
// Dynamic Event Cards

const events = [

    {
        name: "Tree Planting",
        date: "2026-06-10",
        location: "City Park",
        fee: "Free",
        seats: 25
    },

    {
        name: "Health Camp",
        date: "2026-06-12",
        location: "Community Hall",
        fee: "₹50",
        seats: 40
    },

    {
        name: "Blood Donation",
        date: "2026-06-15",
        location: "Govt School",
        fee: "Free",
        seats: 30
    },

    {
        name: "Music Night",
        date: "2026-06-20",
        location: "Town Hall",
        fee: "₹150",
        seats: 5
    }

];

const eventCards =
document.getElementById("eventCards");

const showCards =
document.getElementById("showCards");

const hideCards =
document.getElementById("hideCards");

if(showCards){

    showCards.addEventListener("click",
    function(){

        eventCards.innerHTML = "";

        events.forEach(function(event){

            eventCards.innerHTML += `

            <div class="col-md-4 mb-3">

                <div class="card">

                    <div class="card-body">

                        <h4>${event.name}</h4>

                        <p>
                        Date: ${event.date}<br>
                        Location: ${event.location}<br>
                        Fee: ${event.fee}<br>
                        Seats: ${event.seats}
                        </p>

                       <button
class="btn btn-success btn-sm detailsBtn"
data-event="${event.name}">
Details
</button>

<button
class="btn btn-primary btn-sm registerBtn"
data-event="${event.name}">
Register
</button>
                    </div>

                </div>

            </div>

            `;

        });

    });
    // Register Button Action

document.querySelectorAll(".registerBtn")
.forEach(function(btn){

    btn.addEventListener("click", function(){

        const eventName =
        this.getAttribute("data-event");

        alert(
        "You have registered for: " +
        eventName
        );

    });

});

// Details Button Action

document.querySelectorAll(".detailsBtn")
.forEach(function(btn){

    btn.addEventListener("click", function(){

        const eventName =
        this.getAttribute("data-event");

        alert(
        "Event Details:\n\n" +
        eventName
        );

    });

});


}

if(hideCards){

    hideCards.addEventListener("click",
    function(){

        eventCards.innerHTML = "";

    });

}
console.log("main.js loaded successfully");
document.addEventListener("click", function(e){

    if(e.target.classList.contains("register-btn")){

        alert("Register button clicked!");

    }

});
/* ====================================
   DYNAMIC EVENT CARDS
==================================== */

const events = [

{
    category: "Music",
    name: "Music Fest",
    date: "2026-08-10",
    location: "Chennai",
    fee: 100,
    seats: 5
},

{
    category: "Technology",
    name: "Tech Workshop",
    date: "2026-08-20",
    location: "Bangalore",
    fee: 150,
    seats: 3
},

{
    category: "Sports",
    name: "Sports Day",
    date: "2026-09-05",
    location: "Mumbai",
    fee: 200,
    seats: 6
},

{
    category: "Art",
    name: "Art Expo",
    date: "2026-09-12",
    location: "Delhi",
    fee: 120,
    seats: 4
},

{
    category: "Food",
    name: "Food Fest",
    date: "2026-09-25",
    location: "Chennai",
    fee: 120,
    seats: 7
},

{
    category: "Music",
    name: "Dance Show",
    date: "2026-10-02",
    location: "Coimbatore",
    fee: 150,
    seats: 2
}

];

const eventsContainer =
document.getElementById("eventsContainer");

function displayEvents(data){

    if(!eventsContainer) return;

    eventsContainer.innerHTML = "";

    data.forEach((event,index)=>{

        const card = document.createElement("div");

        card.className = "col-md-3 mb-4";

        card.innerHTML = `

        <div class="card h-100 shadow">

            <div class="card-body">

                <small class="text-muted">
                ${event.category}
                </small>

                <h5 class="mt-2">
                ${event.name}
                </h5>

                <p>
                <strong>Date:</strong>
                ${event.date}
                </p>

                <p>
                <strong>Location:</strong>
                ${event.location}
                </p>

                <p>
                <strong>Fee:</strong>
                Rs ${event.fee}
                </p>

                <p>
                <strong>Seats:</strong>
                <span id="seat-${index}">
                ${event.seats}
                </span>
                </p>

                <p>
                <strong>Status:</strong>

                <span id="status-${index}">
                ${event.seats > 0
                ? "Seats Available"
                : "Full"}
                </span>

                </p>

                <button
                    class="btn btn-primary btn-sm"
                    onclick="registerEvent(${index})">

                    Register

                </button>

                <button
                    class="btn btn-secondary btn-sm"
                    onclick="cancelEvent(${index})">

                    Cancel

                </button>

            </div>

        </div>

        `;

        eventsContainer.appendChild(card);

    });

}

displayEvents(events);

/* ===========================
   REGISTER
=========================== */

function registerEvent(index){

    if(events[index].seats > 0){

        events[index].seats--;

        displayEvents(events);

        alert(
            "Registered for " +
            events[index].name
        );

    }
    else{

        alert(
            "No seats available"
        );

    }

}

/* ===========================
   CANCEL
=========================== */

function cancelEvent(index){

    events[index].seats++;

    displayEvents(events);

    alert(
        "Registration cancelled for " +
        events[index].name
    );

}

/* ===========================
   SEARCH
=========================== */

const searchInput =
document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener(
    "keyup",

    function(){

        const value =
        this.value.toLowerCase();

        const filtered =
        events.filter(event =>

        event.name
        .toLowerCase()
        .includes(value)

        );

        displayEvents(filtered);

    });

}

/* ===========================
   FILTER
=========================== */

const categoryFilter =
document.getElementById("categoryFilter");

if(categoryFilter){

    categoryFilter.addEventListener(
    "change",

    function(){

        const category =
        this.value;

        if(category === "All"){

            displayEvents(events);

        }
        else{

            const filtered =
            events.filter(event =>

            event.category === category

            );

            displayEvents(filtered);

        }

    });

}