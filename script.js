

const weatherForm = document.querySelector('.weatherForm');
const cityInput = document.querySelector('.cityInput');
const card = document.querySelector('.card');
const apiKey = "93c4d164f05c5ad561eaa4679410f1cc";

weatherForm.addEventListener("submit", async event => {
        event.preventDefault();

        const city = cityInput.value;

        if(city){

         try{
                const weatherData = await getWeatherData(city);
                displayWeatherInfo(weatherData);
         }       
         catch(error){
                console.error(error);
                displayError(error)
        }
        }
        else{
                displayError("Please Enter a city")
        }
   

       
});

async function getWeatherData(city) {
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
        const response = await fetch(apiUrl);
 
        if (!response.ok) {
                throw new Error("City not found. Please try again.");
        }      
        return await response.json();
}

function displayWeatherInfo(data){
        
        const {name: city,
                 main: {temp, humidity},
                 weather: [{description, id}]} = data;
        

        card.textContent = "";
        card.style.display = "flex";

        const cityDisplay = document.createElement("h1");
        cityDisplay.textContent = city;
        card.appendChild(cityDisplay);

        const tempDisplay = document.createElement("p");
        tempDisplay.textContent = `${(temp - 273.15).toFixed(1)}°C`;
        card.appendChild(tempDisplay);

        const humidityDisplay = document.createElement("p");
        humidityDisplay.textContent = `Humidity: ${humidity}%`;
        card.appendChild(humidityDisplay);

        const descDisplay = document.createElement("p");
        descDisplay.textContent = description;
        card.appendChild(descDisplay);

        const weatherEmoji = getWeatherEmoji(id);
        const emojiDisplay = document.createElement("p");
        emojiDisplay.textContent = weatherEmoji;
        card.appendChild(emojiDisplay);
}

function getWeatherEmoji(weatherId){
        if(weatherId >= 200 && weatherId < 300){
                return "⛈️";
        }       
        else if(weatherId >= 300 && weatherId < 500){   
                return "🌧️";
        }
        else if(weatherId >= 500 && weatherId < 600){   
                return "🌦️";
        }
        else if(weatherId >= 600 && weatherId < 700){   
                return "❄️";
        }
        else if(weatherId >= 700 && weatherId < 800){   
                return "🌫️";
        }
        else if(weatherId === 800){   
                return "☀️";
        }
        else{
                return "❓";
        }
}
function displayError(message){
        const errorDisplay = document.createElement("p");
        errorDisplay.textContent = message;
        errorDisplay.classList.add('errorDisplay');


        card.textContent = "";
        card.style.display = "flex";
        card.appendChild(errorDisplay)
}