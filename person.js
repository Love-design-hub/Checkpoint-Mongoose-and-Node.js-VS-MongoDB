const mongoose = require('mongoose');

// Define the Person Schema based on the instructions
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number
  },
  favoriteFoods: {
    type: [String]
  }
});

// Create and export the model
const Person = mongoose.model('Person', personSchema);
module.exports = Person;