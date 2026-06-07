const mongoose = require("mongoose");
const Person = require("./person");
require("dotenv").config();

const uri = process.env.MONGO_URI;

mongoose
  .connect(uri)
  .then(() => {
    console.log("Successfully connected to MongoDB Atlas!");

    // Execute the final query chaining task
    queryChainLookup();
  })
  .catch((err) => {
    console.error("Database connection failed!", err.message);
  });

// --- Final Checkpoint Task: Chained Query Helpers ---
const queryChainLookup = () => {
  const foodToSearch = "Pizza";

  Person.find({ favoriteFoods: foodToSearch }) // 1. Find pizza lovers
    .sort({ name: 1 }) // 2. Sort alphabetically by name (1 = Ascending)
    .limit(2) // 3. Limit to 2 documents
    .select("-age") // 4. Hide the age field (-age means exclude)
    .exec() // 5. Execute the chained query
    .then((docs) => {
      console.log("================================================");
      console.log("Final Chained Query Completed Successfully!");
      console.log("Filtered Results:", docs);
      console.log("================================================");
    })
    .catch((err) => {
      console.error("Chained query failed:", err.message);
    });
};
