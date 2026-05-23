const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'portfolio.db.json');

let data = {
  projects: [],
  messages: [],
  admin: [],
  _nextId: { projects: 1, messages: 1, admin: 1 }
};

function load() {
  if (fs.existsSync(DB_PATH)) {
    try { data = JSON.parse(fs.readFileSync(DB_PATH, 'utf8')); } catch {}
  }
}

function save() {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

load();

if (!data.admin.find(a => a.username === (process.env.ADMIN_USERNAME || 'admin'))) {
  const adminUser = process.env.ADMIN_USERNAME || 'admin';
  const adminPass = process.env.ADMIN_PASSWORD || 'Admin@Portfolio2024!';
  data.admin.push({ id: data._nextId.admin++, username: adminUser, password: bcrypt.hashSync(adminPass, 10) });
  save();
}

if (data.projects.length === 0) {
  const projects = [
    { title: 'CampusGigs', description: 'A two-sided task marketplace for CCTU students with escrow wallets, MTN MoMo payments, real-time chat, dispute resolution, and a full admin panel. Built solo from scratch.', category: 'Full Stack', tech: 'Node.js, Express, SQLite, MTN MoMo, WebSockets, React', image: null, live_url: null, github_url: 'https://github.com/Admiral-pixal/CampusGigs', featured: 1, order_index: 1 },
    { title: 'Jarvis AI Assistant', description: 'A single-file holographic AI assistant with a sci-fi HUD interface, voice input/output, web search via Brave API, weather commands, and real-time responses powered by the Anthropic API and ElevenLabs voice synthesis.', category: 'Frontend', tech: 'HTML, CSS, Web Speech API, Anthropic API, ElevenLabs, Brave Search', image: null, live_url: null, github_url: null, featured: 1, order_index: 2 },
    { title: 'Forge Programming Language', description: 'A fully custom programming language designed from scratch — combining Python simplicity with Rust-style static typing. Includes a complete Lexer, Parser, and tree-walking interpreter built in Python.', category: 'Systems', tech: 'Python, Compiler Design, Lexer, Parser, AST', image: null, live_url: null, github_url: null, featured: 1, order_index: 3 },
    { title: 'Irregular Income Money App', description: 'An MVP fintech app designed for people with irregular income streams to track, budget, and plan finances smartly.', category: 'Full Stack', tech: 'Node.js, Express, JavaScript', image: null, live_url: null, github_url: null, featured: 1, order_index: 4 },
    { title: '3D Chess with AI', description: 'A fully playable 3D chess game with an AI opponent, move validation, and difficulty settings — rendered entirely in the browser.', category: 'Frontend', tech: 'JavaScript, CSS3D, Chess Engine', image: null, live_url: null, github_url: null, featured: 0, order_index: 5 },
    { title: 'Browser Game with Leaderboard', description: 'A browser-based game featuring real-time score tracking and a persistent leaderboard system.', category: 'Frontend', tech: 'HTML, CSS, JavaScript', image: null, live_url: null, github_url: null, featured: 0, order_index: 6 },
    { title: 'AI WhatsApp Chatbot', description: 'An AI-powered WhatsApp chatbot built using Meta Business API with webhook-based message handling and automated responses.', category: 'Full Stack', tech: 'Node.js, Meta API, Webhooks', image: null, live_url: null, github_url: null, featured: 0, order_index: 7 },
    { title: 'ICT Market Analysis Platform', description: 'A market research and analysis platform for the ICT sector with data visualization and reporting.', category: 'Full Stack', tech: 'Node.js, Express, JavaScript', image: null, live_url: null, github_url: null, featured: 0, order_index: 8 },
    { title: 'Romantic Gesture App', description: 'An interactive HTML experience featuring animated scenes, emotional storytelling, and a fully custom UI built from scratch as a personal creative project.', category: 'Frontend', tech: 'HTML, CSS, JavaScript', image: null, live_url: null, github_url: null, featured: 0, order_index: 9 },
    { title: 'Pop Quiz App', description: 'A fun interactive quiz app with timed questions, score tracking, and animated feedback — built as a personalized gift project.', category: 'Frontend', tech: 'HTML, CSS, JavaScript', image: null, live_url: null, github_url: null, featured: 0, order_index: 10 },
    { title: 'Majesty Food Menu', description: 'A fully designed digital food menu with image integration, custom layout, and responsive design — one of the first frontend projects that sparked a passion for UI development.', category: 'Frontend', tech: 'HTML, CSS', image: null, live_url: null, github_url: null, featured: 0, order_index: 11 },
    { title: 'C++ CGPA Calculator', description: 'A console-based CGPA calculator with student records management, dynamic memory allocation, and persistent data — built for DCS 213 coursework at CCTU.', category: 'Systems', tech: 'C++, Dynamic Memory, File I/O', image: null, live_url: null, github_url: null, featured: 0, order_index: 12 },
    { title: 'BankAccount System', description: 'An object-oriented banking system in C++ with a full BankAccount class, transaction history, deposits, and withdrawals — demonstrating clean OOP design principles.', category: 'Systems', tech: 'C++, OOP, Data Structures', image: null, live_url: null, github_url: null, featured: 0, order_index: 13 },
  ];
  projects.forEach(p => {
    data.projects.push({ id: data._nextId.projects++, ...p, created_at: new Date().toISOString() });
  });
  save();
}

const dbObj = {
  getProjects: () => [...data.projects].sort((a, b) => a.order_index - b.order_index),
  getFeatured: () => data.projects.filter(p => p.featured).sort((a, b) => a.order_index - b.order_index),
  getProject: id => data.projects.find(p => p.id === parseInt(id)),
  addProject: p => {
    const proj = { id: data._nextId.projects++, ...p, created_at: new Date().toISOString() };
    data.projects.push(proj); save(); return proj;
  },
  updateProject: (id, p) => {
    const i = data.projects.findIndex(x => x.id === parseInt(id));
    if (i === -1) return false;
    data.projects[i] = { ...data.projects[i], ...p }; save(); return true;
  },
  deleteProject: id => {
    data.projects = data.projects.filter(p => p.id !== parseInt(id)); save();
  },
  getMessages: () => [...data.messages].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)),
  addMessage: m => {
    const msg = { id: data._nextId.messages++, ...m, read: 0, created_at: new Date().toISOString() };
    data.messages.push(msg); save(); return msg;
  },
  markRead: id => {
    const m = data.messages.find(x => x.id === parseInt(id));
    if (m) { m.read = 1; save(); }
  },
  deleteMessage: id => {
    data.messages = data.messages.filter(m => m.id !== parseInt(id)); save();
  },
  getAdmin: username => data.admin.find(a => a.username === username),
};

module.exports = dbObj;
