// const url = 'https://weather-api138.p.rapidapi.com/weather?city_name='+city;
const options = {
	method: 'GET',
	headers: {
		'X-RapidAPI-Key': 'e163495e9cmsh24c8a498157b34bp1650abjsn73e617b7ff42',
		'X-RapidAPI-Host': 'weather-api138.p.rapidapi.com'
	}
};
const getWeather = (city) => {
	cityname.innerHTML =city
	fetch('https://weather-api138.p.rapidapi.com/weather?city_name='+city, options)
	.then(response => response.json())
	.then((response) => {
		console.log(response)

		temp.innerHTML =(response.main.temp-273)
		temp2.innerHTML = response.main.temp-273
		feels_like.innerHTML = response.main.feels_like-273
		temp_min.innerHTML = response.main.temp_min-273
		temp_max.innerHTML = response.main.temp_max-273
		pressure.innerHTML = response.main.pressure
		humidity.innerHTML = response.main.humidity 
		humidity2.innerHTML = response.main.humidity 
		sunrise.innerHTML = response.sys.sunrise
		sunset.innerHTML = response.sys.sunset
		speed.innerHTML = response.wind.speed
		speed2.innerHTML = response.wind.speed
		deg.innerHTML = response.wind.deg-273
	})
	.catch(err => console.error(err));
}

submit.addEventListener("click",(e)=>{
	e.preventDefault();
	getWeather(city.value);
})

getWeather("Delhi")