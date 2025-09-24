const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  image: { type: String }, // URL to hosted image
  scheduledAt: { type: Date, required: true },
  platforms: [{ type: String, enum: ['twitter', 'linkedin', 'instagram'] }],
  status: { type: String, enum: ['draft', 'scheduled', 'published', 'failed'], default: 'draft' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Post', PostSchema);