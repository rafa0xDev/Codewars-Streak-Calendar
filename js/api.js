//definisi konfigurasi API 
const API_CONFIG = {
  BASE_URL: "https://www.codewars.com/api/v1/users/",
  TIMEOUT: 5000, // Timeout dalam milidetik (5 detik)
  CACHE_DURATION: 3600000, // Durasi cache dalam milidetik (1 jam)
  CACHE_PREFIX : "codewars_user_data_",
};

//fungsi manajemen cache untuk menyimpan data pengguna Codewars di localStorage
function cacheKey(username) {
    const lowercaseUsername = API_CONFIG.CACHE_PREFIX + username.trim().toLowerCase() ;
    return lowercaseUsername;
}

function getCachedData(username) {
    const key = cacheKey(username);
    const cachedData = localStorage.getItem(key);

    if (!cachedData) return null;

    try {
        const parsedData = JSON.parse(cachedData);
        const currentTime = Date.now();
        if (currentTime - parsedData.timestamp < API_CONFIG.CACHE_DURATION) {
            return parsedData.data;
        } else {
            localStorage.removeItem(key);
            return null;
        }
    } catch (error) {
        console.error("Error parsing cached data:", error);
        localStorage.removeItem(key);
        return null;
    }
}

function setCachedData(username, data) {
    const key = cacheKey(username);
    const cacheEntry = {
        data: data,
        timestamp: Date.now(),
    }

    try {
        const cacheEntryString = JSON.stringify(cacheEntry);
        localStorage.setItem(key, cacheEntryString);
    } catch (error) {
        console.error("Error stringifying cache data:", error);
    }
}

// Fungsi untuk mengambil satu halaman riwayat soal yang diselesaikan dari API Codewars
async function fetchUserData(username, page = 0) {
    const url = API_CONFIG.BASE_URL + encodeURIComponent(username.trim()) + "/code-challenges/completed?page=" + page;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);
    try {
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);

        if(response.status === 404) {
            throw new Error("User not found");
        }else if(response.status === 429) {
            throw new Error("Rate limit exceeded. Please try again later.");
        }else if(!response.ok) {
            throw new Error("An error occurred while fetching data");
        }
        return await response.json();
    } catch (error) {
        clearTimeout(timeoutId);
        if (error.name === "AbortError") {
            throw new Error("Request timed out. Please try again.");
        } else {
            throw error;
        }
    }
}

export async function fetchUserCompletedChallenges(username) {
    if (!username || username.trim() === "") {
        throw new Error("Username cannot be empty")
    }

    const cached = getCachedData(username);
    if (cached) {
        return cached;
    }

    const firstPage = await fetchUserData(username, 0);
    const allChallenges = [...firstPage.data || []]; // Use empty array if firstPage.data is undefined
    firstPage.totalPages = firstPage.totalPages || 1; // Default to 1 if totalPages is undefined

    for (let page = 1; page < firstPage.totalPages; page++) {
        const pageData = await fetchUserData(username, page);
        allChallenges.push(...pageData.data || []);
    }

    setCachedData(username, allChallenges);
    return allChallenges;
}