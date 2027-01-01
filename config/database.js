const mongoose = require("mongoose");

require("dotenv").config()//.env configuration  load in process object
const connectWithDb = () => {
   mongoose.connect(process.env.DATABASE_URL)
  
   .then(console.log("DB connected Successfully"))
   .catch((error) => {
    console.log("DB Connection Facing Issue");
    console.log(error);
    process.exit(1);
   })
};
 console.log(process.env.DATABASE_URL)
module.exports = connectWithDb;