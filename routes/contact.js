const router = require('express').Router();
const db = require('../db/database');
const auth = require('../middleware/auth');
router.post('/',(req,res)=>{
  const{name,email,subject,message}=req.body;
  if(!name||!email||!subject||!message) return res.status(400).json({error:'All fields required'});
  res.json({success:true,id:db.addMessage({name,email,subject,message}).id});
});
router.get('/',auth,(_,res)=>res.json(db.getMessages()));
router.put('/:id/read',auth,(req,res)=>{db.markRead(req.params.id);res.json({success:true});});
router.delete('/:id',auth,(req,res)=>{db.deleteMessage(req.params.id);res.json({success:true});});
module.exports = router;
