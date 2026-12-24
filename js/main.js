//import the fetchUserCompletedChallenges function from api.js
import { fetchUserCompletedChallenges } from "./api.js";
import { groupChallengesByDate, calculateStreaks } from "./data.js";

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
        submitButton.textContent = "Muat Data"; // Reset button text after loading
        statusText.textContent = "Data berhasil dimuat untuk pengguna " + username + ".";
        console.log("Completed Challenges:", completedChallenges);

        // Group challenges by date
        const grouped = groupChallengesByDate(completedChallenges);
        const { currentStreak, longestStreak } = calculateStreaks(grouped);
        streakDayEl.textContent = currentStreak;
        athStreakEl.textContent = longestStreak;
        activeDaysEl.textContent = Object.keys(grouped).length;
        completedKataEl.textContent = completedChallenges.length;
    } catch (error) {
        submitButton.textContent = "Muat Data"; // Reset button text after loading
        statusText.textContent = error.message;

        athStreakEl.textContent = "-";
        streakDayEl.textContent = "-";
        activeDaysEl.textContent = "-";
        completedKataEl.textContent = "-";
    } finally {
        submitButton.disabled = false; // Re-enable the button
    }
})

