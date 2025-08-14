import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchWeather } from "../store/slices/weatherSlices.js";
import styles from "../css/WeatherForm.module.css";

const WeatherForm = () => {
  const [city, setCity] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      dispatch(fetchWeather(city));
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.input}
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
      />
      <button type="submit" className={styles.button}>
        Get Weather
      </button>
    </form>
  );
};

export default WeatherForm;
