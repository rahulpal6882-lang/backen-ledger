const mongoose = require("mongoose");
const bcrypt = require("bcryptjs")

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "Email is required for creating a user"],
    trim: true,
    lowercase: true,
    match: [
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "enter valid email",
    ],
    unique: [true, "Email already exists"]
  },
  name: {
    type: String,
    required: [true, "name is required for creating an account"],
  },

  password: {
    type: String,
    required: [true, "Password is required for creating an account"],
    minlength: [6, "password shoul be contain more than 6 charecter"],
    select: false,
  },
  systemUser: {
    type: Boolean,
    default: false,
    immutable: true,
    select: false
  }
},{
    timestamps:true
});

userSchema.pre("save", async function () {
    
    if(!this.isModified("password")){
        return 
    }

    const hash = await bcrypt.hash(this.password, 10)
    this.password = hash

    return 
})

userSchema.methods.comparePassword = async function(password) {
    return bcrypt.compare(password, this.password)
}

const userModel = mongoose.model("user", userSchema)


module.exports = userModel




