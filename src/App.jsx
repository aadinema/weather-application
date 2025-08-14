import React ,{useState,useEffect} from "react";
import { Provider } from "react-redux";
import { store } from "./store/store.js";
import WeatherForm from "./components/weatherForm.jsx";
import WeatherDisplay from "./components/WeatherDisplay.jsx";
import "./App.css";

function App() {
  const [apiKeyValid, setApiKeyValid] = useState(null);

  // useEffect(() => {
  //   validateApiKey().then((isValid) => {
  //     setApiKeyValid(isValid);
  //     if (!isValid) {
  //       store.dispatch({
  //         type: "weather/fetchWeather/rejected",
  //         payload: "Invalid API Key - Please check your configuration",
  //       });
  //     }
  //   });
  // }, []);

  if (apiKeyValid === false) {
    return (
      <div className="app">
        <h1>Weather App</h1>
        <div className="error">
          <h2>Configuration Error</h2>
          <p>Invalid OpenWeatherMap API Key</p>
          <p>
            Please check your <code>.env</code> file and restart the app
          </p>
        </div>
      </div>
    );
  }

  return (
    <Provider store={store}>
      <div className="app">
        <h1 className="header">Weather App</h1>
        <WeatherForm />
        <WeatherDisplay />
      </div>
    </Provider>
  );
}
export default App;
