//different events around campus
const events = [
    {
        name: "University of Lynchburg Women’s Basketball vs Warren Wilson",
        date: "2026-12-13",
        time: "3:00 pm - 5:00 pm",
        location: "Turner Gymnasium",
        category: "athletics"
    },

    {
        name: "Virtual - ACE Info Session",
        date: "2026-12-15",
        time: "4:00 pm - 5:00 pm",
        location: "Online",
        category: "information-session"
    },

    {
        name: "University of Lynchburg Men’s Basketball vs Virginia University of Lynchburg",
        date: "2026-12-15",
        time: "6:00 pm - 8:00 pm",
        location: "Turner Gymnasium",
        category: "athletics"
    },

    {
        name: "University of Lynchburg Men’s Basketball vs Methodist",
        date: "2026-12-16",
        time: "3:00 pm - 5:00 pm",
        location: "Turner Gymnasium",
        category: "athletics"
    },

    {
        name: "Lynchburg Holiday Happy Hour/Lights",
        date: "2026-12-16",
        time: "5:30 pm - 7:30 pm",
        location: "907 Main Street, Lynchburg, VA",
        category: "community"
    },

    {
        name: "University of Lynchburg Women’s Basketball vs Methodist",
        date: "2026-12-19",
        time: "3:00 pm - 5:00 pm",
        location: "Turner Gymnasium",
        category: "athletics"
    },

    {
        name: "Winter Term Begins",
        date: "2026-12-21",
        time: "All Day",
        location: "University of Lynchburg",
        category: "academics"
    }
];

//various study spots around campus
const studySpots = [
    {
        name: "Knight-Capron Library",
        type: "quiet",
        location: "Knight-Capron Library",
        amenities: ["wifi", "outlets"]
    },

    {
        name: "Schewel Hall",
        type: "group",
        location: "Schewel Hall",
        amenities: ["wifi", "outlets", "whiteboards"]
    },

    {
        name: "Westover Hall",
        type: "group",
        location: "Westover Hall",
        amenities: ["wifi", "outlets", "whiteboards"]
    },

    {
        name: "Hopwood Hall",
        type: "group",
        location: "Hopwood Hall",
        amenities: ["wifi", "outlets", "whiteboards"]
    },

    {
        name: "Hobbs Hall",
        type: "group",
        location: "Hobbs Hall",
        amenities: ["wifi", "outlets", "whiteboards"]
    },

    {
        name: "The Dell",
        type: "outdoor",
        location: "The Dell",
        amenities: []
    }
];

//function used to display matching records
function renderCards(container, records, getDescription) {
    container.replaceChildren();

    if(records.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No matching records found. Try changing filters.";
        container.appendChild(message);
        return;
    }

    for(const record of records) {
        const card = document.createElement("article");
        card.className = "calendar-event";

        const details = document.createElement("div");
        details.className = "event-details";

        const heading = document.createElement("h3");
        heading.textContent = record.name;

        const description = document.createElement("p");
        description.textContent = getDescription(record);

        details.append(heading, description);
        card.append(details);
        container.append(card);
    }
}

//events page; filter campus events and display matching events
const eventForm = document.querySelector(".event-filters");

if(eventForm) {
    const search = document.querySelector("#event-search");
    const category = document.querySelector("#event-category");
    const date = document.querySelector("#event-date");
    const results = document.querySelector("#event-results");
    const count = document.querySelector("#event-count");

    function updateEvents() {
        const query = search.value.trim().toLowerCase();

        const matches = events.filter(event => {
            const text = `${event.name} ${event.category} ${event.location}`.toLowerCase();

            return text.includes(query)
                && (!category.value || event.category === category.value)
                && (!date.value || event.date === date.value);
        });

        renderCards(results, matches, event => 
            `${formatDate(event.date)} | ${event.time} | ${event.location}`);
        
        count.textContent = `${matches.length} events found`;
    }

    search.addEventListener("input", updateEvents);
    category.addEventListener("change", updateEvents);
    date.addEventListener("change", updateEvents);

    eventForm.addEventListener("submit", event => {
        event.preventDefault();
        updateEvents();
    });

    updateEvents();
}

//study page; filter study spots and display matching spots
const studyForm = document.querySelector(".study-filters");

if(studyForm) {
    const search = document.querySelector("#study-search");
    const type = document.querySelector("#study-type");
    const amenity = document.querySelector("#study-amenity");
    const results = document.querySelector("#study-results");
    const count = document.querySelector("#study-count");

    function updateStudySpots() {
        const query = search.value.trim().toLowerCase();

        const matches = studySpots.filter(spot => {
            const text = `${spot.name} ${spot.location}`.toLowerCase();

            return text.includes(query)
                && (!type.value || spot.type === type.value)
                && (!amenity.value || spot.amenities.includes(amenity.value));
        });

        renderCards(results, matches, spot => `${spot.location} | ${spot.type}`);

        count.textContent = `${matches.length} study spot(s) found`;
    }

    search.addEventListener("input", updateStudySpots);
    type.addEventListener("change", updateStudySpots);
    amenity.addEventListener("change", updateStudySpots);

    studyForm.addEventListener("submit", event => {
        event.preventDefault();
        updateStudySpots();
    });

    updateStudySpots();
}

//formats the date to be more readable
function formatDate(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });
}

//convert API numeric weather codes to readable conditions
function getWeatherDescription(code) {
    switch (code) {
        case 0:
            return "Clear skies";
        case 1:
            return "Mostly clear";
        case 2:
            return "Partly cloudy";
        case 3:
            return "Overcast";
        case 45:
        case 48:
            return "Fog";
        case 51:
        case 53:
        case 55:
            return "Drizzle";
        case 56:
        case 57:
            return "Freezing drizzle";
        case 61:
        case 63:
        case 65:
            return "Rain";
        case 66:
        case 67:
            return "Freezing rain";
        case 71:
        case 73:
        case 75:
        case 77:
            return "Snow";
        case 80:
        case 81:
        case 82:
            return "Rain showers";
        case 85:
        case 86:
            return "Snow showers";
        case 95:
        case 97:
            return "Thunderstorms";
        case 96:
        case 99:
            return "Thunderstorms with hail";
        default:
            return "Conditions unavailable";
    }
}

//fetch Lynchburg weather and update homepage weather section
async function loadWeather() {
    const temperature = document.querySelector("#weather-temp");
    const description = document.querySelector("#weather-desc");
    const range = document.querySelector("#weather-range");

    //only run on pages containing the weather section
    if(!temperature || !description || !range) {
        return;
    }

    const parameters = new URLSearchParams({
        latitude: "37.4138",
        longitude: "-79.1422",
        current: "temperature_2m,weather_code",
        daily: "temperature_2m_max,temperature_2m_min",
        temperature_unit: "fahrenheit",
        timezone: "America/New_York",
        forecast_days: "1"
    });

    const url = `https://api.open-meteo.com/v1/forecast?${parameters}`;
    
    try {
        const response = await fetch(url);

        if(!response.ok) {
            throw new Error(`Weather request failed: ${response.status}`);
        }

        const data = await response.json();

        const currentTemp = data.current?.temperature_2m;
        const high = data.daily?.temperature_2m_max?.[0];
        const low = data.daily?.temperature_2m_min?.[0];

        //check for missing values before displaying temperatures
        if(![currentTemp, high, low].every(Number.isFinite)) {
            throw new Error("Weather response is missing temperature data.");
        }

        temperature.textContent = `${Math.round(currentTemp)}°F`;
        description.textContent = getWeatherDescription(data.current.weather_code);
        range.textContent = `High: ${Math.round(high)}°F | Low: ${Math.round(low)}°F`;
    } catch(error) {
        temperature.textContent = "—"
        description.textContent = "Weather is unavailable right now.";
        range.textContent = "Use the full forecast link below.";

        console.error("Unable to load weather:", error);
    }
}

loadWeather();