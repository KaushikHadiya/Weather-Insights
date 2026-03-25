import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import { useState } from 'react';

export default function SearchBox({ updateInfo, setError }) {
    const [city, setCity] = useState("");

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "991cf715865e11814bb13e1fa8e23d11";

    let getWeather = async () => {
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let json = await response.json();

            if (response.ok) {
                let result = {
                    city: json.name,
                    temp: json.main.temp,
                    humidity: json.main.humidity,
                    feelsLike: json.main.feels_like,
                    weather: json.weather[0].description,
                    tempMin: json.main.temp_min,
                    tempMax: json.main.temp_max,
                };
                updateInfo(result);
            } else {
                setError();
            }
        } catch (err) {
            setError();
        }
    };

    let handleChange = (event) => {
        setCity(event.target.value);
    };

    let handleSubmit = (event) => {
        event.preventDefault();
        getWeather();
        setCity("");
    };

    return (
        <form className="search-box" onSubmit={handleSubmit}>
            <TextField
                id="city"
                label="City Name"
                variant="outlined"
                fullWidth
                value={city}
                onChange={handleChange}
            />
            <Button variant="contained" type="submit" endIcon={<SendIcon />}>
                Search
            </Button>
        </form>
    );
}