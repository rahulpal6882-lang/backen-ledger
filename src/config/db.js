const mongoose = require("mongoose")

function connectToDb() {
    mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Server is connected to db")
    })
    .catch(err => {
        console.log("Error is connecte to db",err.message)
        process.exit(1)
    })
}

module.exports = connectToDb