import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [weatherData, setWeatherData] = useState([]);
  const [dateInput, setDateInput] = useState("");
  const [monthInput, setMonthInput] = useState("");
  const [yearInput, setYearInput] = useState("");
  const [dateResult, setDateResult] = useState("");
  const [monthResult, setMonthResult] = useState("");
  const [yearResult, setYearResult] = useState("");
  const [liveWeather, setLiveWeather] = useState("");

  useEffect(() => {
    const generateWeatherData = () => {
      let data = [];
      let startDate = new Date("2000-01-01");
      let endDate = new Date("2026-12-31");

      while (startDate <= endDate) {
        let month = startDate.getMonth() + 1;
        let temperature;
        let condition;

        if (month >= 4 && month <= 6) {
          temperature = Math.floor(Math.random() * 8) + 35;
          condition = "Hot";
        } else if (month >= 7 && month <= 9) {
          temperature = Math.floor(Math.random() * 6) + 28;
          condition = "Rainy";
        } else if (month >= 12 || month <= 2) {
          temperature = Math.floor(Math.random() * 10) + 10;
          condition = "Cold";
        } else {
          temperature = Math.floor(Math.random() * 8) + 22;
          condition = "Clear";
        }

        let humidity = Math.floor(Math.random() * 40) + 40;
        let pressure = Math.floor(Math.random() * 20) + 990;

        data.push({
          date: startDate.toISOString().split("T")[0],
          temperature,
          humidity,
          pressure,
          condition
        });

        startDate.setDate(startDate.getDate() + 1);
      }

      setWeatherData(data);
    };

    generateWeatherData();
  }, []);

  const getLiveWeather = () => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.23&current_weather=true"
    )
      .then((res) => res.json())
      .then((data) => {
        const weather = data.current_weather;
        setLiveWeather(
          `Temperature: ${weather.temperature}°C | Wind: ${weather.windspeed} km/h`
        );
      })
      .catch(() => setLiveWeather("Error fetching live data"));
  };

  const searchByDate = () => {
  const found = weatherData.find((item) => item.date === dateInput);

  if (found) {
    setDateResult(
      `Condition: ${found.condition} | Temp: ${found.temperature}°C | Humidity: ${found.humidity}% | Pressure: ${found.pressure}`
    );
  } else {
    setDateResult("No data found.");
  }

  setMonthResult("");
  setYearResult("");
};

  const searchByMonth = () => {
  if (!monthInput) {
    setMonthResult("Please enter month.");
    return;
  }

  const month = monthInput.padStart(2, "0");

  const filtered = weatherData.filter(
    (item) => item.date.split("-")[1] === month
  );

  if (filtered.length === 0) {
    setMonthResult("No data found.");
    return;
  }

  const temps = filtered.map(item => item.temperature);
  const max = Math.max(...temps);
  const min = Math.min(...temps);
  const avg = (
    temps.reduce((sum, temp) => sum + temp, 0) / temps.length
  ).toFixed(2);

  setMonthResult(
    `Month: ${month} | Records: ${filtered.length} days | Highest: ${max}°C | Lowest: ${min}°C | Average: ${avg}°C`
  );

  setDateResult("");
  setYearResult("");
};
  
  const yearStats = () => {
  if (!yearInput) {
    setYearResult("Please enter year.");
    return;
  }

  const filtered = weatherData.filter((item) =>
    item.date.startsWith(yearInput)
  );

  if (filtered.length === 0) {
    setYearResult("No data found.");
    return;
  }

  const temps = filtered.map((item) => item.temperature);
  const max = Math.max(...temps);
  const min = Math.min(...temps);
  temps.sort((a, b) => a - b);
  const median = temps[Math.floor(temps.length / 2)];

  setYearResult(
    `Highest: ${max}°C | Median: ${median}°C | Minimum: ${min}°C`
  );

  setDateResult("");
  setMonthResult("");
};

  return (
    <div className="App">
      <h1>Delhi Weather Dashboard (React)</h1>

      <div className="card">
        <h2>Live Weather</h2>
        <button onClick={getLiveWeather}>Get Live Weather</button>
        <p>{liveWeather}</p>
      </div>

      <div className="card">
  <h2>Search by Date</h2>
  <input
    type="date"
    value={dateInput}
    onChange={(e) => setDateInput(e.target.value)}
  />
  <button onClick={searchByDate}>Search</button>

  {dateResult && <p className="result-box">{dateResult}</p>}
</div>

     <div className="card">
  <h2>Search by Month</h2>
  <input
    type="number"
    placeholder="Enter month (1-12)"
    value={monthInput}
    onChange={(e) => setMonthInput(e.target.value)}
  />
  <button onClick={searchByMonth}>Search</button>
   {monthResult && (
  <div className="result-box">
    {monthResult.split("|").map((item, index) => (
      <p key={index}>{item}</p>
    ))}
  </div>
)}
  
</div>

      <div className="card">
  <h2>Year Statistics</h2>
  <input
    type="number"
    placeholder="Enter year"
    value={yearInput}
    onChange={(e) => setYearInput(e.target.value)}
  />
  <button onClick={yearStats}>Get Stats</button>

  {yearResult && <p className="result-box">{yearResult}</p>}
</div>

    </div>
  );
}

export default App;