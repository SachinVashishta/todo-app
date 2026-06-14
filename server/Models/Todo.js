const mongoose = require('mongoose')

const TodoSchema = new mongoose.Schema({
    title:{type:String, required: true},
    content:{type:String, required: true},
    featured:{type:Boolean, default: false}
}, { timestamps: true })

module.exports = mongoose.model("Todofinal", TodoSchema)