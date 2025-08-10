import React, { useEffect, useState } from 'react'
import './App.css'
import searchIcon from './assets/search.svg'
import snowIcon from './assets/snow.png'
import windIcon from './assets/wind.png'
import humidityIcon from './assets/img.png'
import clearIconM  from './assets/clearMor.png'
import clearIconN  from './assets/clearNig.png'
import cloudM  from './assets/fewCloMor.png'
import cloudN  from './assets/fewCloNig.png'
import scattered  from './assets/scatteredMor.png'
import brokenClo from './assets/brokenClo.png'
import showRain from "./assets/showerRain.png"
import RainM from "./assets/rainMon.png"
import RainN from "./assets/rainNig.png"
import thunder  from './assets/thunder.png'
import mist from './assets/mist.png'
import PropTypes from 'prop-types';





const WeatherDetails = ({ icon, temp, city, country, lat, log, humidity, wind }) => {
  return (
    <>
      <div className='image'>
        <img src={icon} width={100} alt="Image" />
      </div>
      <div className='temp'>{temp}°C</div>
      <div className='city'>{city}</div>
      <div className='country'>{country}</div>
      <div className="cord">
        <div>
          <span className="lat">latitude</span>
          <span>{lat}</span>
        </div>
        <div>
          <span className="log">longitude</span>
          <span>{log}</span>
        </div>
      </div>
      <div className="data-container">
        <div className='element'>
          <img src={humidityIcon}
            alt="humidityIcon"
            className='icon' />
          <div className='data'>
            <div className='humidity-precentage'> {humidity} </div>
            <div className="text">humidity</div>
          </div>

        </div>

        <div className='element'>
          <img src={windIcon}
            alt="WindIcon"
            className='icon' />
          <div className='data'>
            <div className='wind-precentage'> {wind} km/h </div>
            <div className="text">Wind speed</div>
          </div>

        </div>

      </div>
    </>
  )
}





const App = () => {
  let api_key = 'f63bde11a8c2614ea2f52de7e8bb5373'
  const [icon, setIcon] = useState();
  const [temp, setTemp] = useState(0);
  const [city, setCity] = useState("nagercoil")
  const [country, setCountry] = useState("IN")
  const [lat, setLat] = useState('0')
  const [log, setLog] = useState('0')
  const [humidity, setHumidity] = useState(0)
  const [wind, setWind] = useState(0)
  const [text,setText] = useState("nagercoil")
  const [cityNotFound,setCityNotFound] = useState(false)
  const [loading,setLoading] = useState(false)
  const [error , setError] = useState(null);

  



  const weather_Icon = {
    '01d':clearIconM,
    '01n':clearIconN,
    '02d':cloudM,
    '02n':cloudN,
    '03d':scattered,
    '03n':scattered,
    '04d':brokenClo,
    '04n':brokenClo,
    '09d':showRain,
    '09n':showRain,
    '10d':RainM,
    '10n':RainN,
    '11d':thunder,
    '11n':thunder,
    '13d':snowIcon,
    '13n':snowIcon,
    '50d':mist,
    '50n':mist,

  }



  const search = async () => {
   
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${api_key}`
    
    try{
      let response= await fetch(url);
      let data = await response.json()
      if(data.cod==="404"){
        console.error("City not found");
        setCityNotFound(true);
        setLoading(false)
        return;
        
      }
      setHumidity(data.main.humidity)
      setWind(data.wind.speed)
      setTemp((Math.floor(data.main.humidity)))
      setLat(data.coord.lat)
      setLog(data.coord.lon)
      setCity(data.name)
      setCountry(data.sys.country)
      const weatherIconCode = data.weather[0].icon;
      setIcon(weather_Icon[weatherIconCode])
      setCityNotFound(false);
      

      
      
      
      


    }
    catch(error){
      console.error("An error occurred:",error.message);
      setError('An error occurred while fetching data.')
      

    }
    finally{
      setLoading(false)
      
      
    }
  
  
  
  
  }

  const  handlecity = (e)=>{
        setText(e.target.value)
  }
  const handlKeyDown = (e)=>{
    if(e.key === 'Enter'){
      search();
    }

  }

  useEffect(function(){
    search();
  },[])


  return (
    <>
      <div className='container'>
        <div className='input-container'>
          <input type="text"
           className='cityInput'
            onChange={handlecity}
             placeholder='search City'
             value={text}
             onKeyDown={handlKeyDown} />

          <div className='search-icon' onClick={(e)=>{search()}}>
            <img src={searchIcon}
              alt="search-image"
              width={20} />
          </div>
        </div>
        {!loading && !cityNotFound && <WeatherDetails icon={icon} temp={temp} city={city} country={country} lat={lat} log={log} humidity={humidity} wind={wind} />}
        
        {loading && <div className='loading-message'>loading....</div>}
        {error && <div className='error-message'>{error} </div>}
        { cityNotFound && <div className='City-not-found'> City Not Found </div>}
        <p className='copyright'>
          Designed by <span>Devloper</span>
        </p>
      </div>
    </>
  )
}

export default App