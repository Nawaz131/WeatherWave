import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';


export default function InfoBox({ info }){

    const HOT_URL = "https://media.istockphoto.com/id/1296441088/photo/death-valley.jpg?s=2048x2048&w=is&k=20&c=lVfj3mxeEQDuFNzyRrs5x4hsulI2WkBrD7V1hFkIopg=";
    const COLD_URL = "https://images.unsplash.com/photo-1765080908304-3b4e9c6f960b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const RAIN_URL = "https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain-against-water-drops-splash-background-rainy-weather-concept.jpg?s=2048x2048&w=is&k=20&c=oCeUC-IkL0PeNBE1KwDUHBWw692n3T4T6I-usYtX_Qc=";

    return(
        <div className="InfoBox">

    <div className="cardContainer">
    <Card sx={{ maxWidth: 345 }} >
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}{
            info.humidity > 80 
              ? <ThunderstormIcon/> 
              : info.temp > 15 
              ? <LocalFireDepartmentIcon/> 
              : <AcUnitIcon/>
          }
        </Typography>
        <Typography variant="body2" color ='text.secondary' component={"span"}>
          <div>humidity : {info.humidity}%</div>
          <div>temp : {info.temp}°C</div>
          <div>tempMax : {info.tempMax}°C</div>
          <div>tempMin : {info.tempMin}°C</div>

            <p>
                The weather can be described as {info.weather} and feels like {info.feelsLike}&deg;C
            </p>
        </Typography>
      </CardContent>
    </Card>
        </div>
        </div>
    );
}