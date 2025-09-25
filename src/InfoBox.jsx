import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';



export default function InfoBox({ info }) {
  const INIT_URL = "https://images.unsplash.com/photo-1722858343990-1604f540c15d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww";

const HOT_URL="https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHN1bW1lcnxlbnwwfHwwfHx8MA%3D%3D";
const COLD_URL="https://images.unsplash.com/photo-1616951849649-74dd2dd7e662?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGNvbGQlMjB3ZWF0aGVyfGVufDB8fDB8fHww";
const RAINY_URL="https://images.unsplash.com/photo-1603321544554-f416a9a11fcf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHJhaW55fGVufDB8fDB8fHww";

  return (
    <div className="infoBox">
      <h1>Weather Info - {info.weather}</h1>
      <div className="cardcontainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={info.humidity>80 ? RAINY_URL:(info.temp>15)? HOT_URL:COLD_URL}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}{
                info.humidity>80
                ? <ThunderstormIcon sx={{ color: 'blue', ml: 1 }} />
                : (info.temp>15)
                  ? <SunnyIcon sx={{ color: 'orange', ml: 1 }} />
                  : <AcUnitIcon sx={{ color: 'lightblue', ml: 1 }} /> 
              }
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              <p>Temperature = {info.temp}°C</p>
              <p>Humidity = {info.humidity}</p>
              <p>Min Temp = {info.tempMin}°C</p>
              <p>Max Temp = {info.tempMax}°C</p>
              <p>
                The weather can be described as <b>{info.weather}</b> and Feels Like = {info.feelsLike}°C
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
