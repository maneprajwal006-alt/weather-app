import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './searchbox.css'
import {useState} from 'react'
function Search({updateWeatherData}){
    let URL="https://api.openweathermap.org/data/2.5/weather";
    let KEY="4e96b7cf85f888b448e89906f99434d8";

    let getinfo=async()=>{
      let response=  await fetch(`${URL}?q=${city}&appid=${KEY}&units=metric`);
      let data=await response.json();
      console.log(data);  
      let result={

        temp:data.main.temp,
        tempmin:data.main.temp_min,
        tempmax:data.main.temp_max,
        humidity:data.main.humidity,
        feelslike:data.main.feels_like,
weather:data.weather[0].description,
        city:data.name,
        country:data.sys.country
      }  
      console.log(result);
      return result;
    }
    let [city,setCity]=useState("");
    let handelchange=(e)=>{
setCity(e.target.value);
    };

    let handelSubmit=async(e)=>{
        e.preventDefault();
        console.log(city);
        setCity("");
       let newinfo=await getinfo();
       updateWeatherData(newinfo);
    };
return(

<div className="searchbox">
<form  onSubmit={handelSubmit}>

<TextField id="city" label="City Name" variant="outlined" required value={city} onChange={handelchange}/>
<br></br><br></br><br></br>
 <Button variant="contained" type="submit">SEARCH</Button>
 </form>

</div>)}
export default Search;