const mongoose = require('mongoose');
const {Schema} = mongoose;

const UserSchema = new Schema({
    name:{
        type: String,
        required: true,
    },  
    username:{
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password:{
        type: String,
        required: true
    }
},  {
    timestamps: true
});

module.exports = mongoose.model('user',UserSchema);