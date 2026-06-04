const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
const DB_PATH = path.join(__dirname, 'portfolio.db.json');
let data = { projects:[], messages:[], admin:[], _nextId:{projects:1,messages:1,admin:1} };
function load(){if(fs.existsSync(DB_PATH)){try{data=JSON.parse(fs.readFileSync(DB_PATH,'utf8'));}catch{}}}
function save(){fs.writeFileSync(DB_PATH,JSON.stringify(data,null,2));}
load();
if(!data.admin.find(a=>a.username===(process.env.ADMIN_USERNAME||'Ronald'))){
  data.admin.push({id:data._nextId.admin++,username:process.env.ADMIN_USERNAME||'Ronald',password:bcrypt.hashSync(process.env.ADMIN_PASSWORD||'Name2006.',10)});
  save();
}
if(data.projects.length===0){
  const seed=[
    {title:'CampusGigs',description:'A two-sided task marketplace for CCTU students with escrow wallets, MTN MoMo payments, real-time chat, dispute resolution, and a full admin panel. Built solo from scratch.',category:'Full Stack',tech:'Node.js, Express, SQLite, MTN MoMo, React',featured:1,order_index:1,github_url:'https://github.com/Admiral-pixal/CampusGigs',live_url:null},
    {title:'Jarvis AI Assistant',description:'A single-file AI assistant with voice input and output, Brave Search, weather commands, and real-time responses powered by the Anthropic API and ElevenLabs voice synthesis.',category:'Frontend',tech:'HTML, CSS, Web Speech API, Anthropic API, ElevenLabs, Brave Search',featured:1,order_index:2,github_url:null,live_url:null},
    {title:'Forge Programming Language',description:'A fully custom programming language combining Python simplicity with Rust-style static typing. Complete with a Lexer, Parser, and tree-walking interpreter built in Python.',category:'Systems',tech:'Python, Compiler Design, Lexer, Parser, AST',featured:1,order_index:3,github_url:null,live_url:null},
    {title:'Irregular Income Money App',description:'An MVP fintech app built for a client with irregular income streams. A budgeting and financial planning tool tailored specifically to their cash flow situation.',category:'Full Stack',tech:'Node.js, Express, JavaScript',featured:1,order_index:4,github_url:null,live_url:null},
    {title:'3D Chess with AI',description:'A fully playable 3D chess game with an AI opponent, move validation, and difficulty settings rendered entirely in the browser.',category:'Frontend',tech:'JavaScript, CSS3D, Chess Engine',featured:0,order_index:5,github_url:null,live_url:null},
    {title:'Browser Game with Leaderboard',description:'A browser-based game with real-time score tracking and a persistent global leaderboard system.',category:'Frontend',tech:'HTML, CSS, JavaScript',featured:0,order_index:6,github_url:null,live_url:null},
    {title:'AI WhatsApp Chatbot',description:'An AI-powered WhatsApp chatbot built using the Meta Business API with webhook-based message handling and automated responses.',category:'Full Stack',tech:'Node.js, Meta API, Webhooks',featured:0,order_index:7,github_url:null,live_url:null},
    {title:'ICT Market Analysis Platform',description:'A market research and analysis platform for the ICT sector with data visualization and reporting tools.',category:'Full Stack',tech:'Node.js, Express, JavaScript',featured:0,order_index:8,github_url:null,live_url:null},
    {title:'Romantic Gesture App',description:'An interactive HTML experience with animated scenes and emotional storytelling. A fully custom UI built from scratch as a personal creative project.',category:'Frontend',tech:'HTML, CSS, JavaScript',featured:0,order_index:9,github_url:null,live_url:null},
    {title:'Pop Quiz App',description:'A fun interactive quiz app with timed questions, score tracking, and animated feedback. Built as a personalized gift project.',category:'Frontend',tech:'HTML, CSS, JavaScript',featured:0,order_index:10,github_url:null,live_url:null},
    {title:'Majesty Food Menu',description:'A fully designed digital food menu with image integration, custom layout, and responsive design. One of the earliest frontend projects built.',category:'Frontend',tech:'HTML, CSS',featured:0,order_index:11,github_url:null,live_url:null},
    {title:'C++ CGPA Calculator',description:'A console-based CGPA calculator with student records management and dynamic memory allocation. Built for DCS 213 coursework at CCTU.',category:'Systems',tech:'C++, Dynamic Memory, File I/O',featured:0,order_index:12,github_url:null,live_url:null},
    {title:'BankAccount System',description:'An object-oriented banking system in C++ with a full BankAccount class, transaction history, deposits, and withdrawals. Built to demonstrate clean OOP design principles.',category:'Systems',tech:'C++, OOP, Data Structures',featured:0,order_index:13,github_url:null,live_url:null},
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
