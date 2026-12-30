//import the fetchUserCompletedChallenges function from api.js
import { fetchUserCompletedChallenges } from "./api.js";
import { groupChallengesByDate, calculateStreaks } from "./data.js";
import { renderCalendar } from "./calendar.js"
import { renderDayDetail } from "./ui.js";

// Get references to DOM elements
const userInput = document.getElementById("username");
const submitButton = document.getElementById("submit-button");
const statusText = document.getElementById("user-status-text");
const streakContainer = document.getElementById("ath-streak-container");
const userform = document.getElementById("user-form");
const streakDayEl = document.getElementById("streak-day");
const athStreakEl = document.getElementById("ath-streak-value");
const activeDaysEl = document.getElementById("day-active-value");
const completedKataEl = document.getElementById("completed-kata-value");
const contributionCellsEl = document.getElementById("contribution-cells");
const yearListEl = document.getElementById("year-list");
const dateCellEl = document.getElementById("date-cell")
const completedKataListEl = document.getElementById("cmpltd-kata-cell");
const monthlabelsEl = document.getElementById("month-labels")

let currentGroupedData = {};
let selectedYear = new Date().getFullYear();

function resetStats() {
    athStreakEl.textContent = "-";
    streakDayEl.textContent = "-";
    activeDaysEl.textContent = "-";
    completedKataEl.textContent = "-";
}

function cleanUsername(username) {
    return username.trim().toLowerCase();
}

userform.addEventListener("submit", async (event) => {
    event.preventDefault(); // Prevent the form from submitting normally

    const username = cleanUsername(userInput.value);
     if (!username) {
        statusText.textContent = "Username tidak boleh kosong.";
        return;
    }

    submitButton.disabled = true; // Disable the button to prevent multiple submissions

    submitButton.textContent = "Memuat data..."; // Change button text to indicate loading
    statusText.textContent = "Memuat data untuk pengguna " + username + "...";
    
    try {
        const completedChallenges = await fetchUserCompletedChallenges(username);
        statusText.textContent = "Data berhasil dimuat untuk pengguna " + username + ".";
        console.log("Completed Challenges:", completedChallenges);

        // Group challenges by date
        const grouped = groupChallengesByDate(completedChallenges);
        currentGroupedData = grouped; // Store the grouped data for later use
        const { currentStreak, longestStreak } = calculateStreaks(grouped);

        streakDayEl.textContent = currentStreak;
        athStreakEl.textContent = longestStreak;
        activeDaysEl.textContent = Object.keys(grouped).length;
        completedKataEl.textContent = completedChallenges.length;

        renderCalendar(currentGroupedData, contributionCellsEl, monthlabelsEl, selectedYear);
    } catch (error) {
        console.error("Error fetching user data:", error);
        statusText.textContent = error.message;
        resetStats();
        currentGroupedData = {}; // Clear the grouped data on error
    } finally {
        submitButton.textContent = "Muat Data"; // Reset button text after loading
        submitButton.disabled = false; // Re-enable the button
    }
})

contributionCellsEl.addEventListener("click", (event) => {
    const cell = event.target.closest("[data-date]");
    if (!cell) return; // Exit if the clicked element is not a contribution cell
    const dateKey = cell.dataset.date;
    const challengesOnDate = currentGroupedData[dateKey] || [];
    renderDayDetail(dateKey, challengesOnDate, dateCellEl, completedKataListEl);
})

yearListEl.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) return; // Exit if the clicked element is not a button
    selectedYear = Number(button.textContent);

    yearListEl.querySelectorAll("button").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active"); // Add 'active' class to the clicked button
    renderCalendar(currentGroupedData, contributionCellsEl, monthlabelsEl, selectedYear);
    console.log("Selected Year:", selectedYear);
})