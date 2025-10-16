let btn = document.querySelector(".darkMode");
let web=document.querySelector("body");
let card=document.querySelector(".card");
let temperature= document.querySelector(".lowerbox")
const apikey="9c269f081e6ebfcb8f9716d2600a95d6";
let searchBox= document.querySelector(".inputcity");
let searchBtn= document.querySelector(".btn");




async function checkweather(city) {
    const weatherApi=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`
    const response=await fetch(weatherApi);
    let data = await response.json();  
    console.log(data);
    temperature.textContent=Math.round(data.main.temp)+"°";
    document.querySelector(".city").textContent=data.name
     document.querySelector(".feel").textContent=Math.round(data.main.feels_like)+"°";
    document.querySelector(".chanceofrain").textContent=data.main.humidity+"%"
     document.querySelector(".windspeed").textContent=data.wind.speed+"km/h"

     if(data.weather[0].main=="Clouds"){
        document.querySelector(".rightsideToday").textContent="⛅"
     }
     else if(data.weather[0].main=="Clear"){
        document.querySelector(".rightsideToday").textContent="🌞"
     }
     else if(data.weather[0].main=="Rain"){
        document.querySelector(".rightsideToday").textContent="🌧️"
     }
     else if(data.weather[0].main=="Drizzle"){
        document.querySelector(".rightsideToday").textContent="🌦️"
    }
     else if(data.weather[0].main=="Mist"){
        document.querySelector(".rightsideToday").textContent="🌫️"
     }
}
window.addEventListener("load", () => {
  checkweather("Dhaka");
  
});

searchBtn.addEventListener("click",()=>{
   
    checkweather( searchBox.value);
})

searchBox.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    event.preventDefault(); 
    checkweather(searchBox.value);
    
  }
});

let msg=true;
btn.addEventListener("click",()=>{
    if(msg===true){
            web.style.background="linear-gradient(135deg, #0f172a, #1e293b)";
            msg=false;
        document.querySelector(".modecngtext").textContent="Light Mode"
        document.querySelector(".cngcolor").style.backgroundColor="white"
    }
      else{
        web.style.background="linear-gradient(135deg, #83a4d4 0%, #b6fbff 100%)";
        msg=true;
        document.querySelector(".modecngtext").textContent="Dark Mode"
        document.querySelector(".cngcolor").style.backgroundColor="yellow"
    }
})