// const isNetworkOk = true;   


/* const networkPromise = new Promise((resolve, reject) => {
    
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
    }); */

    import express from 'express';
    import bodyParser from 'body-parser';

    const app = express();
    app.use(bodyParser.json());
    const PORT = 3000;
    

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });

app.post("/user", (req, res) => {
  console.log(req.body.name)
  res.json({ message: "POST data received" });
});