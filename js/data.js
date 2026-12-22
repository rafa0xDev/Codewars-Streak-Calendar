// Converts an ISO date string to a local date string in the format YYYY-MM-DD
function toLocalDateString(isoString) {
    const date = new Date(isoString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Groups an array of challenges by their completion date
export function groupChallengesByDate(challenges) {
    const grouped = {};
    challenges.forEach(challenge => {
        const dateKey = toLocalDateString(challenge.completedAt);
        if(!grouped[dateKey]) {
            grouped[dateKey] = [];
        }
        grouped[dateKey].push(challenge);
    })
    return grouped;
}

export function calculateStreaks(groupedChallenges) {
    const dates = Object.keys(groupedChallenges).sort((a, b) => new Date(b) - new Date(a)); // Sort dates in descending order
    let currentStreak = 0;
    let longestStreak = 0;
    let previousDate = null;
    //current streak 
    const cursorDate = new Date();
    
    if(!groupedChallenges[toLocalDateString(cursorDate)]) {
        cursorDate.setDate(cursorDate.getDate() - 1); // Move to yesterday if no challenges today
    }

    while (groupedChallenges[toLocalDateString(cursorDate)]) {
        currentStreak++;
        cursorDate.setDate(cursorDate.getDate() - 1); // Move to the previous day
    }
    return { currentStreak, longestStreak };
}