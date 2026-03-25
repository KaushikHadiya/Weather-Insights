import { useState } from "react";
import SearchBox from "./SearchBox";
import Info from "./info";
import "./WeatherApp.css";

function WeatherApp() {
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState(false);

    let updateInfo = (result) => {
        setWeather(result);
        setError(false);
    };

    let handleError = () => {
        setError(true);
        setWeather(null);
    };

    return (
        <div className="weather-app">
            <h1>Weather App</h1>
            <SearchBox updateInfo={updateInfo} setError={handleError} />
            <Info result={weather} error={error} />

            <footer className="global-footer">
                <div className="footer-section">
                    <h4>Hot Weather</h4>
                    <p>Phalodi, Rajasthan, Titlagarh</p>
                </div>
                <div className="footer-section">
                    <h4>Cold Weather</h4>
                    <p>Algiers, Meghalaya, Cherrapunji</p>
                </div>
                <div className="footer-section">
                    <h4>Rainy Weather</h4>
                    <p>Agumbe, Gangtok, Cocobeach</p>
                </div>
            </footer>
        </div>
    );
}

export default WeatherApp;
