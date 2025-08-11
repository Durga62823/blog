const mongoose = require('mongoose');


let commentSchema = mongoose.Schema({
   
    content: {
         type: String,
         required: true 
        },
    timestamp: { type: Date, default: Date.now },
});

const Comment = mongoose.model("Comments", commentSchema);

module.exports = Comment;

