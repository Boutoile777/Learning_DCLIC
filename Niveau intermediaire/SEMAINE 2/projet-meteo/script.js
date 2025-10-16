document.getElementById('getLocation').addEventListener('click', () => {
    if (navigator.geolocation) {
        showLoader(true);
        navigator.geolocation.getCurrentPosition(success, error);
    } else {
        document.getElementById('status').innerText = "Géolocalisation non supportée.";
    }
});

document.getElementById('showLast').addEventListener('click', () => {
    const lastData = localStorage.getItem('lastWeather');
    if (lastData) {
        afficherMeteo(JSON.parse(lastData), false);
    } else {
        alert("Aucune donnée enregistrée !");
    }
});

document.getElementById('toggleTheme').addEventListener('click', () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
});

window.onload = () => {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
    afficherHistorique();
};

function success(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    // API météo gratuite Open-Meteo
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m`)
        .then(res => res.json())
        .then(data => {
            const weatherData = {
                ville: `Lat: ${lat.toFixed(2)}, Lon: ${lon.toFixed(2)}`,
                temp: data.current_weather.temperature,
                desc: "Température actuelle",
                previsions: data.hourly.temperature_2m.slice(0, 6)
            };
            afficherMeteo(weatherData, true);
            showLoader(false);
        })
        .catch(() => {
            document.getElementById('status').innerText = "Erreur lors de la récupération des données météo.";
            showLoader(false);
        });
}

function error() {
    document.getElementById('status').innerText = "Impossible d'obtenir la localisation.";
    showLoader(false);
}

function afficherMeteo(data, save) {
    document.getElementById("weatherCard").classList.remove("hidden");
    document.getElementById("city").innerText = data.ville;
    document.getElementById("description").innerText = data.desc;
    document.getElementById("temperature").innerText = `${data.temp} °C`;

    dessinerGraphique(data.previsions);

    if (save) {
        localStorage.setItem('lastWeather', JSON.stringify(data));
        sauvegarderHistorique(data);
    }
}

function dessinerGraphique(temperatures) {
    const canvas = document.getElementById('weatherChart');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "yellow";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(0, canvas.height - temperatures[0] * 5);

    temperatures.forEach((temp, index) => {
        ctx.lineTo(index * 60, canvas.height - temp * 5);
        ctx.arc(index * 60, canvas.height - temp * 5, 3, 0, Math.PI * 2);
    });

    ctx.stroke();
}

function sauvegarderHistorique(prevision) {
    let historique = JSON.parse(localStorage.getItem('historiqueMeteo')) || [];
    historique.unshift(prevision);
    historique = historique.slice(0, 3);
    localStorage.setItem('historiqueMeteo', JSON.stringify(historique));
    afficherHistorique();
}

function afficherHistorique() {
    const historique = JSON.parse(localStorage.getItem('historiqueMeteo')) || [];
    const list = document.getElementById("historyList");
    const section = document.getElementById("historySection");

    if (historique.length > 0) {
        section.classList.remove("hidden");
        list.innerHTML = "";
        historique.forEach(item => {
            const li = document.createElement("li");
            li.textContent = `${item.ville} - ${item.temp}°C`;
            list.appendChild(li);
        });
    }
}

function showLoader(show) {
    document.getElementById("loader").classList.toggle("hidden", !show);
}
