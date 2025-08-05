import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

const Result = () => {
  const [weather, setWeather] = useState(null);
  const [country, setCountry] = useState(null);
  const [error, setError] = useState("");

  const location = useLocation();
  const city = new URLSearchParams(location.search).get("city");

  const API_KEY = "56bb30a1f5bac519718eff7a56e38b10"; 

  useEffect(() => {
    const fetchData = async () => {
      try {
        const weatherRes = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
        );
       
        setWeather(weatherRes.data);

        const countryCode = weatherRes.data.sys.country;
        const countryRes = await axios.get(
          `https://restcountries.com/v3.1/alpha/${countryCode}`
        );
        setCountry(countryRes.data[0]);
      } catch (err) {
        setError("City not found or an error occurred.");
      }
    };

    if (city) fetchData();
  }, [city]);

  return (
    <div>
      {error && <p className="text-red-500">{error}</p>}

      {weather && (
        <div className="bg-white rounded shadow p-4 mb-4 max-w-md mx-auto">
          <h2 className="text-lg font-bold mb-2">Weather in {weather.name}</h2>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>
             Condition: {weather.weather[0].description}
            <img
              src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}.png`}
            alt="icon"
className="inline ml-2"
            />
          </p>
          <p> Wind Speed: {weather.wind.speed} m/s</p>
          <p> Humidity: {weather.main.humidity}%</p>
        </div>
      )}

      {country && (
        <div className="bg-white rounded shadow p-4 max-w-md mx-auto">
          <h2 className="text-lg font-bold mb-2">About {country.name.common}</h2>
          <img src={country.flags.png} alt="flag" className="w-16 mx-auto mb-2" />
          <p> Capital: {country.capital?.[0]}</p>
          <p> Region: {country.region}</p>
          <p>
             Currency: {Object.values(country.currencies)[0].name} (
            {Object.values(country.currencies)[0].symbol})
          </p>
          <p>
             Languages: {Object.values(country.languages).join(", ")}
          </p>
        </div>
      )}
    </div>
  );
};

export default Result;
