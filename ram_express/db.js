const mongoose = require('mongoose');
const connectDB = () =>{
    mongoose.connect("mongodb+srv://rampratapsahani209_db_user:jLqhAsJjl9zek3xT@cluster0.7kurbyo.mongodb.net/" 
)
    .then(() => {
        console.log("connected...");
    }).catch((err) => {
        console.log(err);
    });
}
module.exports = {connectDB}
