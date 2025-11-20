const SearchBox = document.querySelector('#searchbox');
const SubmitBtn = document.querySelector('#btn');
const Datee = document.querySelector('#day');
const City = document.querySelector('#city');
const State=document.querySelector('#state')
const MainTemp = document.querySelector('#temprature');
const Atmospher = document.querySelector('#atmos');
const Feels = document.querySelector('#Feels');
const Logo = document.querySelector('#MainLogo');
const Time = document.querySelector('#Ctrtime');
const MainIcon = document.querySelector("#MainLogo")
const Temprature = document.querySelector("#Temp")
const Pressure = document.querySelector("#Pressure")
const Wind = document.querySelector("#Wind")
const Humidity = document.querySelector("#Humidity")
const Visibility = document.querySelector("#Visibility")
const SunRise = document.querySelector("#Rise")
const SunSet = document.querySelector("#Set")
const Day_atmos1 = document.querySelector("#Day_atmos1")
const Day_Date1 = document.querySelector("#Day1")
const Day_deg1 = document.querySelector("#Day_deg1")
const Day_icon1 = document.querySelector("#Day_icon1")
const Day_atmos2 = document.querySelector("#Day_atmos2")
const Day_Date2 = document.querySelector("#Day2")
const Day_deg2 = document.querySelector("#Day_deg2")
const Day_icon2 = document.querySelector("#Day_icon2")
const Day_atmos3 = document.querySelector("#Day_atmos3")
const Day_Date3 = document.querySelector("#Day3")
const Day_deg3 = document.querySelector("#Day_deg3")
const Day_icon3 = document.querySelector("#Day_icon3")
const Day_atmos4 = document.querySelector("#Day_atmos4")
const Day_Date4 = document.querySelector("#Day4")
const Day_deg4 = document.querySelector("#Day_deg4")
const Day_icon4 = document.querySelector("#Day_icon4")
const Day_atmos5 = document.querySelector("#Day_atmos5")
const Day_Date5 = document.querySelector("#Day5")
const Day_deg5 = document.querySelector("#Day_deg5")
const Day_icon5 = document.querySelector("#Day_icon5") 

const NotFound = document.querySelector('#NotFound');
const NotFoundOverlay = document.querySelector('#NotFoundOverlay');
const OkBtn = document.querySelector('#ok');

// Show the Not-Found page
function showNotFound() {
    NotFound.style.display = 'flex';
    NotFoundOverlay.style.display = 'block';
}

// Hide the Not-Found page
function hideNotFound() {
    NotFound.style.display = 'none';
    NotFoundOverlay.style.display = 'none';
}

// Add event listener to the "Ok" button
OkBtn.addEventListener('click', hideNotFound);

// Add event listener to the overlay to hide the Not-Found page when clicking outside
NotFoundOverlay.addEventListener('click', hideNotFound);

function convertUnixTimestamp(timestamp) {
    const dates = new Date(timestamp * 1000);
    const year = dates.getFullYear();
    const month = String(dates.getMonth() + 1).padStart(2, '0');
    const day = String(dates.getDate()).padStart(2, '0');
    const hours = String(dates.getHours()).padStart(2, '0');
    const minutes = String(dates.getMinutes()).padStart(2, '0');
    const seconds = String(dates.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}
function TodayDate(dates) {
    const MonthsList = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const Weeks = ["Sunday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Monday"]
     const Timedate = new Date(dates)
     const realdate = Timedate.getDate()
    const day = Timedate.getDay()
    const Months = Timedate.getMonth();
    // Time.innerText = `Current: ${Weeks[day - 1]} , ${dates}`
     return {Timedate,realdate,day,Months,MonthsList,Weeks};
} 
    const Description = [
        { Descr: "clear sky", code: "01", day: "./assets/sun.png", night: "./assets/Clear_Night.png" },
        { Descr: "few clouds", code: "02", day: "./assets/few-Clouds_Day.png", night: "./assets/cloudy-night.png" },
        { Descr: "scattered clouds", code: "03", day: "./assets/cloud.png", night: "./assets/cloudy-night.png" },
        { Descr: "broken clouds", code: "04", day: "./assets/clouds.png", night: "./assets/Dark_Cloud.png" },
        { Descr: "shower rain", code: "09", day: "./assets/few_Rain.png", night: "./assets/rain_Night.png" },
        { Descr: "rain", code: "10", day: "./assets/rain.png", night: "./assets/rain_Night.png" },
        { Descr: "thunderstorm", code: "11", day: "./assets/thunderstorm.png", night: "./assets/heavy-rain_Night.png" },
        { Descr: "snow", code: "13", day: "./assets/fog.png", night: "./assets/snow.png" },
        { Descr: "mist", code: "50", day: "./assets/mist.png", night: "./assets/mist.png" }
    ];
async function IconImages(Icon,attribute) { const DayNight = Icon.slice(0, 2); 
    Description.map((value) => { 
        if (value.code == DayNight) {
            if (Icon[2] === 'd') { 
                attribute.src=value.day; 
            } else if (Icon[2] === 'n') {
                attribute.src=value.night
            } else {
                attribute.src= './assets/sun.png'
            } }})}
async function WeatherData(Lat, Lon) {
    const data = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${Lat}&lon=${Lon}&appid=39e0d655e7bef424d50d7f2d3d63a388`);
    const Main = await data.json();
    IconImages(Main.weather[0].icon,MainIcon)
    const unixTimestamp = Main.dt;
    const SunRiseunix = Main.sys.sunrise;
    const SunSetunix = Main.sys.sunset;
    const SunRisetamp = convertUnixTimestamp(SunRiseunix);
    const Sunsetamp = convertUnixTimestamp(SunSetunix);
    const humanDate = convertUnixTimestamp(unixTimestamp);
    const MainDate=TodayDate(humanDate);
    const SunRiseTime=SunRisetamp.slice(10)
    const SunSetTime=Sunsetamp.slice(10)
    const Temp = Main.main.temp - 273.15;
    const Feel = Main.main.feels_like - 273.15;
    const wnd = Main.wind.speed * 3.6;
    Datee.innerText = `${MainDate.realdate} ${MainDate.MonthsList[MainDate.Months]}`
    Time.innerText=`Current: ${MainDate.Weeks[MainDate.day-1]}, ${MainDate.realdate} ${MainDate.MonthsList[MainDate.Months]} ${humanDate.slice(10)}`;
    SunRise.innerText = SunRiseTime;
    SunSet.innerText = SunSetTime;   
    MainTemp.innerText = `${Temp.toFixed(2)} `;
    Temprature.innerText = `${Temp.toFixed(2)} `;
    Atmospher.innerText = Main.weather[0].description;
    Feels.innerText = `Feels Like  ${Feel.toFixed(2)}`
    Pressure.innerText = `${Main.main.pressure}`
    Wind.innerText = `${wnd.toFixed(2)}`
    Humidity.innerText = `${Main.main.humidity}`
    Visibility.innerText = `${Main.visibility / 1000}`
}
async function Fivedays(Lat, Lon) {
    const data = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${Lat}&lon=${Lon}&appid=39e0d655e7bef424d50d7f2d3d63a388`);
    const Main = await data.json();
    Day_atmos1.innerText=Main.list[1].weather[0].description;
    Day_atmos2.innerText=Main.list[9].weather[0].description;
    Day_atmos3.innerText=Main.list[17].weather[0].description;
    Day_atmos4.innerText=Main.list[25].weather[0].description;
    Day_atmos5.innerText=Main.list[33].weather[0].description;
    const Date1=TodayDate(Main.list[1].dt_txt)
    const Date2=TodayDate(Main.list[9].dt_txt)
    const Date3=TodayDate(Main.list[17].dt_txt)
    const Date4=TodayDate(Main.list[25].dt_txt)
    const Date5=TodayDate(Main.list[33].dt_txt)
    Day_Date1.innerText=`${Date1.realdate} ${Date1.MonthsList[Date1.Months]}`
    Day_Date2.innerText=`${Date2.realdate} ${Date2.MonthsList[Date2.Months]}`
    Day_Date3.innerText=`${Date3.realdate} ${Date3.MonthsList[Date3.Months]}`
    Day_Date4.innerText=`${Date4.realdate} ${Date4.MonthsList[Date4.Months]}`
    Day_Date5.innerText=`${Date5.realdate} ${Date5.MonthsList[Date5.Months]}`
    Day_atmos1.innerText=Main.list[1].weather[0].description;
    Day_atmos2.innerText=Main.list[9].weather[0].description;
    Day_atmos3.innerText=Main.list[17].weather[0].description;
    Day_atmos4.innerText=Main.list[25].weather[0].description;
    Day_atmos5.innerText=Main.list[33].weather[0].description;
    Day_deg1.innerText=(Main.list[1].main.temp-273.15).toFixed(2);
    Day_deg2.innerText=(Main.list[9].main.temp-273.15).toFixed(2);
    Day_deg3.innerText=(Main.list[17].main.temp-273.15).toFixed(2);
    Day_deg4.innerText=(Main.list[25].main.temp-273.15).toFixed(2);
    Day_deg5.innerText=(Main.list[33].main.temp-273.15).toFixed(2);

    IconImages(Main.list[1].weather[0].icon,Day_icon1)
    IconImages(Main.list[9].weather[0].icon,Day_icon2)
    IconImages(Main.list[17].weather[0].icon,Day_icon3)
    IconImages(Main.list[25].weather[0].icon,Day_icon4)
    IconImages(Main.list[33].weather[0].icon,Day_icon5)
    
}

async function GetLocation() {
    try {
        const searchValue = SearchBox.value.trim();
        if (!searchValue) {
            showNotFound();
            return;
        }

        const data = await fetch(`http://api.openweathermap.org/geo/1.0/direct?q=${searchValue}&appid=39e0d655e7bef424d50d7f2d3d63a388`);
        const maindata = await data.json();

        if (!maindata || maindata.length === 0) {
            showNotFound();
            return;
        }

        hideNotFound();
        WeatherData(maindata[0].lat, maindata[0].lon);
        Fivedays(maindata[0].lat, maindata[0].lon);
        City.innerText = `${maindata[0].name},`;
        State.innerText = maindata[0].state || '';

    } catch (error) {
        console.error('Error fetching location:', error);
        showNotFound();
    }
}

SearchBox.addEventListener('keypress', (value)=>{
    if (value.key === 'Enter') {
        value.preventDefault(); 
        GetLocation();
      }
});
SubmitBtn.addEventListener('click', GetLocation);
window.addEventListener('load', GetLocation)