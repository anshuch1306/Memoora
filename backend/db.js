const mongoose = require('mongoose');

const mongoURI = "mongodb://127.0.0.1:27017/memoora";

const connectToMongo = ()=>{
    mongoose.connect(mongoURI)
        .then(()=> console.log("MongoDB connected successfully"))
        .catch((err)=> console.log("MongoDB connection error:",err));
}

module.exports = connectToMongo;