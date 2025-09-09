import React, { useEffect, useState } from "react";
import Ui_component from "./Ui_component";

const App = () => {
  const [report, setReport] = useState(null); // stores weather data
  const [city, setCity] = useState(""); // bound to input field
  const [searchCity, setSearchCity] = useState(""); // actual searched city
  const [error, setError] = useState(""); // error message

  // Fetch weather whenever searchCity changes
  useEffect(() => {
    if (!searchCity) return; // don't fetch on empty
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(searchCity)}&appid=${
      import.meta.env.VITE_API_KEY
    }&units=metric`;

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        if (data.cod === 404 ||data.cod === "404") {
          setError("❌ City not found. Try again!");
          setReport(null);
        } else {
          setError("");
          setReport(data);
        }
      })
      .catch((err) => {
        console.error("Error fetching:", err);
        setError("⚠️ Failed to fetch data. Check your connection.");
        setReport(null);
      });
  }, [searchCity]);

  return (
    <div>
      <Ui_component
        city={city}
        setCity={setCity}
        setSearchCity={setSearchCity}
        temp={report?.main?.temp}
        humidity={report?.main?.humidity}
        wind={report?.wind?.speed}
        visibility={report?.visibility}
        error={error} // pass error down
      />
    </div>
  );
};

export default App;
