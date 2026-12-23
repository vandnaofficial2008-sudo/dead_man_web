const mongoose = require('mongoose')

async function connectDb(){
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Connected to DB...')
    }
    catch(err)
    {
        console.log("Not able to connect to DB!...");
        console.log(err);
    }
}

module.exports = connectDb