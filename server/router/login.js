const express=require("express");
const routers=express.Router();
const {authenticationMiddleware}=require('../middleware/auth');
const {AdminSignUp, AdminLogin,UserLogin,UserSignUp,getAllusers,Updateuser}=require('../controller/login');


routers.route('/adminSignup').post(AdminSignUp);
routers.route('/adminlogin').post(AdminLogin);
routers.route('/userlogin').post(UserLogin);
routers.route('/usersignup').post(UserSignUp);
routers.route('/getallusers').get(getAllusers,authenticationMiddleware);
routers.route('/updateuser').post(Updateuser,authenticationMiddleware);


module.exports=routers;