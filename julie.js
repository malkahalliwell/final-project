let interestedPlaces = [];

function markInterested(place) {
    interestedPlaces.push(place);
}

function toggleInterested(place, buttonId) {
    let button = document.getElementById(buttonId);
    if (button.innerHTML === "☆") {
        button.innerHTML = "★";
        interestedPlaces.push(place);
    } else {
        button.innerHTML = "☆";

        let newList = [];
        for (let i = 0; i < interestedPlaces.length; i++) {
            if (interestedPlaces[i] !== place) {
                newList.push(interestedPlaces[i]);
                }
            }
        interestedPlaces = newList;
        }
    }

function showInterested() {

    if (interestedPlaces.length === 0) {
        document.getElementById("interestedList").innerHTML = "No interested places.";
        return;
    }
    let list = "";
    for (let i = 0; i < interestedPlaces.length; i++) {
        list += interestedPlaces[i] + "<br>";
    }
    document.getElementById("interestedList").innerHTML = list;
}

function surpriseMe() {
    let places = [
        "Pulpit Rock",
        "Trolltunga",
        "Lofoten Islands",
        "The Atlantic Road",
        "Kjeragbolten",
        "Hardangervidda National Park",
        "Oslo Opera House",
        "Viking Ship Museum",
        "Akershus Fortress",
        "Nidaros Cathedral",
        "The Nobel Peace Center",
        "The Royal Palace",
        "The Vigeland Sculpture Park",
        "Runde Island",
        "Jotunheimen National Park",
        "Dovrefjell National Park",
        "Rondane National Park",
        "Aurlandsdalen Valley",
        "The Kon-Tiki Museum",
        "The Fram Museum",
        "The Norweigan Folk Museum",
        "The Rock Art of Alta",
        "The Sami Parliament",
        "The KODE Art Museums",
        "The Lillehammer Olympic Park",
        "The Oil Museum",
        "Heddal Stave Church",
        "The Holmenkollen Ski Jump",
        "The Norwegian Fjord Horse Center",
        "The Telemark Canal",
        "The Arctic Wildlife Center",
        "Dronningstien",
        "Lindesnes Lighthouse",
        "Haukland Beach",
        "The Jostedalsbreen Glacier", 
        "Folgefonna Glacier",
        "Runde Bird Sanctuary",
        "The Stegastien Viewpoint",
        "The Vega Archipelago",
        "Rago National Park",
        "The Arctic Circle Center",
        "Utsira Island"
    ]

    let links = [
        "https://preikestolen365.com/",
        "https://www.trolltunga.com/en",
        "https://visitlofoten.com/en/",
        "https://www.theatlanticroad.com/",
        "https://kjerag.info/",
        "https://hardangervidda.com/en/",
        "https://www.operaen.no/en/about-us-oslo-operahouse/about-the-oslo-opera-house/",
        "https://www.vikingtidsmuseet.no/english/",
        "https://akershus-fortress.com/",
        "https://www.nidarosdomen.no/en",
        "https://www.nobelpeacecenter.org/en",
        "https://www.royalcourt.no/the-royal-residences/the-royal-palace",
        "https://www.vigeland.museum.no/en/vigelandpark",
        "https://rundebirdisland.guide/runde-island/",
        "https://jotunheimen.com/",
        "https://dovrefjell-sunndalsfjella.no/en/#:~:text=Dovrefjell-Sunndalsfjella%20National%20Park%20is%20the%20realm%20of%20wild,of%20M%C3%B8re%20og%20Romsdal%2C%20Innlandet%20and%20Tr%C3%B8ndelag%20intersect.",
        "https://www.nasjonalparkriket.no/en/national-parks/rondane-national-park",
        "https://www.aurlandsdalen.com/en/aurlandsdalen",
        "https://www.kon-tiki.no/en/home",
        "https://frammuseum.no/",
        "https://norskfolkemuseum.no/",
        "https://www.altamuseum.no/en/the-rock-art-of-alta",
        "https://samediggi.fi/en/",
        "https://www.kodebergen.no/",
        "https://www.olympiaparken.no/en",
        "https://www.norskolje.museum.no/",
        "https://www.stavechurch.com/churches/heddal",
        "https://holmenkollen.com/",
        "https://norskfjordhestsenter.no/en/",
        "https://www.telemarkcanal.com/",
        "https://www2.polarpark.no/en/to-do/2068499/polar-park/showdetails",
        "https://ut.no/turforslag/117080/hm-dronning-sonjas-panoramatur-dronningstien",
        "https://lindesnesfyr.no/",
        "https://www.hauklandbeach.no/",
        "https://jostedalsbreen.no/en/",
        "https://www.folgefonni.no/",
        "https://runde.no/",
        "https://stegastein.org/",
        "https://www.verdensarvvega.no/en/verdensarv/wildlife-encounters-await-you",
        "https://ragonasjonalpark.no/",
        "https://polarsirkelsenteret.no/",
        "https://www.utsira.no/en/",
    ]
    let randomIndex = Math.floor(Math.random() * places.length);
    document.getElementById("surpriseLocation").innerHTML = places[randomIndex] + 
    "<br><button id='star' onclick=\"toggleInterested('" + places[randomIndex] + "', 'star')\">☆</button>" +
    "<br><a href='" + links[randomIndex] + "'>Learn More</a>";
}

document.getElementById("surveyFeedback").textContent="Thank you for your interest! Visit the websites provided for more information.";
