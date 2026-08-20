const container = document.querySelector("body");
const searchCity = document.querySelector(".searchCity");
const weatherSearch = document.querySelector(".weatherSearch");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");
const sunriseTimes = document.querySelector(".sunrise");
const sunsetTimes = document.querySelector(".sunset");
const locationName = document.querySelector(".location");
const currentDate = document.querySelector(".date");
const currentTime = document.querySelector(".time");
const feelLike = document.querySelector(".feelLike");
const humidity = document.querySelector(".humidity");
const winds = document.querySelector(".wind");
const pressure = document.querySelector(".pressure");
let city = "gujarat";

const changeBackground = (weather) => {
  if(weather === "rain"){
   container.style.backgroundImage = "url('rain.jpeg')";
  }
  else if(weather === "cloud") {
    container.style.backgroundImage = "url('clody.jpeg')";
  }
  else if(weather === "clear"){
    container.style.backgroundImage = "url('clean.jpeg')";
  }
}


const curTemp = (temp) => {
    let currentTemp = temp - 273.15;
    return currentTemp; 
}

const getSunriseTime = (time) => {
    const date = new Date((time * 1000));
    options = {
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
    };
    return new Intl.DateTimeFormat("en-US", options).format(date);
}

const getSunsetTime = (time) => {
    const date = new Date((time * 1000));
    options = {
        hour: "numeric",
        minute: "numeric",
        second: "numeric",
    };
    return new Intl.DateTimeFormat("en-US", options).format(date);
}


const getCountry = (data) => {
    const regionNamesInEnglish = new Intl.DisplayNames(["en"], { type: "region" });
    return regionNamesInEnglish.of(data);
}

const getcurrDate = (dt) => {
    const date = new Date (dt * 1000);
options = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
};
const dateTimeFormat3 = new Intl.DateTimeFormat("en-US", options);
return dateTimeFormat3.format(date);
}


// const getCurrTime = (time) => {
//     const date = new Date((time * 1000));
//     options = {
//         hour: "numeric",
//         minute: "numeric",
//         second: "numeric",
//     };
//     return  new Intl.DateTimeFormat("en-US", options).format(date);
// }
// const changeCurTime = (dt) => {
//      const changeTime = setInterval( () => {
//             getCurrTime(dt) ;
//         },1000)

//        return changeTime;
// }
// console.log(changeCurTime);
const getCountryTime = (offsetInSecond) => {
    const utcDate = new Date();
    const targetTimeMs = utcDate.getTime() + (utcDate.getTimezoneOffset() * 60000) + (offsetInSecond * 1000);
    const targetDate = new Date(targetTimeMs);
  option = {
    timeStyle: "medium",
    dateStyle: "long",
  };
  Intl.supportedValuesOf('timeZone');
   return  new Intl.DateTimeFormat("en-US", options).format(targetDate);
//   return new Intl.DateTimeFormat('en-US', option).format(new Date());
}
weatherSearch.addEventListener("submit", function(e) {
    e.preventDefault();
    console.log(searchCity.value);
    city = searchCity.value;
    cityData();
    changeBackground();
    
    searchCity.value = "";
})

// console.log(apiUrl)
const cityData = () => {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=c2443fd465fd76c86f517573a2edceda`;
    fetch(apiUrl, {
        headers: {
            Accept: "Application/json",
        },
    })
        .then((res) => {
            console.log(res);
            return res.json();
        })
        .then((data) => {
            console.log(data);
            const { main, sys, name, weather, wind, dt, timezone } = data;
            temperature.innerHTML = `${curTemp(main.temp).toFixed(2)}&deg;C`;
            description.innerHTML = weather[0].description;
            sunriseTimes.innerHTML = getSunriseTime(sys.sunrise);
            sunsetTimes.innerHTML = getSunsetTime(sys.sunset);
            locationName.innerHTML = `${name}, ${getCountry(sys.country)}`;
            currentTime.innerHTML = getCountryTime(timezone);
            currentDate.innerHTML = getcurrDate(dt);
            feelLike.innerHTML = `${main.feels_like}&deg;`;
            humidity.innerHTML = `${main.humidity}%`;
            winds.innerHTML = `${wind.speed} m/s`;
            pressure.innerHTML = `${main.pressure} hPa`;
        })
        .catch((error) => {
            console.log(error);
        })
}

document.body.addEventListener("load", cityData());