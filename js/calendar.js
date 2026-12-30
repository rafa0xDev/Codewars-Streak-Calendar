import { toLocalDateString } from "./data.js";

function getLevel(count) {
    if (count === 0) return 0;
    if (count <= 5) return 1;
    if (count <= 10) return 2;
    if (count <= 20) return 3;
    return 4;
}

export function renderCalendar(groupedChallenges, container) {
    container.innerHTML = ""; // Clear previous content
    const today = new Date();
    const startDate = new Date(today);

    startDate.setDate(today.getDate() - 364); // Start from 364 days ago
    startDate.setDate(startDate.getDate() - startDate.getDay()); //  Mundur lagi ke hari Minggu terdekat (jika bukan hari Minggu)

    while (cursorDate <= today) {
        const cursorDate = new Date(startDate);
        const dateKey = toLocalDateString(cursorDate);
        const count = groupedChallenges[dateKey]?.length || 0; // Ensure every date has a count
        let level = getLevel(count);

        const span = document.createElement("span");
        span.classList.add(`lvl-${level}`);
        span.title = `${dateKey}: ${count} challenges`;
        span.dataset.date = dateKey;
        container.appendChild(span);
    }
    cursorDate.setDate(cursorDate.getDate() + 1); // Move to the next day
}