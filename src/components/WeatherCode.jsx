import {
    WiDaySunny,
    WiDayCloudy,
    WiCloud,
    WiFog,
    WiSprinkle,
    WiRain,
    WiShowers,
    WiSnow,
    WiSnowWind,
    WiThunderstorm,
    WiRainMix,
} from "react-icons/wi";

function WeatherCode({ code }) {
    let icon, description;

    if (code === 0) {
        icon = <WiDaySunny />;
        description = "Clear";
    } else if (code >= 1 && code <= 3) {
        icon = <WiDayCloudy />;
        description = "Cloudy";
    } else if (code >= 45 && code <= 48) {
        icon = <WiFog />;
        description = "Foggy";
    } else if (code >= 51 && code <= 55) {
        icon = <WiSprinkle />;
        description = "Drizzle";
    } else if (code >= 56 && code <= 57) {
        icon = <WiSprinkle />;
        description = "Freezing Drizzle";
    } else if (code >= 61 && code <= 65) {
        icon = <WiRain />;
        description = "Rain";
    } else if (code >= 66 && code <= 67) {
        icon = <WiRainMix />;
        description = "Freezing Rain";
    } else if (code >= 71 && code <= 77) {
        icon = <WiSnow />;
        description = "Snow";
    } else if (code >= 80 && code <= 82) {
        icon = <WiShowers />;
        description = "Rain Showers";
    } else if (code >= 85 && code <= 86) {
        icon = <WiSnowWind />;
        description = "Snow Showers";
    } else if (code >= 95 && code <= 99) {
        icon = <WiThunderstorm />;
        description = "Thunderstorm";
    } else {
        icon = <WiCloud />;
        description = "Unknown";
    }

    return (
        <>
            <span>{description}</span>
            <span className="weather-icon-container">{icon}</span>
        </>
    );
}

export default WeatherCode;
