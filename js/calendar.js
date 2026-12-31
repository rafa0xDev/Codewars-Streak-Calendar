import { toLocalDateString } from "./data.js";

function getLevel(count) {
    if (count === 0) return 0;
    if (count <= 5) return 1;
    if (count <= 10) return 2;
    if (count <= 20) return 3;
    return 4;
}

export function renderCalendar(groupedChallenges, container, monthContainer, year = new Date().getFullYear()) {
    container.innerHTML = "";
    monthContainer.innerHTML = "";

    // Selalu 1 Januari sampai 31 Desember
    const cursorDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);

    // Jumlah baris kosong di atas 1 Januari (0 = Minggu, 5 = Jumat)
    const offset = cursorDate.getDay();
    let dayIndex = 0;

    while (cursorDate <= endDate) {
        const dateKey = toLocalDateString(cursorDate);
        const count = groupedChallenges[dateKey]?.length || 0;

        const span = document.createElement("span");
        span.classList.add(`lvl-${getLevel(count)}`);
        span.title = `${dateKey}: ${count} kata`;
        span.dataset.date = dateKey;

        // Cukup kotak pertama yang digeser, sisanya otomatis mengikuti
        if (dayIndex === 0) {
            span.style.gridRowStart = offset + 1;
        }
        container.appendChild(span);

        // Label ditaruh di kolom tempat tanggal 1 berada
        if (cursorDate.getDate() === 1) {
            const label = document.createElement("span");
            label.textContent = cursorDate.toLocaleDateString("en-US", { month: "short" });
            label.style.gridColumnStart = Math.floor((dayIndex + offset) / 7) + 1;
            monthContainer.appendChild(label);
        }

        dayIndex++;
        cursorDate.setDate(cursorDate.getDate() + 1);
    }
}