const BRANDS = [
    ["Audi", "audi"],
    ["BMW", "bmw"],
    ["Mercedes-Benz", "mercedesbenz"],
    ["Volkswagen", "volkswagen"],
    ["Porsche", "porsche"],
    ["Opel", "opel"],
    ["Ford", "ford"],
    ["Toyota", "toyota"],
    ["Honda", "honda"],
    ["Mazda", "mazda"],
    ["Nissan", "nissan"],
    ["Volvo", "volvo"],
    ["Renault", "renault"],
    ["Peugeot", "peugeot"],
    ["Citroën", "citroen"],
    ["Fiat", "fiat"],
    ["Ferrari", "ferrari"],
    ["Lamborghini", "lamborghini"],
    ["Tesla", "tesla"],
    ["Hyundai", "hyundai"],
    ["Kia", "kia"],
    ["Subaru", "subaru"],
    ["Mitsubishi", "mitsubishi"],
    ["Lexus", "lexus"],
    ["Jaguar", "jaguar"],
    ["Land Rover", "landrover"],
    ["Jeep", "jeep"],
    ["Škoda", "skoda"],
    ["SEAT", "seat"],
    ["Suzuki", "suzuki"]
];

const grid = document.getElementById("grid");
const count = document.getElementById("count");
const success = document.getElementById("success");

let currentBrands = [];
let seen = new Set();


// 30 Marken mischen
function shuffle(array) {

    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}


// 9 neue Marken auswählen
function startNewRound() {

    currentBrands = shuffle(BRANDS).slice(0, 9);

    seen = new Set();

    success.classList.add("hidden");

    update();
}


// Logos anzeigen
function getLogo(slug) {

    return "https://cdn.simpleicons.org/" + slug;
}


// Marken anzeigen
function render() {

    grid.innerHTML = "";

    currentBrands.forEach((brand, index) => {

        const name = brand[0];
        const slug = brand[1];

        const button = document.createElement("button");

        button.className = "brand";

        if (seen.has(index)) {
            button.classList.add("seen");
        }


        // Logo
        const image = document.createElement("img");

        image.className = "logo";

        image.src = getLogo(slug);

        image.alt = name + " Emblem";


        // Falls Logo nicht geladen werden kann
        image.onerror = function() {

            image.style.display = "none";

            const fallback = document.createElement("div");

            fallback.style.width = "60px";
            fallback.style.height = "60px";
            fallback.style.borderRadius = "50%";
            fallback.style.background = "#111827";
            fallback.style.color = "white";
            fallback.style.display = "grid";
            fallback.style.placeItems = "center";
            fallback.style.fontWeight = "900";
            fallback.style.fontSize = "20px";

            fallback.textContent =
                name.substring(0, 2).toUpperCase();

            button.insertBefore(
                fallback,
                button.firstChild
            );
        };


        // Grüner Haken
        const tick = document.createElement("span");

        tick.className = "tick";

        tick.textContent = "✓";


        // Markenname
        const label = document.createElement("span");

        label.className = "name";

        label.textContent = name;


        button.appendChild(image);
        button.appendChild(tick);
        button.appendChild(label);


        // Marke anklicken
        button.addEventListener("click", function() {

            if (seen.has(index)) {

                seen.delete(index);

            } else {

                seen.add(index);
            }

            update();
        });


        grid.appendChild(button);
    });
}


// Anzeige aktualisieren
function update() {

    count.textContent = seen.size;

    render();


    // Alle 9 gesehen
    if (seen.size === 9) {

        success.classList.remove("hidden");

    } else {

        success.classList.add("hidden");
    }
}


// Neue Runde
document
    .getElementById("newRound")
    .addEventListener("click", startNewRound);


// Neu mischen
document
    .getElementById("shuffle")
    .addEventListener("click", startNewRound);


// Erste Runde starten
startNewRound();