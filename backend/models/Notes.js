const mongoose = require('mongoose');
const {Schema} = mongoose;

const NotesSchema = new Schema({
    user: {
        type: String,
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
    },
    tag: {
        type: String,
        default: 'General'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('notes', NotesSchema);