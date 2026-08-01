var dateSelectionForInput = document.getElementById("apod-date-input");
var dateSelectionForApodDate = document.getElementById("apod-date");
var dateDetail = document.getElementById("apod-date-input-label");
var loadDateBtn = document.getElementById("load-date-btn");
var response;
var data;
var launchResponse;
var launchData;
var planetsResponse;
var planetsData;
var dateSelectedForInput;
var imageSelectedForApodImage = document.getElementById("apod-image");
var titleSelectedForApodTitle = document.getElementById("apod-title");
var apodDateDetail = document.getElementById("apod-date-detail");
var apodExplanation = document.getElementById("apod-explanation");
var apodDateInfo = document.getElementById("apod-date-info");
var sections = document.getElementById("sections");
var todayInSpaceSection = document.getElementById("today-in-space");
var launchesSection = document.getElementById("launches");
var planetsSection = document.getElementById("planets");
var planetCards = document.querySelectorAll(".planet-card");
var planetImage = document.getElementById("planet-detail-image");
var planetName = document.getElementById("planet-detail-name");
var planetDescription = document.getElementById("planet-detail-description");
var planetDistance = document.getElementById("planet-distance");
var planetRadius = document.getElementById("planet-radius");
var planetMass = document.getElementById("planet-mass");
var planetDensity = document.getElementById("planet-density");
var planetOrbitPeriod = document.getElementById("planet-orbital-period");
var planetRotationPeriod = document.getElementById("planet-rotation");
var planetMoons = document.getElementById("planet-moons");
var planetGravity = document.getElementById("planet-gravity");
var planetDiscoverer = document.getElementById("planet-discoverer");
var planetDiscoveryDate = document.getElementById("planet-discovery-date");
var planetBodyType = document.getElementById("planet-body-type");
var planetVolume = document.getElementById("planet-volume");
var planetPerhielion = document.getElementById("planet-perihelion");
var planetAphelion = document.getElementById("planet-aphelion");
var planetInclination = document.getElementById("planet-inclination");
var planetEccentricity = document.getElementById("planet-eccentricity");
var planetAxialTilt = document.getElementById("planet-axial-tilt");
var planetTemperature = document.getElementById("planet-temp");
var planetEscapeVelocity = document.getElementById("planet-escape");
var box1 = "";
var box2 = "";
var launchTime = "";


planetCards.forEach(function (card) {
    var planetId = card.dataset.planetId;
    card.addEventListener("click", function () {
        console.log("Clicked:", planetId);
        displayPlanets(planetId); 
    });
});


function displayPlanets(planetId) {
    var planet = planetsData.bodies.find(function (p) {
        return p.englishName.toLowerCase() === planetId.toLowerCase();
    });
    planetImage.src = planet.image;
    planetImage.alt = planet.englishName;
    planetName.textContent = planet.englishName;
    planetDescription.textContent = planet.description;
    planetDistance.textContent = (planet.semimajorAxis / 1000000).toFixed(1) + " M km";
    planetRadius.textContent = planet.meanRadius.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 2 }) + " km";
    planetMass.textContent = planet.mass.massValue + ` x 10^${planet.mass.massExponent} kg`;
    planetDensity.textContent = planet.density + " g/cm³";
    planetOrbitPeriod.textContent = planet.sideralOrbit + " days";
    planetRotationPeriod.textContent = planet.sideralRotation + " hours";
    planetMoons.textContent = planet.moons && planet.moons.length > 0 ? planet.moons.length : "No moons";
    planetGravity.textContent = planet.gravity + " m/s²";
    planetDiscoverer.textContent = planet.discoveredBy ? planet.discoveredBy : "Known since antiquity";
    planetDiscoveryDate.textContent = planet.discoveryDate ? planet.discoveryDate : "Ancient";
    planetBodyType.textContent = planet.bodyType;
    planetVolume.textContent = planet.vol.volExponent + ` x 10^${planet.vol.volExponent} km³`;
    planetPerhielion.textContent = (planet.perihelion / 1000000).toFixed(1) + " M km";
    planetAphelion.textContent = (planet.aphelion / 1000000).toFixed(1) + " M km";
    planetInclination.textContent = planet.inclination + " degrees";
    planetEccentricity.textContent = planet.eccentricity;
    planetAxialTilt.textContent = planet.axialTilt + " degrees";
    planetTemperature.textContent = planet.avgTemp + " °C";
    planetEscapeVelocity.textContent = planet.escape + " m/s";
}

async function getData(Date) {
    response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=AJbwOCXHT1KzsJv0Oh2SKyg41O8PlzuMad8E1bnM&date=${Date}`);
    data = await response.json();
    console.log(data);
}
async function getLaunchData() {
    launchResponse = await fetch(`https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`);
    launchData = await launchResponse.json();
    console.log(launchData);
    displayLaunches();
}
async function getPlanetsData() {
    planetsResponse = await fetch(`https://solar-system-opendata-proxy.vercel.app/api/planets`);
    planetsData = await planetsResponse.json();
    console.log(planetsData);
}

function getTodayDateString() {
    var today = new Date();
    return today.toISOString().split("T")[0]; // "2026-08-01"
}

function getFeaturedLaunch() {
    var todayStr = getTodayDateString();
    return launchData.results.find(function (launch) {
        return launch.net.startsWith(todayStr);
    });
}


function displayLaunches() {
    box1 = "";
    launchData.results.forEach(function (launch) {
        box1 += `
        <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
                <i class="fas fa-space-shuttle text-5xl text-slate-700"></i>
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    Go
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${launch.name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${launch.launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launch.window_end}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">
                    ${launchTime = new Date(launch.net).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: false,
                        timeZone: 'UTC'})}
                    </span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launch.rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${launch.pad.location.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>
        `;
    });

var featuredLaunch = getFeaturedLaunch();


    if (featuredLaunch) {
    var launchDate = new Date(featuredLaunch.net).toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    });
    var launchTimeUTC = new Date(featuredLaunch.net).toLocaleTimeString('en-US', {
        hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC'
    });
    box2 = `
        <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
          <div class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
            <div class="flex flex-col justify-between">
              <div>
                <div class="flex items-center gap-3 mb-4">
                  <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                    <i class="fas fa-star"></i>
                    Featured Launch
                  </span>
                  <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                    ${featuredLaunch.status.abbrev}
                  </span>
                </div>
                <h3 class="text-3xl font-bold mb-3 leading-tight">
                  ${featuredLaunch.name}
                </h3>
                <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                  <div class="flex items-center gap-2">
                    <i class="fas fa-building"></i>
                    <span>${featuredLaunch.launch_service_provider.name}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <i class="fas fa-rocket"></i>
                    <span>${featuredLaunch.rocket.configuration.name}</span>
                  </div>
                </div>
                <div class="grid xl:grid-cols-2 gap-4 mb-6">
                  <div class="bg-slate-900/50 rounded-xl p-4">
                    <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                      <i class="fas fa-calendar"></i>
                      Launch Date
                    </p>
                    <p class="font-semibold">${launchDate}</p>
                  </div>
                  <div class="bg-slate-900/50 rounded-xl p-4">
                    <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                      <i class="fas fa-clock"></i>
                      Launch Time
                    </p>
                    <p class="font-semibold">${launchTimeUTC} UTC</p>
                  </div>
                  <div class="bg-slate-900/50 rounded-xl p-4">
                    <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                      <i class="fas fa-map-marker-alt"></i>
                      Location
                    </p>
                    <p class="font-semibold text-sm">${featuredLaunch.pad.name}</p>
                  </div>
                  <div class="bg-slate-900/50 rounded-xl p-4">
                    <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                      <i class="fas fa-satellite"></i>
                      Mission Type
                    </p>
                    <p class="font-semibold">${featuredLaunch.mission.type}</p>
                  </div>
                </div>
                <p class="text-slate-300 leading-relaxed mb-6">
                  ${featuredLaunch.mission.description}
                </p>
              </div>
              <div class="flex flex-col md:flex-row gap-3">
                <button class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                  <i class="fas fa-info-circle"></i>
                  View Full Details
                </button>
                <div class="icons self-end md:self-center">
                  <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                    <i class="far fa-heart"></i>
                  </button>
                  <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                    <i class="fas fa-bell"></i>
                  </button>
                </div>
              </div>
            </div>
            <div class="relative">
              <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                <img src="${featuredLaunch.image.image_url}" alt="${featuredLaunch.name}" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
    `;
} else {
    box2 = `<p class="text-slate-400 text-center py-8">No launch scheduled for today.</p>`;
}
    document.getElementById("launches-grid").innerHTML = box1;
    document.getElementById("featured-launch").innerHTML = box2;
}



function printDateOnDiv() {
    dateSelectionForInput.addEventListener("change", async function () {
        await getPlanetsData();
        dateSelectedForInput = dateSelectionForInput.value;
        dateDetail.innerHTML = `${(dateSelectionForInput.value).toString()}`;
    });
}

function getTodayDateString() {
    var today = new Date();
    return today.toISOString().split("T")[0]; // "YYYY-MM-DD"
}

async function initApod() {
    var todayStr = getTodayDateString();
    dateSelectionForInput.value = todayStr; // optional: reflect it in the input too
    dateDetail.innerHTML = todayStr;
    await getData(todayStr);
}


getLaunchData()
initApod(); 
printDateOnDiv();
getPlanetsData();


loadDateBtn.addEventListener("click", async function () {
    await getData(dateSelectionForInput.value);
    dateSelectionForApodDate.innerHTML = `${'Astronomy Picture of the Day - ' + dateSelectionForInput.value}`;
    imageSelectedForApodImage.src = data.url;
    titleSelectedForApodTitle.innerHTML = `${data.title}`;
    apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
    apodExplanation.innerHTML = `${data.explanation}`;
    apodDateInfo.innerHTML = `<i class="far fa-clock mr-2"></i>${data.date}`;
});

var navLinks = document.querySelectorAll(".nav-link");
var appSections = document.querySelectorAll(".app-section");

navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        var clickedLink = event.currentTarget; 
        var targetId = clickedLink.dataset.section;

        appSections.forEach(function (section) {
            section.classList.toggle("hidden", section.dataset.section !== targetId);
        });

        navLinks.forEach(function (l) {
            l.classList.remove("bg-blue-500/10", "text-blue-400");
            l.classList.add("text-slate-300");
        });
        clickedLink.classList.add("bg-blue-500/10", "text-blue-400");
        clickedLink.classList.remove("text-slate-300");
    });
});