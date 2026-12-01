// day 18

const countriesAPI = 'https://api.restcountries.com/countries/v5'

// fetch api using promise method

fetch(countriesAPI)
    .then(response => response.json())
    .then(data => {
        console.log(data)
    })
    .catch(error => console.error(error))

// fetch api using async await method

const fetchData = async() => {
    try {
        const response = await fetch(countriesAPI)
        const countries = await response.json()
        console.log(countries)
    } catch (err) {
        console.error(err)
    }
}

console.log('===== asyn and await')
fetchData()

// these don't work because auth key required for the api