// ======================================
// THERMO - TEMPERATURE CONVERTER
// OASIS INFOBYTE INTERNSHIP
// LEVEL 1 - TASK 3
// ======================================


// ======================================
// SELECT HTML ELEMENTS
// ======================================

const converterForm = document.getElementById("converterForm");

const temperatureInput = document.getElementById("temperature");

const fromUnit = document.getElementById("fromUnit");

const toUnit = document.getElementById("toUnit");

const inputSymbol = document.getElementById("inputSymbol");

const inputWrapper = document.getElementById("inputWrapper");

const errorMessage = document.getElementById("errorMessage");

const resultCard = document.getElementById("resultCard");

const resultValue = document.getElementById("resultValue");

const resultSymbol = document.getElementById("resultSymbol");

const conversionText = document.getElementById("conversionText");

const formulaText = document.getElementById("formulaText");

const temperatureStatus =
    document.getElementById("temperatureStatus");

const temperatureIcon =
    document.getElementById("temperatureIcon");

const celsiusValue = document.getElementById("celsiusValue");

const fahrenheitValue =
    document.getElementById("fahrenheitValue");

const kelvinValue = document.getElementById("kelvinValue");

const swapBtn = document.getElementById("swapBtn");

const resetBtn = document.getElementById("resetBtn");

const copyBtn = document.getElementById("copyBtn");

const themeToggle = document.getElementById("themeToggle");

const quickButtons = document.querySelectorAll(".quick-btn");

const historyList = document.getElementById("historyList");

const emptyHistory = document.getElementById("emptyHistory");

const clearHistoryBtn =
    document.getElementById("clearHistory");

const toast = document.getElementById("toast");

const toastMessage = document.getElementById("toastMessage");

const currentYear = document.getElementById("currentYear");


// ======================================
// TEMPERATURE SYMBOLS
// ======================================

const symbols = {

    C: "°C",

    F: "°F",

    K: "K"

};


// Minimum possible temperatures

const minimumTemperature = {

    C: -273.15,

    F: -459.67,

    K: 0

};


// Conversion formula descriptions

const formulas = {

    "C-F": "°F = (°C × 9/5) + 32",

    "C-K": "K = °C + 273.15",

    "F-C": "°C = (°F − 32) × 5/9",

    "F-K": "K = (°F − 32) × 5/9 + 273.15",

    "K-C": "°C = K − 273.15",

    "K-F": "°F = (K − 273.15) × 9/5 + 32",

    "C-C": "°C = °C",

    "F-F": "°F = °F",

    "K-K": "K = K"

};


// Application variables

let conversionHistory = [];

let currentResult = null;

let toastTimer;


// ======================================
// FORMAT TEMPERATURE VALUES
// ======================================

function formatNumber(value) {

    if (!Number.isFinite(value)) {

        return "—";

    }

    // Scientific notation for very large numbers

    if (Math.abs(value) >= 1000000000) {

        return value.toExponential(3);

    }

    const rounded = Number(value.toFixed(2));

    return Object.is(rounded, -0) ? "0" : String(rounded);

}


// Add correct temperature symbols

function formatTemperature(value, unit) {

    const space = unit === "K" ? " " : "";

    return formatNumber(value) + space + symbols[unit];

}


// ======================================
// CONVERSION LOGIC
// ======================================

function convertToCelsius(value, unit) {

    switch (unit) {

        case "C":

            return value;

        case "F":

            return (value - 32) * (5 / 9);

        case "K":

            return value - 273.15;

        default:

            return NaN;

    }

}


function convertFromCelsius(value, unit) {

    switch (unit) {

        case "C":

            return value;

        case "F":

            return (value * (9 / 5)) + 32;

        case "K":

            return value + 273.15;

        default:

            return NaN;

    }

}


// Calculate all three temperatures

function calculateTemperatures(value, unit) {

    // Handle absolute zero exactly

    if (value === minimumTemperature[unit]) {

        return {

            C: -273.15,

            F: -459.67,

            K: 0

        };

    }

    const celsius = convertToCelsius(value, unit);

    const temperatures = {

        C: celsius,

        F: convertFromCelsius(celsius, "F"),

        K: convertFromCelsius(celsius, "K")

    };

    // Preserve the original input value

    temperatures[unit] = value;

    return temperatures;

}


// ======================================
// INPUT VALIDATION
// ======================================

function validateInput() {

    const input = temperatureInput.value.trim();

    const selectedUnit = fromUnit.value;


    // Reject empty input

    if (input === "") {

        showError("Please enter a temperature.");

        return null;

    }


    // Accept positive and negative decimal numbers

    const numberPattern = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;

    if (!numberPattern.test(input)) {

        showError("Please enter a valid numeric value.");

        return null;

    }


    const value = Number(input);


    // Reject invalid numbers

    if (!Number.isFinite(value)) {

        showError("Please enter a valid temperature.");

        return null;

    }


    // Check absolute zero

    if (value < minimumTemperature[selectedUnit]) {

        const minimum = formatTemperature(
            minimumTemperature[selectedUnit],
            selectedUnit
        );

        showError(
            "Temperature cannot be below " +
            minimum +
            " (absolute zero)."
        );

        return null;

    }


    clearError();

    return value;

}


// Display validation errors

function showError(message) {

    errorMessage.textContent = message;

    inputWrapper.classList.add("invalid");

    temperatureInput.setAttribute("aria-invalid", "true");

    clearResults();

}


// Remove validation errors

function clearError() {

    errorMessage.textContent = "";

    inputWrapper.classList.remove("invalid");

    temperatureInput.setAttribute("aria-invalid", "false");

}


// ======================================
// CLEAR RESULT DISPLAY
// ======================================

function clearResults() {

    resultValue.textContent = "—";

    resultSymbol.textContent = "";

    conversionText.textContent = "Enter a valid temperature";

    temperatureStatus.textContent = "Waiting for input";

    formulaText.textContent =
        formulas[fromUnit.value + "-" + toUnit.value];

    celsiusValue.textContent = "—";

    fahrenheitValue.textContent = "—";

    kelvinValue.textContent = "—";

    resultCard.className = "result-card neutral";

    temperatureIcon.className =
        "fa-solid fa-temperature-half";

    currentResult = null;

    copyBtn.disabled = true;

}


// ======================================
// TEMPERATURE INDICATOR
// ======================================

function updateTemperatureIndicator(celsius) {

    let status;

    let category;

    let icon;


    if (celsius <= 0) {

        status = "Freezing";

        category = "freezing";

        icon = "fa-regular fa-snowflake";

    } else if (celsius < 15) {

        status = "Cold";

        category = "cold";

        icon = "fa-solid fa-temperature-low";

    } else if (celsius < 27) {

        status = "Mild";

        category = "normal";

        icon = "fa-solid fa-cloud-sun";

    } else if (celsius < 40) {

        status = "Warm";

        category = "warm";

        icon = "fa-solid fa-sun";

    } else {

        status = "Hot";

        category = "hot";

        icon = "fa-solid fa-fire-flame-curved";

    }


    resultCard.className = "result-card " + category;

    temperatureStatus.textContent = status;

    temperatureIcon.className = icon;

}


// ======================================
// MAIN CONVERSION FUNCTION
// ======================================

function convertTemperature(saveHistory = false) {

    const value = validateInput();

    if (value === null) {

        return;

    }


    const from = fromUnit.value;

    const to = toUnit.value;


    const temperatures = calculateTemperatures(
        value,
        from
    );


    const result = temperatures[to];


    if (!Object.values(temperatures).every(Number.isFinite)) {

        showError("This temperature is too large to calculate.");

        return;

    }


    // Main result

    resultValue.textContent = formatNumber(result);

    resultSymbol.textContent = symbols[to];


    // Complete conversion sentence

    conversionText.textContent =
        formatTemperature(value, from) +
        " = " +
        formatTemperature(result, to);


    // Formula

    formulaText.textContent = formulas[from + "-" + to];


    // Display all temperature units

    celsiusValue.textContent =
        formatTemperature(temperatures.C, "C");

    fahrenheitValue.textContent =
        formatTemperature(temperatures.F, "F");

    kelvinValue.textContent =
        formatTemperature(temperatures.K, "K");


    // Update colour and icon

    updateTemperatureIndicator(temperatures.C);


    // Store current result

    currentResult = {

        value: value,

        from: from,

        to: to,

        result: result

    };


    copyBtn.disabled = false;


    // Save only when the Convert button is pressed

    if (saveHistory) {

        addToHistory(currentResult);

        showToast("Conversion saved to history.");

    }

}


// ======================================
// CONVERT BUTTON
// ======================================

converterForm.addEventListener("submit", function (event) {

    event.preventDefault();

    convertTemperature(true);

});


// ======================================
// LIVE CONVERSION
// ======================================

temperatureInput.addEventListener("input", function () {

    convertTemperature();

});


fromUnit.addEventListener("change", function () {

    inputSymbol.textContent = symbols[fromUnit.value];

    convertTemperature();

});


toUnit.addEventListener("change", function () {

    convertTemperature();

});


// ======================================
// SWAP TEMPERATURE UNITS
// ======================================

swapBtn.addEventListener("click", function () {

    const previousFrom = fromUnit.value;

    const previousTo = toUnit.value;

    const previousResult = currentResult;


    fromUnit.value = previousTo;

    toUnit.value = previousFrom;

    inputSymbol.textContent = symbols[fromUnit.value];


    // Use the previous result as the new input

    if (previousResult !== null) {

        const swappedValue = previousResult.result;

        temperatureInput.value =
            swappedValue.toLocaleString("en-US", {

                useGrouping: false,

                maximumFractionDigits: 12

            });

    }


    convertTemperature();

});


// ======================================
// RESET BUTTON
// ======================================

resetBtn.addEventListener("click", function () {

    temperatureInput.value = "";

    fromUnit.value = "C";

    toUnit.value = "F";

    inputSymbol.textContent = "°C";

    clearError();

    clearResults();

    temperatureInput.focus();

});


// ======================================
// QUICK EXAMPLE BUTTONS
// ======================================

quickButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const value = button.dataset.value;

        temperatureInput.value = value;

        fromUnit.value = "C";

        inputSymbol.textContent = "°C";


        if (toUnit.value === "C") {

            toUnit.value = "F";

        }


        convertTemperature();

    });

});


// ======================================
// COPY RESULT
// ======================================

copyBtn.addEventListener("click", async function () {

    if (currentResult === null) {

        return;

    }


    const text = formatTemperature(
        currentResult.result,
        currentResult.to
    );


    try {

        await navigator.clipboard.writeText(text);

        showToast("Result copied to clipboard.");

    } catch (error) {

        window.prompt("Copy this result:", text);

    }

});


// ======================================
// CONVERSION HISTORY
// ======================================

function addToHistory(conversion) {

    const record = {

        value: conversion.value,

        from: conversion.from,

        to: conversion.to,

        result: conversion.result,

        time: new Date().toISOString()

    };


    // Add the newest conversion first

    conversionHistory.unshift(record);


    // Keep only the last five conversions

    conversionHistory = conversionHistory.slice(0, 5);


    saveHistoryToStorage();

    displayHistory();

}


// Save history to browser storage

function saveHistoryToStorage() {

    try {

        localStorage.setItem(
            "thermoHistory",
            JSON.stringify(conversionHistory)
        );

    } catch (error) {

        console.log("History storage unavailable.");

    }

}


// Load previous history

function loadHistory() {

    try {

        const storedHistory = localStorage.getItem(
            "thermoHistory"
        );


        if (storedHistory) {

            const parsedHistory = JSON.parse(storedHistory);


            if (Array.isArray(parsedHistory)) {

                conversionHistory = parsedHistory.filter(
                    function (record) {

                        return record &&
                            Number.isFinite(record.value) &&
                            Number.isFinite(record.result) &&
                            ["C", "F", "K"].includes(record.from) &&
                            ["C", "F", "K"].includes(record.to) &&
                            Number.isFinite(Date.parse(record.time));

                    }
                ).slice(0, 5);

            }

        }

    } catch (error) {

        conversionHistory = [];

    }


    displayHistory();

}


// Display conversion records

function displayHistory() {

    historyList.replaceChildren();


    if (conversionHistory.length === 0) {

        emptyHistory.style.display = "block";

        clearHistoryBtn.disabled = true;

        return;

    }


    emptyHistory.style.display = "none";

    clearHistoryBtn.disabled = false;


    conversionHistory.forEach(function (record) {

        const historyItem = document.createElement("div");

        historyItem.className = "history-item";


        const conversion = document.createElement("div");

        conversion.className = "history-conversion";


        const originalValue = document.createElement("span");

        originalValue.textContent = formatTemperature(
            record.value,
            record.from
        );


        const arrow = document.createElement("i");

        arrow.className = "fa-solid fa-arrow-right";


        const convertedValue = document.createElement("span");

        convertedValue.className = "history-result";

        convertedValue.textContent = formatTemperature(
            record.result,
            record.to
        );


        conversion.append(
            originalValue,
            arrow,
            convertedValue
        );


        const actions = document.createElement("div");

        actions.className = "history-actions";


        const time = document.createElement("span");

        time.className = "history-time";

        time.textContent = new Date(
            record.time
        ).toLocaleTimeString([], {

            hour: "2-digit",

            minute: "2-digit"

        });


        const reuseButton = document.createElement("button");

        reuseButton.type = "button";

        reuseButton.className = "reuse-btn";

        reuseButton.setAttribute(
            "aria-label",
            "Reuse conversion"
        );

        reuseButton.title = "Reuse conversion";

        reuseButton.innerHTML =
            '<i class="fa-solid fa-arrow-rotate-left"></i>';


        reuseButton.addEventListener("click", function () {

            reuseConversion(record);

        });


        actions.append(time, reuseButton);

        historyItem.append(conversion, actions);

        historyList.appendChild(historyItem);

    });

}


// Reuse a previous conversion

function reuseConversion(record) {

    temperatureInput.value = record.value.toLocaleString(
        "en-US",
        {

            useGrouping: false,

            maximumFractionDigits: 20

        }
    );

    fromUnit.value = record.from;

    toUnit.value = record.to;

    inputSymbol.textContent = symbols[record.from];


    convertTemperature();


    document.querySelector(".converter-layout")
        .scrollIntoView({

            behavior: prefersReducedMotion()
                ? "instant"
                : "smooth",

            block: "center"

        });

}


// Clear history

clearHistoryBtn.addEventListener("click", function () {

    conversionHistory = [];

    saveHistoryToStorage();

    displayHistory();

    showToast("Conversion history cleared.");

});


// ======================================
// DARK AND LIGHT MODE
// ======================================

function applyTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);


    if (isDark) {

        themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeToggle.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


// Load saved theme

function loadTheme() {

    let theme = "light";

    try {

        theme = localStorage.getItem("thermoTheme")
            || "light";

    } catch (error) {

        console.log("Theme storage unavailable.");

    }

    applyTheme(theme);

}


// Toggle theme

themeToggle.addEventListener("click", function () {

    const isDark =
        document.body.classList.contains("dark-mode");

    const theme = isDark ? "light" : "dark";


    applyTheme(theme);


    try {

        localStorage.setItem("thermoTheme", theme);

    } catch (error) {

        console.log("Theme preference could not be saved.");

    }

});


// ======================================
// NOTIFICATIONS
// ======================================

function showToast(message) {

    clearTimeout(toastTimer);

    toastMessage.textContent = message;

    toast.classList.add("show");


    toastTimer = setTimeout(function () {

        toast.classList.remove("show");

    }, 2500);

}


// ======================================
// ACCESSIBILITY
// ======================================

function prefersReducedMotion() {

    return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

}


// ======================================
// INITIALIZE APPLICATION
// ======================================

currentYear.textContent = new Date().getFullYear();

loadTheme();

loadHistory();

convertTemperature();