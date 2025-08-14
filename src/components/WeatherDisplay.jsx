import React from "react";
import { useSelector } from "react-redux";
import styles from "../css/WeatherDisplay.module.css";

const WeatherDisplay = () => {
  const { data, loading, error } = useSelector((state) => state.weather);

 if (loading === 'pending') {
    return <div className={styles.loading}>Loading weather data...</div>;
  }

   if (error) {
    return (
      <div className={styles.error}>
        <h3>Error</h3>
        <p>{error}</p>
        {error.includes('API Key') && (
          <p>
            Please check your API key configuration in <code>.env</code> file
          </p>
        )}
      </div>
    );
  }

  if (!data) {
    return (
      <div className={styles.message}>
        Enter a city to get weather information
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.city}>
          {data.name}, {data.sys.country}
        </h2>
        <div className={styles.temp}>{Math.round(data.main.temp)}°C</div>
        <div className={styles.detail}>
          Feels like: {Math.round(data.main.feels_like)}°C
        </div>
        <div className={styles.detail}>Humidity: {data.main.humidity}%</div>
        <div className={styles.detail}>Wind: {data.wind.speed} m/s</div>
        <div className={styles.detail}>{data.weather[0].description}</div>
      </div>
    </div>
  );
};

export default WeatherDisplay;
