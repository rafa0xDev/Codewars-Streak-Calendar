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