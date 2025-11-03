// models/Post.js

const mongoose = require('mongoose');

// 1. Create the Schema as requested
// This defines the structure for 'Post' documents in your collection
const postSchema = mongoose.Schema({
    title: {
        type: String,
        required: true // Good practice to make fields required
    },
    content: {
        type: String,
        required: true
    }
});

// 2. Create the Model from the Schema
// 'Post' will be the name of the collection (MongoDB will make it plural: 'posts')
const Post = mongoose.model('Post', postSchema);

// 3. Export the Model
module.exports = Post;