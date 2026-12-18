
import Card from '@mui/material/Card';

import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './infobox.css'
function Infobox({ info }){
  let hotimage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbObuFiO152lbvQv7fkyxKv9vp5m-CxSjwRfg-z8I05H5B733317HFxvQ7&s=10";
  let coldimage="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeIFjqCJCQoftIAzQQ6Ebwja9IodS4KVZvl4XX8qHOV9NwLTlDughukrg&s=10";

  let rainimage= "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUS6WBoXbbLmFM-AzTDl7_SJqC3iPSFgN0kCcHsa1BkiHvmF17DO3rVsd0&s=10";
return(<div className="infobox">
   
    <div className="card">
<Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>80?rainimage:info.temp>36?hotimage:coldimage}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
         <div> Temperature: {info.temp}°C</div>
         <div> Feels like: {info.feelslike}°C</div>
         <div> Humidity: {info.humidity}%</div>
         <div> Weather: {info.weather}</div>
         <div>In {info.city} the tempture is {info.temp} and weather is {info.weather}</div>
        </Typography>
      </CardContent>
      
    </Card></div>








</div>)










}
export default Infobox;