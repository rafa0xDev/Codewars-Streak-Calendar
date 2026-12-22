// Converts an ISO date string to a local date string in the format YYYY-MM-DD
export function toLocalDateString(isoString) {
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
    const dates = Object.keys(groupedChallenges).sort(); // Sort dates in ascending order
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

    //Longest Streak
    let tempStreak = 0;

    dates.forEach((dateStr) => {
        const currentDate = new Date(dateStr);

        if (!previousDate) {
            tempStreak = 1;
        } else {
            // 1. hitung diffInDays = Math.round((currentDate - previousDate) / (1000 * 60 * 60 * 24))
            const diffInDays = Math.round((currentDate - previousDate) / (1000 * 60 * 60 * 24));
            // 2. kalau diffInDays === 1 -> tempStreak++
            if (diffInDays === 1) {
                tempStreak++;
            } 
            // 3. kalau nggak -> tempStreak = 1
            else {
                tempStreak = 1;
            }
        }

        // 4. update longestStreak kalau tempStreak > longestStreak
        if (tempStreak > longestStreak) {
            longestStreak = tempStreak;
        }
        // 5. previousDate = currentDate
        previousDate = currentDate;
    });

    return { currentStreak, longestStreak };
}