// const mongoose = require('mongoose');

// const connectDatabase = () =>{
//     mongoose.connect(process.env.DB_URI, {family: 4})
//     .then(() => console.log('Database : Mongodb Connected Successfully'))
//     .catch(err => {
//         console.error('MongoDB connection error:', err);
//     });
// }

// module.exports = connectDatabase;

const mongoose = require('mongoose');

const connectDatabase = () => {
    mongoose.connect(process.env.DB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log('Database: MongoDB Atlas Connected Successfully'))
    .catch(err => console.error('MongoDB connection error:', err));
};

module.exports = connectDatabase;
