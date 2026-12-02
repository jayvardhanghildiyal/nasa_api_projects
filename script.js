require("dotenv").config() ;

const key = process.env.API_KEY ;

// get date for url query
// const dateString = date() ;
// console.log(dateString) ;

// ?api_key=${key}
const apiUrl = `https://science.nasa.gov/wp-json/wp/v2/apod-basic?api_key=${key}` ;

async function getAPOD () {
    try {
        // fetch resource and record response
        const response = await fetch(apiUrl);
        
        // throw error if things go bad
        if (!response.ok) {
            throw new Error (`response status : ${response.status}`) ;
        }

        // convert to json and use text sent
        const result = await response.json() ;
        console.log(result) ;
        console.log(response.headers)
    } catch (error) {
        console.error(error.message) ;
    }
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
getAPOD() ; 

// prolly says undefined because of the dotenv protection
// console.log(apiKey) ;

// GET https://science.nasa.gov/wp-json/wp/v2/apod-basic 