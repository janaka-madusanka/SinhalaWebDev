const isNetworkOk = true;   


const networkPromise = new Promise((resolve, reject) => {
    
    setTimeout(() => {
        if(isNetworkOk){
            console.log("Network is OK");
            resolve("Janaka");
        } else {
            console.log("Network is NOT OK");
            reject("Madusanka");
        }
    }, 2000);
});


networkPromise
    .then((name) => {
        console.log("You are online, proceed to fetch data from API");
        console.log(`Fetching data for user: ${name}`);
    })
    .catch((result) => {
        console.log("You are offline, please check your network connection");
        console.log(`Cannot fetch data for user: ${result}`);
    });