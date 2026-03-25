import WbSunnyIcon from '@mui/icons-material/WbSunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

function Info({ result, error }) {
    if (error) {
        return (
            <div className="error-msg">
                No such city found in our records. Please try another name!
            </div>
        );
    }

    if (!result) {
        return <div className="default-msg">Please search for a city to get weather details.</div>;
    }

    let HOT_URL = "/image/1.jpg";
    let COLD_URL = "/image/2.jpg";
    let RAIN_URL = "/image/3.avif";

    return (
        <div className="info-card">
            <img
                src={result.humidity > 80 ? RAIN_URL : result.temp > 15 ? HOT_URL : COLD_URL}
                alt="weather"
                className="info-card-image"
            />
            <div className="info-card-content">
                <h3 className="info-card-title">
                    {result.city}
                    {result.humidity > 80
                        ? <ThunderstormIcon />
                        : result.temp > 15
                            ? <WbSunnyIcon style={{ color: "orange" }} />
                            : <AcUnitIcon style={{ color: "blue" }} />
                    }
                </h3>
                <div className="info-card-details">
                    <div className="detail-item">
                        <b>Temperature</b>
                        <span>{result.temp}°C</span>
                    </div>
                    <div className="detail-item">
                        <b>Humidity</b>
                        <span>{result.humidity}%</span>
                    </div>
                    <div className="detail-item">
                        <b>Min Temp</b>
                        <span>{result.tempMin}°C</span>
                    </div>
                    <div className="detail-item">
                        <b>Max Temp</b>
                        <span>{result.tempMax}°C</span>
                    </div>
                    <div className="detail-item">
                        <b>Feels Like</b>
                        <span>{result.feelsLike}°C</span>
                    </div>
                    <div className="detail-item">
                        <b>Condition</b>
                        <span>{result.weather}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Info;
