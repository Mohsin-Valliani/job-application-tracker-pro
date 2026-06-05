const fs = require("fs");
const path = require("path");
const dataDir = path.join(__dirname, "..", "data");
const filePath = path.join(dataDir, "applications.json");
function ensureFile(){ if(!fs.existsSync(dataDir)) fs.mkdirSync(dataDir); if(!fs.existsSync(filePath)) fs.writeFileSync(filePath,"[]"); }
function getApplications(){ ensureFile(); return JSON.parse(fs.readFileSync(filePath,"utf8")); }
function saveApplications(applications){ ensureFile(); fs.writeFileSync(filePath, JSON.stringify(applications,null,2)); }
function findApplicationById(id){ return getApplications().find(a => a.id === id); }
function createApplication(application){ const apps=getApplications(); apps.unshift(application); saveApplications(apps); return application; }
function updateApplication(id, updatedFields){ const apps=getApplications(); const i=apps.findIndex(a=>a.id===id); if(i===-1) return null; apps[i]={...apps[i],...updatedFields,updatedAt:new Date().toISOString()}; saveApplications(apps); return apps[i]; }
function deleteApplication(id){ const apps=getApplications(); const filtered=apps.filter(a=>a.id!==id); if(filtered.length===apps.length) return false; saveApplications(filtered); return true; }
module.exports={getApplications,findApplicationById,createApplication,updateApplication,deleteApplication};
