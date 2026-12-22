//import the fetchUserCompletedChallenges function from api.js
import { fetchUserCompletedChallenges } from "./api.js";
import { groupChallengesByDate} from "./data.js";
import { calculateStreaks } from "./data.js";

// Get references to DOM elements
const userInput = document.getElementById("username");
const submitButton = document.getElementById("submit-button");
const statusText = document.getElementById("user-status-text");
const streakContainer = document.getElementById("ath-streak-container");
const userform = document.getElementById("user-form");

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


    statusText.textContent = "Memuat data untuk pengguna " + username + "...";
    
    try {
        const completedChallenges = await fetchUserCompletedChallenges(username);
        statusText.textContent = "Data berhasil dimuat untuk pengguna " + username + ".";
        console.log("Completed Challenges:", completedChallenges);
    } catch (error) {
        statusText.textContent = error.message;
    } finally {
        submitButton.disabled = false; // Re-enable the button
    }
})

