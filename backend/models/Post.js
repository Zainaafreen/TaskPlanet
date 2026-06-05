const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    username: { type: String, required: true },
    text: {
      type: String,
      required: true,
      maxlength: [500, 'Comment cannot exceed 500 characters'],
    },
  },
  { timestamps: true }
);

const postSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    username: { type: String, required: true },
    // Text content (optional if image is provided)
    text: {
      type: String,
      maxlength: [1000, 'Post text cannot exceed 1000 characters'],
      default: '',
    },
    // Image URL (optional if text is provided)
    image: {
      type: String,
      default: '',
    },
    // Array of user IDs who liked this post
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    // Embedded comments array
    comments: [commentSchema],
  },
  { timestamps: true }
);

// Validate that at least text or image is provided
postSchema.pre('save', function (next) {
  if (!this.text && !this.image) {
    return next(new Error('Post must have either text or an image'));
  }
  next();
});

module.exports = mongoose.model('Post', postSchema);
