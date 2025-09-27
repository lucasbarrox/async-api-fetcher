const API_URL = 'https://jsonplaceholder.typicode.com/users';

// fetch use data using async/await
// return a list of user or throws an error

export async function fetchUsers() {
    try{
        // fetch data from the api
        const response = await fetch(API_URL);

        // check for http error (404, 500)
        if(!response.ok){
            throw new Error('HTTP error! Status/; ${response.status}');
        }

        const data = await response.json();
        return data;
    } catch(error){
        // log detailed error
        console.error("API Service Error:", error.message);

        // rethrow a generic error
        throw new Error("Failed to fetch user data. Please check your network or API status.");
    }
}