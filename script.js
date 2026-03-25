// const iframe = document.getElementById("map");

// console.log(iframe);

// const putDirection = (lat, long) => {
//     iframe.src = `https://www.google.com/maps?q=${lat},${long}&z=13&output=embed`;
// };

// const checkWhereISSis = async () => {
//     try {
//         const res = await fetch(
//             "https://api.wheretheiss.at/v1/satellites/25544",
//         );
//         const data = await res.json();
//         console.log(data);
//         putDirection(data.latitude, data.longitude);
//     } catch (error) {
//         console.log("Error", error);
//     }
// };

// checkWhereISSis();

const apiKey = "Vy0Rc0kDvx78XJnOXBPYrsGzL3QI9RYgKlar1v8t9tQbEsircP9e4vAI";
const buttonSearch = document.getElementById("btn");
const input = document.getElementById("search");
const container = document.createElement("div");

const createCard = (photos) => {
    container.classList.add("container");

    photos.forEach((photo) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `<img src="${photo.src.original}"/><p>${photo.photographer}</p>`;
        container.appendChild(card);
    });
    document.body.appendChild(container);
};

const fetchImages = async () => {
    container.innerHTML = "";
    try {
        const query = input.value;
        const res = await fetch(
            `https://api.pexels.com/v1/search?query=${query}`,
            {
                headers: {
                    Authorization: apiKey,
                },
            },
        );
        const data = await res.json();
        console.log(data);
        createCard(data.photos);
    } catch (error) {
        console.log("Errore", error);
    }
};

buttonSearch.addEventListener("click", fetchImages);
