// require("dotenv").config() ;

// const key = process.env.API_KEY ;

// get date for url query
// const dateString = date() ;
// console.log(dateString) ;

// ?api_key=${key}
// i think the new APOD API doesn't take the API key ?
const apiUrl = `https://science.nasa.gov/wp-json/wp/v2/apod-basic?per_page=1` ;

async function getAPOD () {
    try {
        // fetch resource and record response
        const response = await fetch(apiUrl);
        
        // console.log(response) ;
        // console.log(response.headers.get("X-RateLimit-Limit"))
        // console.log(response.headers.get("X-RateLimit-Remaining"))
        

        // throw error if things go bad
        if (!response.ok) {
            throw new Error (`response status : ${response.status}`) ;
        }

        // convert to json and use text sent
        const result = await response.json() ;
        return result ;
    } catch (error) {
        console.error(error.message) ;
    }
}

async function addToHTML () {
    const apod = await getAPOD() ;

    document.getElementById("title").innerHTML += apod[0].title ;
    document.getElementById("image").src = apod[0].hdurl ;
    document.getElementById("explanation").innerHTML = apod[0].explanation ;
    document.getElementById("link_to_og").href = apod[0].permalink ;
    
}

// return string that can be uesd in API
function date () {
    const y = new Date().getFullYear();
    const m = new Date().getMonth();
    const d = new Date().getDate();

    // need to pad a zero to the date for the API
    if (d < 10) {
        return `${y}-${m}-0${d}` ;
    }

    return `${y}-${m}-${d}` ;   
}
// call function
addToHTML() ; 