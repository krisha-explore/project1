const mongoose = require('mongoose');

const programmingQuestionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  // Starter code snippets keyed by language (javascript, python, cpp, java, etc.)
  starters: {
    type: Map,
    of: String,
    default: {}
  },
  language: {
    type: String,
    default: 'any',
    enum: ['any', 'javascript', 'python', 'java', 'cpp', 'c']
  },
  sample_input: {
    type: String,
    default: ''
  },
  sample_output: {
    type: String,
    default: ''
  },
  difficulty: {
    type: String,
    default: 'medium',
    enum: ['easy', 'medium', 'hard']
  },
  tags: [{
    type: String,
    trim: true
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
programmingQuestionSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('ProgrammingQuestion', programmingQuestionSchema);