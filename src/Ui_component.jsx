import React, { useEffect } from "react";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import Button from "@mui/material/Button";
import clear from "./assets/clear.png";
import cloud from "./assets/cloud.png";
import drizzle from "./assets/drizzle.png";
import rain from "./assets/rain.png";
import snow from "./assets/snow.png";
import AirIcon from "@mui/icons-material/Air";
import VisibilityIcon from "@mui/icons-material/Visibility";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import demo from "./assets/beginning.jpeg";
import { Alert } from "@mui/material";

const Ui_component = ({
  visibility,
  city,
  setCity,
  error,
  setSearchCity,
  temp,
  humidity,
  wind,
}) => {
  // 🔹 Show alert if any data is missing
  useEffect(() => {
    if (
      temp === undefined ||
      humidity === undefined ||
      wind === undefined ||
      visibility === undefined
    ) {
      alert("⚠️ Some weather data is missing for this city.");
    }
  }, [temp, humidity, wind, visibility]);

  // 🔹 Image selection logic
  const getWeatherImage = () => {
    if (temp === undefined) return demo;

    if (temp >= 30) return clear;
    if (temp >= 20 && temp < 30) return cloud; // replace with cloud if you have image
    if (temp >= 10 && temp < 20) return drizzle; // replace with drizzle if you have image
    if (temp > 0 && temp <= 9) return rain; // replace with rain if you have image
    return snow;
  };

  return (
    <div>
      <Card sx={{ justifyItems: "center", margin: "auto", width: "500px" }}>
        <Typography>
          <h3>Weather App</h3>
        </Typography>

        {/* Error Alert */}
        {error && <Alert severity="error">{error}</Alert>}

        {/* Search Input */}
        <div style={{ margin: "auto" }}>
          <TextField
            variant="outlined"
            label="Search City"
            sx={{ height: "40px", width: "370px" }}
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <Button
            onClick={() => setSearchCity(city)}
            variant="outlined-secondary"
          >
            <SearchOutlinedIcon sx={{ width: "40px", height: "45px" }} />
          </Button>
        </div>

        {/* Weather Image */}
        <img
          src={getWeatherImage()}
          alt="weather_img"
          style={{ width: "300px", height: "300px", marginLeft: "90px" }}
        />

        {/* Temperature */}
        <Typography>
          <strong>{temp !== undefined ? `${temp}°C` : "--"}</strong>
        </Typography>

        {/* Details */}
        <div style={{ display: "flex", gap: "110px", marginBottom: "20px" }}>
          <div style={{ textAlign: "center" }}>
            <Typography>
              <h5>Humidity</h5>
            </Typography>
            <WaterDropIcon />
            <Typography>
              <strong>{humidity !== undefined ? `${humidity} %` : "--"}</strong>
            </Typography>
          </div>

          <div style={{ textAlign: "center" }}>
            <Typography>
              <h5>Wind Speed</h5>
            </Typography>
            <AirIcon />
            <Typography>
              <strong>{wind !== undefined ? `${wind} m/s` : "--"}</strong>
            </Typography>
          </div>

          <div style={{ textAlign: "center" }}>
            <Typography>
              <h5>Visibility</h5>
            </Typography>
            <VisibilityIcon />
            <Typography>
              <strong>{visibility !== undefined ? `${visibility} m` : "--"}</strong>
            </Typography>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Ui_component;
