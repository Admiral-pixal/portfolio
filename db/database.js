const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
const DB_PATH = path.join(__dirname, 'portfolio.db.json');
let data = { projects:[], messages:[], admin:[], _nextId:{projects:1,messages:1,admin:1} };
function load(){if(fs.existsSync(DB_PATH)){try{data=JSON.parse(fs.readFileSync(DB_PATH,'utf8'));}catch{}}}
function save(){fs.writeFileSync(DB_PATH,JSON.stringify(data,null,2));}
load();
if(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD){
  if(!data.admin.find(a=>a.username===process.env.ADMIN_USERNAME)){
    data.admin.push({id:data._nextId.admin++,username:process.env.ADMIN_USERNAME,password:bcrypt.hashSync(process.env.ADMIN_PASSWORD,10)});
    save();
  }
}else{
  console.warn('ADMIN_USERNAME and ADMIN_PASSWORD are not set — no admin account was seeded. Set both in your environment before logging in to /admin.');
}
if(data.projects.length===0){
  const seed=[
    {title:'CampusGigs',description:'A two-sided task marketplace for CCTU students with escrow wallets, Moolre MoMo payments, real-time chat, dispute resolution, and a full admin panel. Built solo from scratch.',category:'Full Stack',tech:'Node.js, Express, MySQL, React, Vite, JWT, Moolre MoMo',featured:1,order_index:1,github_url:'https://github.com/Admiral-pixal/CampusGigs',live_url:null},
    {title:'InvoStock',description:'An invoice and inventory management SaaS with Paystack payments, a usage-limited free tier, and a premium upgrade path built in for growing businesses.',category:'Full Stack',tech:'Node.js, Express, MySQL, React, Vite, Paystack',featured:1,order_index:2,github_url:null,live_url:null},
    {title:'HostelHub',description:'A hostel booking platform for Ghanaian university students, rebuilt onto a standard Node.js and JavaScript stack.',category:'Full Stack',tech:'Node.js, Express, MySQL, JavaScript',featured:1,order_index:3,github_url:null,live_url:null},
    {title:'SwiftHaul',description:'A ride-hailing and delivery logistics platform for Ghana\'s major cities. Real-time GPS tracking with Socket.io, Hubtel MoMo escrow, a full driver earnings model, and a 25-table PostgreSQL schema.',category:'Full Stack',tech:'Node.js, Express, PostgreSQL, Socket.io, Hubtel MoMo',featured:1,order_index:4,github_url:'https://github.com/Admiral-pixal/SwiftHaul',live_url:null},
    {title:'T — Automated Data Entry',description:'A micro SaaS that extracts structured data from documents, photos, text, and voice using AI, then exports to Excel or CSV. Built for students who spend too much time on manual data entry.',category:'Full Stack',tech:'Node.js, Express, MySQL, React, Vite, Anthropic API, Nodemailer',featured:1,order_index:5,github_url:'https://github.com/Admiral-pixal/T',live_url:null},
    {title:'EduFree Ghana',description:'A multi-screen edtech platform prototype built for Ghanaian students, currently in active development.',category:'Full Stack',tech:'Node.js, Express, React, Vite',featured:1,order_index:6,github_url:null,live_url:null},
    {title:'Forge Programming Language',description:'A fully custom programming language combining Python simplicity with Rust-style static typing. Complete with a Lexer, Parser, and tree-walking interpreter written in Python.',category:'Systems',tech:'Python, Compiler Design, Lexer, Parser, AST',featured:1,order_index:7,github_url:'https://github.com/Admiral-pixal/Forge',live_url:null},
  ];
  seed.forEach(p=>data.projects.push({id:data._nextId.projects++,...p,image:null,created_at:new Date().toISOString()}));
  save();
}
module.exports={
  getProjects:()=>[...data.projects].sort((a,b)=>a.order_index-b.order_index),
  getFeatured:()=>data.projects.filter(p=>p.featured).sort((a,b)=>a.order_index-b.order_index),
  addProject:p=>{const proj={id:data._nextId.projects++,...p,created_at:new Date().toISOString()};data.projects.push(proj);save();return proj;},
  updateProject:(id,p)=>{const i=data.projects.findIndex(x=>x.id===parseInt(id));if(i===-1)return false;data.projects[i]={...data.projects[i],...p};save();return true;},
  deleteProject:id=>{data.projects=data.projects.filter(p=>p.id!==parseInt(id));save();},
  getMessages:()=>[...data.messages].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)),
  addMessage:m=>{const msg={id:data._nextId.messages++,...m,read:0,created_at:new Date().toISOString()};data.messages.push(msg);save();return msg;},
  markRead:id=>{const m=data.messages.find(x=>x.id===parseInt(id));if(m){m.read=1;save();}},
  deleteMessage:id=>{data.messages=data.messages.filter(m=>m.id!==parseInt(id));save();},
  getAdmin:username=>data.admin.find(a=>a.username===username),
};
