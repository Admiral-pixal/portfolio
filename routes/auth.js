const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db/database');
router.post('/login',(req,res)=>{
  const {username,password} = req.body;
  const admin = db.getAdmin(username);
  if(!admin||!bcrypt.compareSync(password,admin.password)) return res.status(401).json({error:'Invalid credentials'});
  res.json({token:jwt.sign({id:admin.id,username},process.env.JWT_SECRET,{expiresIn:'7d'})});
});
module.exports = router;
