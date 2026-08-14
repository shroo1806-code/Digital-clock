// =============================
// GET HTML ELEMENTS
// =============================

const timeDisplay =
    document.getElementById("time");

const dateDisplay =
    document.getElementById("date");

const locationSelect =
    document.getElementById("location");

const selectedLocation =
    document.getElementById("selectedLocation");

const themeButton =
    document.getElementById("themeButton");


// =============================
// UPDATE CLOCK
// =============================

function updateClock() {

    // Get selected time zone

    const timeZone =
        locationSelect.value;


    // Get current date and time

    const now = new Date();


    // Format time

    const time = new Intl.DateTimeFormat(
        "en-US",
        {
            timeZone: timeZone,

            hour: "2-digit",

            minute: "2-digit",

            second: "2-digit",

            hour12: true
        }
    ).format(now);


    // Format date

    const date = new Intl.DateTimeFormat(
        "en-US",
        {
            timeZone: timeZone,

            weekday: "long",

            year: "numeric",

            month: "long",

            day: "numeric"
        }
    ).format(now);


    // Display time

    timeDisplay.textContent = time;


    // Display date

    dateDisplay.textContent = date;


    // Display selected location

    selectedLocation.textContent =
        locationSelect.options[
            locationSelect.selectedIndex
        ].text;

}


// =============================
// CHANGE LOCATION
// =============================

locationSelect.addEventListener(
    "change",
    updateClock
);


// =============================
// RUN CLOCK
// =============================

// Update immediately

updateClock();


// Update every second

setInterval(
    updateClock,
    1000
);


// =============================
// DARK / LIGHT MODE
// =============================

themeButton.addEventListener(
    "click",
    function () {

        document.body.classList.toggle("dark");


        if (
            document.body.classList.contains("dark")
        ) {

            themeButton.textContent = "☀️";

        } else {

            themeButton.textContent = "🌙";

        }

    }
);