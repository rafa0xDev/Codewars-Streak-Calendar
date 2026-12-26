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
}