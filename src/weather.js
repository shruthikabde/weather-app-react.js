import './weather.css';
import {useState} from 'react';
import axios from 'axios';
function Weather(){
     const [city, setCity] = useState()
     const  [weather, setWeather] = useState()
     function handleChange(event){
          setCity(event.target.value)
     }
     let fetchweather=async()=>{
          try{
               let response =  await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${'f3fc3d94091edb1059e06051e92b26ca'}`)
              setWeather(response.data)
          }
          catch(error){
               console.log("cannot fetch the data")
          }
     }

       function handleweather(){
          fetchweather();
       }   
     
          
     

     return(
          <>
          <div className="container">
               <h1>Know weather</h1><br></br>
          <input type="text"  value={city} onChange={handleChange}></input><br>
          </br>
          <br></br>
          <button onClick={handleweather}>click</button>
          {/* <h4>place:{city}</h4> */}
               
               {weather && 
               
               <div >
                    <br></br>
                    <p> weather in:{weather.name}</p>
                              <p> 🌡️ Temp:{(weather.main.temp - 273.15).toFixed(2)}°C</p>
                    <p>💦Humidity:{weather.main.humidity}</p>
                    <p>Description:{weather.weather[0].description}</p>
               </div>
}
               </div>
               
               
          </>
     )
}
export default Weather