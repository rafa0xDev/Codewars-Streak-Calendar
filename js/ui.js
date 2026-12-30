export function renderDayDetail(dateKey, challenges, dateEl, listEL) {
    dateEl.textContent = new Date(dateKey + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    listEL.innerHTML = "";
    if(challenges.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Tidak ada kata selesai pada hari ini.";
        listEL.appendChild(li);
        return
    }
    challenges.forEach((challenge) => {
        const li = document.createElement("li");
        const badge = document.createElement("span");
        badge.className = "badge-lang";
        badge.textContent = challenge.completedLanguages?.[0] || "";
        li.textContent = challenge.name + " ";
        li.appendChild(badge);
        listEL.appendChild(li);
    })
}