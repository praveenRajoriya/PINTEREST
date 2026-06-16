var express = require('express');
var router = express.Router();
const userModel = require("./users");
const postModel = require("./post");
const passport = require('passport');
const upload = require("./multer");


const localStrategy = require("passport-local");
passport.use(new localStrategy(userModel.authenticate()));

router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});


router.get('/login', function(req, res, next) {

  res.render('login',{error:req.flash('error')});
});


router.get('/profile',isLoggedIn, async function(req, res ,next){
  const user = await userModel.findOne({
    username: req.session.passport.user
  })
  .populate("posts")
  console.log(user);
  
  res.render('profile' , {user});
});


router.get('/feed',isLoggedIn, async function(req, res ,next){
   const user = await userModel.findOne({
    username: req.session.passport.user})
  res.render('feed', {user})
});

router.post('/upload',isLoggedIn, upload.single("file") , async function(req, res ,next){
if(!req.file){
return res.status(404).send("no files ware given");
}
// const user = await userModel.fileOne({username:req.session.passport.user});
   const post = await postModel.create({
  image: req.file.filename,
  imageText : req.body.filecaption,
  user: req.user._id
});
 req.user.posts.push(post._id);
 await req.user.save();
res.redirect("/profile");
// res.send("hey");

});



router.post("/register" , function(req , res){
const {username,email, fullname} = req.body;
const userData = new userModel({username , email , fullname});

userModel.register(userData,req.body.password)
.then(function(){
  passport.authenticate("local")(req , res ,function(){
    res.redirect("/profile");
  })
});

});

router.post("/login", passport.authenticate("local",{
  successRedirect:"/profile",
  failureRedirect: "/login",
  failureFlash: true
}) , function(req,res){

});

router.get("/logout", function(req, res){
  req.logout(function(err){
    if(err){
      return next(err);
    }
    res.redirect('/');
  });
});

function isLoggedIn(req,res , next){
if(req.isAuthenticated())return next();
res.redirect('/login');
}

module.exports = router;
