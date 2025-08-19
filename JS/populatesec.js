let Main = document.querySelector(".seclist")

// For future, change this list in the order you want elements to appear
const sec = [
    {
        com: "Upper Secretariat",
        name: "Aaron Surya",
        position: "Director General",
        quote: "“You want the truth? You can't handle the truth!”"
    },
        {
        com: "Upper Secretariat",
        name: "Nitya Jain",
        position: "Secretary General",
        quote: "“Bold of you to assume I won't reformat the whole document”"
    },
    {
        com: "IP",
        name: "Poorna Datta",
        position: "Director of IP",
        quote: "“here's to the fools who dream”"
    },    {
        com: "UNHRC",
        name: "Adya Malik",
        position: "Chairperson of UNHRC",
        quote: "“Life is short, and so am I”"
    },
    {
        com: "UNSC",
        name: "Vedant Savara",
        position: "Chairperson of UNSC",
        quote: "“I'm gonna make him an offer he can't refuse”"
    },
      {
        com: "IP",
        name: "Anshuman Sharma",
        position: "Head of Caricature",
        quote: "“Miracles happen to those who never give up”"
    },
    {
        com: "IP",
        name: "Simran Lall",
        position: "Head of Photography",
        quote: "“I live my life like it’s an indie film- soft lighting, great soundtrack and a very questionable plot.”"
    },
        {
        com: "OC",
        name: "Dia Soni",
        position: "Co-Head of OC",
        quote: "“Dreams are true while they last, and do we not live in dreams?” — Alfred, Lord Tennyson"
    },
    {
        com: "OC",
        name: "Rubani Singh Tyagi",
        position: "Co-Head of OC",
        quote: "“It's a bittersweet symphony, that's life.” - Nirvana"
    },

    {
        com: "OC",
        name: "Sunetra CS",
        position: "Technical Head",
        quote: "“Holy Zeus, Batman!”"
    },
    {
        com: "OC",
        name: "Divjot Singh Riyat",
        position: "Technical Head",
        quote: "“Yo Pi'erre, you wanna come out here?”"
    },
  
    {
        com: "UNHRC",
        name: "Saanvi Sharma",
        position: "Vice Chairperson of UNHRC",
        quote: "“There's no such thing as too much freedom— only too little nerve.” — Ellen Willis"
    },
     {
        com: "IP",
        name: "Pavi Singh",
        position: "Assistant Director of IP",
        quote: "“I am Beyoncé, always.” - Michael Scott, The Office"
    },
    {
        com: "IP",
        name: "Samariddhi",
        position: "Advisor to IP",
        quote: "“I never wish to be easily defined” - Franz Kafka"
    },
    {
        com: "IP",
        name: "Vanshika Mahajan",
        position: "Advisor to IP",
        quote: "“I was waiting for something extraordinary to happen, but as the years wasted on, nothing ever did, unless I caused it.” - Charles Bukowski"
    },
    {
        com: "IP",
        name: "Abhipsa Mahua",
        position: "Advisor to Caricature",
        quote: "“small sparks can ignite big fires”"
    },
    {
        com: "OC",
        name: "Amaira Chhikara",
        position: "Advisor to OC",
        quote: "“Sometimes the road less traveled is less traveled for a reason.”"
    },

    {
        com: "IP",
        name: "Diveeja Basu",
        position: "Deputy Head of Photography",
        quote: "“The mind is its own place, and in itself can make a heaven of hell.” — Milton, Paradise Lost"
    },
    {
        com: "IP",
        name: "Isha Bahl",
        position: "Assistant Head of Caricature",
        quote: "“The carousel never stops turning” - Ellis Grey"
    },
    {
        com: "UNHRC",
        name: "Avantika Agarwal",
        position: "Rapporteur of UNHRC",
        quote: "“I don't follow paths, I design them.”"
    },
    {
        com: "UNHRC",
        name: "Suvir Taneja",
        position: "Rapporteur of UNHRC",
        quote: "“Started from the bottom, now we're here” - Drake"
    },
   
    {
        com: "UNSC",
        name: "Ridhima Khanna",
        position: "Rapporteur of UNSC",
        quote: "“Why don't presidents fight the war, why do they always send the poor?”"
    },
    {
        com: "UNSC",
        name: "Arohi Mukhopadhyay",
        position: "Rapporteur of UNSC",
        quote: "“The sea speaks more honestly to those willing to drown.”"
    },
     {
        com: "ICN",
        name: "Nysa Goyal",
        position: "Rapporteur of ICN",
        quote: "“This ain't cheddar, this quiche” -Kanye West, Field Trip "
    }
];


// No need to edit, editing list will update
function loadSec() {
    Main.innerHTML = ""

    sec.forEach(element => {
        let img = element.name.split(" ")[0].toLocaleLowerCase() + ".png"
        console.log(img)
    
        Main.innerHTML += `
        <div class="subcontainer">
                    <div class="loser">
                        <img class="person" src="https://mismun2025secfiles.netlify.app/${img}">
                        <div class="content">
                            <p class="position">${element.position}</p>
                            <div class="idkwhy">
                                <p class="random">${element.com}</p>
                                <hr class="line">
                            </div>
                            <p class="name">${element.name}</p>
                            <p class="quote"><i>${element.quote}</i></p>
                        </div>
                    </div>
                </div>`
    });
}

setTimeout(() => {
    // Do not remove timeout
    loadSec()
}, 500);

//Avantika was here :) (2025)

