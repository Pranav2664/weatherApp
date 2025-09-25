import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';

export default function SearchBox({ updateInfo }) {
  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "2ce81f4ab3593b026e6a94d01eb741b7";

  let getWeatherInfo = async (city) => {
    try{
 let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    let jsonResponse = await response.json();
    console.log(jsonResponse);
    let result = {
      city: city,
      temp: jsonResponse.main.temp,
      tempMin: jsonResponse.main.temp_min,
      tempMax: jsonResponse.main.temp_max,
      humidity: jsonResponse.main.humidity,
      feelsLike: jsonResponse.main.feels_like,
      weather: jsonResponse.weather[0].description,
    };
    return result;
    }
    catch(err){
      throw err;
    }
   
  };

  let [city, setCity] = useState("");
  let [error, seterror] = useState(false);


  let handleChange = (evt) => {
  
    setCity(evt.target.value);
  };

  let handleSubmit = async (evt) => {
    try{
 evt.preventDefault();
    if (city.trim() !== "") {
      let newInfo = await getWeatherInfo(city);
      updateInfo(newInfo);
      setCity("");
    }
    }
    catch(err){
      seterror(true);
    }
   
  };

  return (
    <div className='searchBox'>
      <h1>Search Box for the Weather</h1>

      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br /><br />
        <Button variant="contained" type="submit">
          Search
        </Button>
        {error && <p style={{color:"red"}}>No Such Place In Our API !</p>}
      </form>
    </div>
  );
}
