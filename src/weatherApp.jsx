
import Search from './search.jsx'
import Infobox from "./infobox.jsx"
import { useState } from "react";
function WeatherApp(){

    const [weatherData, setWeatherData] = useState({

                city: "Kāgal",
country: "IN",
feelslike: 23.51,
humidity: 40,
temp: 24.01,
tempmax: 24.01,
tempmin: 24.01,
weather: "overcast clouds"
    });
    let updateWeatherData=(newinfo)=>{
        setWeatherData(newinfo);
    }
return(

<div style={{ textAlign: "center" }}>
<h1>Weather App</h1><br></br><br></br>
<Search updateWeatherData={updateWeatherData}/>
 <Infobox info={weatherData}/>








</div>

)}




export default WeatherApp;