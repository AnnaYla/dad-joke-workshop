const fact = document.getElementById("fact");
const factBtn = document.getElementById("factBtn");

getCatFacts ();

function getCatFacts() {
    const config = {
        headers: {
            Accept: "application/json"
        }
    }

    fetch ("https://catfact.ninja/fact",config)
    .then ((response) => response.json())
    .then ((data) => {
       
        factBtn.textContent = data.fact
    })


}

factBtn.addEventListener("click", getCatFacts)
