const getWeatherCond = (code) => {
    switch (true) {
        case code === 0:
            return "Clear";
        case code >= 1 && code <= 3:
            return "Cloudy";
        case code >= 45 && code <= 48:
            return "Foggy";
        case code >= 51 && code <= 55:
            return "Drizzle";
        case code >= 56 && code <= 57:
            return "Freezing Drizzle";
        case code >= 61 && code <= 65:
            return "Rain";
        case code >= 66 && code <= 67:
            return "Freezing Rain";
        case code >= 71 && code <= 77:
            return "Snow";
        case code >= 80 && code <= 82:
            return "Rain Showers";
        case code >= 85 && code <= 86:
            return "Snow Showers";
        case code >= 95 && code <= 99:
            return "Thunderstorm";
        default:
            return "Unknown";
    }
};

export { getWeatherCond };
