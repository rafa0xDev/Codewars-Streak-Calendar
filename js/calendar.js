import { toLocalDateString } from "./data.js";

function getLevel(count) {
    if (count === 0) return 0;
    if (count <= 5) return 1;
    if (count <= 10) return 2;
    if (count <= 20) return 3;
    return 4;
}

export function renderCalendar(groupedChallenges, container, monthContainer, year = new Date().getFullYear()) {
    container.innerHTML = ""; // Clear previous content
    monthContainer.innerHTML = ""
    let lastMonth = -1;
    let dayIndex = 0;
    const today = new Date();
    const currentYear = today.getFullYear();

    let startDate;
    let endDate;

    if (year === currentYear ) {
        endDate = new Date(today);
        startDate = new Date(today);
        startDate.setDate(today.getDate() - 364);
    } else {
        startDate = new Date(year, 0, 1);  // 1 Jan
        endDate = new Date(year, 11, 31);  // 31 Des
    }

    // Mundur ke hari Minggu terdekat (berlaku untuk dua skenario)
    startDate.setDate(startDate.getDate() - startDate.getDay());
    const cursorDate = new Date(startDate);
    while (cursorDate <= endDate) {
        const dateKey = toLocalDateString(cursorDate);
        const count = groupedChallenges[dateKey]?.length || 0; // Ensure every date has a count
        let level = getLevel(count);

        const span = document.createElement("span");
        span.classList.add(`lvl-${level}`);
        span.title = `${dateKey}: ${count} challenges`;
        span.dataset.date = dateKey;
        container.appendChild(span);

        if (cursorDate.getDay() === 0 && cursorDate.getMonth() !== lastMonth) {
            const label = document.createElement("span");
            label.textContent = cursorDate.toLocaleDateString("en-US", { month: "short" });
            label.style.gridColumnStart = dayIndex / 7 + 1;;
            monthContainer.appendChild(label);
            lastMonth = cursorDate.getMonth();
        }
        dayIndex++;
        cursorDate.setDate(cursorDate.getDate() + 1); // Move to the next day
    }
}