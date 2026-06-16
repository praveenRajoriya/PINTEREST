const mongoose = require("mongoose");
const plm = require("passport-local-mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/pinterest");

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    
  },
  password: {
    type: String,
  
  },
  posts: [{
   type: mongoose.Schema.Types.ObjectId,
   ref:'Post'
}],
  dp: {
    type: String // You can store URL or path to image
  },
  email: {
    type: String,
    required: true,
    unique: true,
    
  },
  fullname :{
    type : String,
    required : true,
  }
});

UserSchema.plugin(plm);

module.exports = mongoose.model("User", UserSchema);

