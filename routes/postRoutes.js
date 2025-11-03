// routes/postRoutes.js

const express = require('express');
const router = express.Router(); // Get the Express router
const Post = require('../models/Post'); // Import your Post model

/*
 * ========================================
 * i) GET /getPosts - Display all posts
 * ========================================
 */
router.get('/getPosts', async (req, res) => {
  try {
    // Find all posts in the 'posts' collection
    const posts = await Post.find(); 
    res.status(200).json(posts); // Send the posts back as JSON
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/*
 * ========================================
 * ii) POST /addPosts - Add a new post
 * ========================================
 */
router.post('/addPosts', async (req, res) => {
  // Create a new Post object from the request body
  const newPost = new Post({
    title: req.body.title,
    content: req.body.content
  });

  try {
    // Save the new post to the database
    const savedPost = await newPost.save(); 
    res.status(201).json(savedPost); // Send the new post back
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/*
 * ========================================
 * iii) DELETE /delPosts/:id - Delete a post
 * ========================================
 *
 * NOTE: Your prompt says '/delPosts' but also specifies
 * FindByIdAndDelete(). This method requires an ID.
 * The standard REST API practice is to pass the ID in the URL.
 * I have used '/delPosts/:id' to make this work correctly.
 */
router.delete('/delPosts/:id', async (req, res) => {
  try {
    // Find a post by its ID (from the URL parameter) and delete it
    const removedPost = await Post.findByIdAndDelete(req.params.id);
    
    if (!removedPost) {
      // If no post was found with that ID
      return res.status(404).json({ message: "Post not found" });
    }
    
    res.status(200).json({ message: "Post successfully deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/*
 * ========================================
 * iv) PATCH /post/:id - Update a post
 * ========================================
 */
router.patch('/post/:id', async (req, res) => {
  try {
    // Find a post by its ID and update it with the data from the request body
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,  // The ID of the post to update
      req.body,       // The new data to update with (e.g., { "title": "New Title" })
      { new: true }   // This option returns the *updated* document
    );

    if (!updatedPost) {
      // If no post was found with that ID
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json(updatedPost); // Send the updated post back
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Export the router so index.js can use it
module.exports = router;