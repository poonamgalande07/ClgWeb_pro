// const app = require('./app');
// const dotenv = require('dotenv');
// const connectDatabase = require('./Config/db');



// // Dotenv path 
// // dotenv.config({path:"../Backend/Config/config.env"});
// dotenv.config({ path: "./Config/config.env" });


// // Database Connection
// connectDatabase();
// const PORT = 7667|| process.env.PORT
 

// app.listen(PORT, () =>{
//     console.log(`Server : Woriking On http://localhost:${PORT}`)
// })




const app = require('./app');
const dotenv = require('dotenv');
const connectDatabase = require('./Config/db');


dotenv.config({ path: "./Config/config.env" }); // adjust path if needed


// Connect to MongoDB Atlas
connectDatabase();

// Use PORT from env or default to 7667
const PORT = process.env.PORT || 7667;

app.listen(PORT, () => {
    console.log(`Server: Working on http://localhost:${PORT}`);
});
