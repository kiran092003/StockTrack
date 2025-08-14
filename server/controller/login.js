const jwt=require("jsonwebtoken");
const loginSchema=require('../model/login');
const userLoginSchema=require('../model/userlogin');

const AdminLogin=async(req,res)=>{
   const reqdata =req.body;
   const {username,password}=reqdata;
   const data=await loginSchema.find(reqdata);
   const passCheck=await loginSchema.find({username:username})
   try {
    if(!username||!password){
        res.status(200).json({msg:"enter required details"});
        }
    if(passCheck.length>0&&password!=passCheck[0].password){
        res.status(200).json({msg:"incorrect password"});
        }
    else if(data.length>0){
        const {id,email,username}=data[0];
        const role="admin";
        const token=jwt.sign({id,email,username,role},process.env.JWT_SECRET,{expiresIn:'7d'});
        res.status(200).json({msg:"loged-in sucessfully",token,Id:id});
        }   
    else{
        res.status(200).json({msg:"sign-up"});
    }    
   } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Internal server error" });
   }
}

const AdminSignUp = async (req, res) => {
    try {
      const reqdata = req.body;
      const { username, email, password, confirmPassword } = reqdata;
  
      // Check for missing fields
      if (!username || !email || !password || !confirmPassword) {
        return res.status(200).json({ msg: 'Please fill in all fields' });
      }
  
      // Check if user already exists
      const checkdata = await loginSchema.find({ username });
      if (checkdata.length > 0) {
        return res.status(200).json({ msg: 'User already exists' });
      }
  
      // Validate password length
      if (password.length < 6) {
        return res.status(200).json({ msg: 'Password must be 6 characters' });
      }
  
      // Check if password and confirmPassword match
      if (password !== confirmPassword) {
        return res.status(200).json({ msg: 'Passwords do not match' });
      }
  
      // Create new user
      const user = await loginSchema.create(req.body);
      const id = user._id;
  
      // Generate JWT token
      const token = jwt.sign({ id, email, username }, process.env.JWT_SECRET, { expiresIn: '7d' });
  
      // Send success response
      res.status(201).json({ msg: 'Sign-up successful', token, Id: id });
    } catch (error) {
      console.error('Error during sign-up:', error);
      res.status(500).json({ msg: 'Failed to sign up', error: error.message });
    }
  };

const UserLogin=async(req,res)=>{
    const reqdata =req.body;
    const {username,password}=reqdata;
    const data=await userLoginSchema.find(reqdata);
    const passCheck=await userLoginSchema.find({username:username})
    try {
     if(!username||!password){
         res.status(200).json({msg:"enter required details"});
         }
     if(passCheck.length>0&&password!=passCheck[0].password){
         res.status(200).json({msg:"incorrect password"});
         }
     else if(data.length>0){
        const {id,email,username}=data[0];
        const role="staff";
        const token=jwt.sign({id,email,username,role},process.env.JWT_SECRET,{expiresIn:'7d'});
        res.status(200).json({msg:"loged-in sucessfully",token,Id:id});
        }   
     else{
         res.status(200).json({msg:"sign-up"});
     }    
    } catch (error) {
         console.log(error);
         res.status(500).json({ msg: "Internal server error" });
    }
 }

 const UserSignUp = async (req, res) => {
    try {
      const reqdata = req.body;
      const { username, password,age,state,gender, married } = req.body;
  
      // Check for missing fields
      if (!username || !age || !password || !state||!gender||married === undefined) {
        return res.status(200).json({ msg: 'Please fill in all fields' });
      }
  
      // Check if user already exists
      const checkdata = await userLoginSchema.find({ username });
      if (checkdata.length > 0) {
        return res.status(200).json({ msg: 'User already exists' });
      }
  
      // Validate password length
      if (password.length < 6) {
        return res.status(200).json({ msg: 'Password must be 6 characters' });
      }
      
      const newAge=parseInt(age);

  
      // Create new user
      const user = await userLoginSchema.create({
        username:username,
        password:password,
        age:newAge,
        state:state,
        gender:gender,
        married:married
    });
      const id = user._id;
  
      // Generate JWT token
      const token = jwt.sign({ id, username }, process.env.JWT_SECRET, { expiresIn: '7d' });
  
      // Send success response
      res.status(201).json({ msg: 'Sign-up successful', token,Id: id });
    } catch (error) {
      console.error('Error during sign-up:', error);
      res.status(500).json({ msg: 'Failed to sign up', error: error.message });
    }
  };


  const getAllusers= async (req,res)=>{
    try {
      const user=await userLoginSchema.find();
      res.status(200).json(user);
    } catch (error) {
      console.log(error); 
    }
  }

  const Updateuser = async (req, res) => {
    try {
      const { id, username, password, age, state, gender, married } = req.body;
  
      const newAge = parseInt(age);
 
      if (!username || !age || !password || !state || !gender || married === undefined) {
        return res.status(200).json({ msg: 'Please fill in all fields' });
      }
      const user = await userLoginSchema.findById(id);
      if (!user) {
        return res.status(404).json({ msg: 'User not found' });
      }
  
      user.username = username;
      user.password = password;
      user.age = newAge;
      user.state = state;
      user.gender = gender;
      user.married = married;
  
      await user.save();
  
      return res.status(200).json({ msg: 'Updated successfully' });
    } catch (error) {
      console.log(error);
      return res.status(500).json({ msg: 'Internal server error' });
    }
  };



module.exports={AdminSignUp,AdminLogin,UserLogin,UserSignUp,getAllusers,Updateuser};