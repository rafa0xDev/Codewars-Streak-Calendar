//import the fetchUserCompletedChallenges function from api.js
import { fetchUserCompletedChallenges } from "./api.js";
import { groupChallengesByDate, calculateStreaks } from "./data.js";
import { renderCalendar } from "./calendar.js";
import { renderDayDetail } from "./ui.js";

// Get references to DOM elements
const userInput = document.getElementById("username");
const submitButton = document.getElementById("submit-button");
const statusText = document.getElementById("user-status-text");
const userform = document.getElementById("user-form");
const streakDayEl = document.getElementById("streak-day");
const athStreakEl = document.getElementById("ath-streak-value");
const activeDaysEl = document.getElementById("day-active-value");
const completedKataEl = document.getElementById("completed-kata-value");
const contributionCellsEl = document.getElementById("contribution-cells");
const yearListEl = document.getElementById("year-list");
const dateCellEl = document.getElementById("date-cell");
const completedKataListEl = document.getElementById("cmpltd-kata-cell");
const monthlabelsEl = document.getElementById("month-labels");

let currentGroupedData = {};
let selectedYear = new Date().getFullYear();

function resetStats() {
    athStreakEl.textContent = "0";
    streakDayEl.textContent = "0";
    activeDaysEl.textContent = "0";
    completedKataEl.textContent = "0";
}

function resetDayDetail() {
    dateCellEl.textContent = "Pilih tanggal";
    completedKataListEl.innerHTML = "";
}

function cleanUsername(username) {
    return username.trim().toLowerCase();
}

function showCalendar() {
    renderCalendar(currentGroupedData, contributionCellsEl, monthlabelsEl, selectedYear);
}

// Tombol tahun: dari tahun kata pertama sampai tahun sekarang
function renderYearButtons() {
    const currentYear = new Date().getFullYear();
    const firstDate = Object.keys(currentGroupedData).sort()[0];
    const firstYear = firstDate ? Number(firstDate.slice(0, 4)) : currentYear;

    yearListEl.innerHTML = "";
    for (let year = currentYear; year >= firstYear; year--) {
        const li = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = year;
        if (year === selectedYear) button.classList.add("active");
        li.appendChild(button);
        yearListEl.appendChild(li);
    }
}

// Gambar ulang semua bagian yang bergantung pada data
function refreshView() {
    selectedYear = new Date().getFullYear();
    resetDayDetail();
    renderYearButtons();
    showCalendar();
}

userform.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = cleanUsername(userInput.value);
    if (!username) {
        statusText.textContent = "Username tidak boleh kosong.";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Memuat data...";
    statusText.textContent = "Memuat data untuk pengguna " + username + "...";

    try {
        const completedChallenges = await fetchUserCompletedChallenges(username);
        currentGroupedData = groupChallengesByDate(completedChallenges);
        const { currentStreak, longestStreak } = calculateStreaks(currentGroupedData);

        streakDayEl.textContent = currentStreak;
        athStreakEl.textContent = longestStreak;
        activeDaysEl.textContent = Object.keys(currentGroupedData).length;
        completedKataEl.textContent = completedChallenges.length;
        statusText.textContent = "Data berhasil dimuat untuk pengguna " + username + ".";

        refreshView();
    } catch (error) {
        console.error("Error fetching user data:", error);
        statusText.textContent = error.message;
        currentGroupedData = {};
        resetStats();
        refreshView();
    } finally {
        submitButton.textContent = "Muat data";
        submitButton.disabled = false;
    }
});

contributionCellsEl.addEventListener("click", (event) => {
    const cell = event.target.closest("[data-date]");
    if (!cell) return;
    const dateKey = cell.dataset.date;
    const challengesOnDate = currentGroupedData[dateKey] || [];
    renderDayDetail(dateKey, challengesOnDate, dateCellEl, completedKataListEl);
});

yearListEl.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    selectedYear = Number(button.textContent);

    yearListEl.querySelectorAll("button").forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    resetDayDetail();
    showCalendar();
});

// Tampilan awal sebelum ada data
resetStats();
refreshView();