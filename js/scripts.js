//references to html elements
const parentTag = document.querySelector('#weatherCard')


// writing a default zipcode
let zip = localStorage.getItem('myZipcode')
if (zip == null) {
    let defaultZip = 90210 
    localStorage.setItem('myZipcode', defaultZip)
    zip = defaultZip
}// end of if statement




console.log(zip)
// setting path to api on weather
const myKey = "cca38e9106dbdae00c96836892ff7a9d"
const myPath = `https://api.openweathermap.org/data/2.5/weather?zip=${zip},us&appid=${myKey}&units=imperial`;

//fetch the remote JSON dta for current weather
fetch(myPath)
.then(response => response.json())
.then((data) => {
    //console.log(data);
    displayWeather(data)
})

//function that displays current weather
function displayWeather(weatherResults){
    console.log(weatherResults)
    const temp = weatherResults.main.temp
const condition = weatherResults.weather[0].main.toLowerCase()

if (condition.includes('rain')) {
    document.body.style.background = 'linear-gradient(to top, #4b79a1, #283e51)'
} 
else if (condition.includes('snow')) {
    document.body.style.background = 'linear-gradient(to top, #e6dada, #274046)'
} 
else {
    // fallback to temperature colors
    if (temp >= 85) {
        document.body.style.background = 'linear-gradient(to top, #ff512f, #dd2476)'
    } 
    else if (temp >= 70) {
        document.body.style.background = 'linear-gradient(to top, #f7971e, #ffd200)'
    } 
    else if (temp >= 50) {
        document.body.style.background = 'linear-gradient(to top, #56ccf2, #2f80ed)'
    } 
    else if (temp >= 32) {
        document.body.style.background = 'linear-gradient(to top, #83a4d4, #b6fbff)'
    } 
    else {
        document.body.style.background = 'linear-gradient(to top, #e0eafc, #cfdef3)'
    }
}
    console.log(weatherResults.weather[0].icon)
    //current town name
    const townName = document.querySelector('#town')
    townName.textContent = `Weather for ${weatherResults.name}`

    //curent date
    const currentDate = document.createElement('p')
    currentDate.className = 'Date'
    const d = new Date()
    currentDate.textContent = d.toDateString()
    parentTag.appendChild(currentDate)
    //current temperature
    const currentTemp = document.createElement('p')
    currentTemp.className = 'Temperature'
    currentTemp.textContent = `${Math.round(weatherResults.main.temp)}°`
    parentTag.appendChild(currentTemp)

    //current icon
    const weatherIcon = document.createElement('img')
    weatherIcon.src = `https://openweathermap.org/img/w/${weatherResults.weather[0].icon}.png`
    weatherIcon.alt = weatherResults.weather[0].description
    parentTag.appendChild(weatherIcon)
    
    //feels like temperature
    const feelsLikeTemp = document.createElement('p')
    feelsLikeTemp.className = 'FeelsLike'
    feelsLikeTemp.textContent = `Feels Like: ${weatherResults.main.feels_like} °F`
    parentTag.appendChild(feelsLikeTemp)
    //humidity
    const humidity = document.createElement('p')
    humidity.className = 'Humidity'
    humidity.textContent = `Humidity: ${weatherResults.main.humidity}%`
    parentTag.appendChild(humidity)
    //wind speed
    const windSpeed = document.createElement('p')
    windSpeed.className = 'WindSpeed'
    windSpeed.textContent = `Wind Speed: ${weatherResults.wind.speed} mph`
    parentTag.appendChild(windSpeed)
    //current weather description
    const weatherDescription = document.createElement('p')
    weatherDescription.className = 'WeatherDescription'
    weatherDescription.textContent = `Current Conditions: ${weatherResults.weather[0].description}`
    parentTag.appendChild(weatherDescription)
    //sinrise and sunset 
    const sunrise = document.createElement('p')
    sunrise.className = 'Sunrise'
    const sunriseTime = new Date(weatherResults.sys.sunrise * 1000)
    sunrise.textContent = `Sunrise: ${sunriseTime.toLocaleTimeString()}`
    parentTag.appendChild(sunrise)

    const sunset = document.createElement('p')
    sunset.className = 'Sunset'
    const sunsetTime = new Date(weatherResults.sys.sunset * 1000)
    sunset.textContent = `Sunset: ${sunsetTime.toLocaleTimeString()}`
    parentTag.appendChild(sunset)


}


//ask for a new zipcode
const theModalBox = document.querySelector('aside')
const theSettings = document.querySelector('#settings')
theSettings.addEventListener('click', () => {
    theModalBox.classList.toggle('show')
})

//set new zip
const myButton = document.querySelector('#applyZip')
myButton.addEventListener('click', () => {
    console.log('button clicked')
    theModalBox.className = ''
    let theZipCode = document.querySelector('#newZip').value
    if (theZipCode.length === 5) {
    localStorage.setItem('myZipcode', theZipCode)
    }
    window.location.reload()
})

//data validation for zipcode input
myInput = document.querySelector('#newZip')
myInput.addEventListener('input', () => {
    myInput.value = myInput.value.slice(0, 5)
})