const express = require("express");
const { v4: uuidv4 } = require("uuid");
const store = require("./store");
const { calculateStats } = require("./stats");
const router = express.Router();
const validStatuses = ["Saved","Applied","OA","Interview","Final Round","Offer","Rejected"];
function normalizeApplication(body){ return { company: body.company?.trim(), role: body.role?.trim(), location: body.location?.trim() || "Not specified", locationType: body.locationType || "Not specified", salary: body.salary?.trim() || "Not specified", status: body.status || "Saved", applicationDate: body.applicationDate || new Date().toISOString().slice(0,10), followUpDate: body.followUpDate || "", jobLink: body.jobLink?.trim() || "", notes: body.notes?.trim() || "" }; }
function validateApplication(app){ const errors=[]; if(!app.company) errors.push("Company is required."); if(!app.role) errors.push("Role is required."); if(!validStatuses.includes(app.status)) errors.push("Invalid application status."); return errors; }
router.get("/", (req,res)=>{ let apps=store.getApplications(); const {status,search,locationType}=req.query; if(status && status!=="All") apps=apps.filter(a=>a.status===status); if(locationType && locationType!=="All") apps=apps.filter(a=>a.locationType===locationType); if(search){ const q=search.toLowerCase(); apps=apps.filter(a=>a.company.toLowerCase().includes(q)||a.role.toLowerCase().includes(q)||a.location.toLowerCase().includes(q)); } res.json(apps); });
router.get("/stats", (req,res)=>res.json(calculateStats(store.getApplications())));
router.get("/:id", (req,res)=>{ const app=store.findApplicationById(req.params.id); if(!app) return res.status(404).json({error:"Application not found."}); res.json(app); });
router.post("/", (req,res)=>{ const normalized=normalizeApplication(req.body); const errors=validateApplication(normalized); if(errors.length) return res.status(400).json({errors}); const application={id:uuidv4(),...normalized,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}; res.status(201).json(store.createApplication(application)); });
router.put("/:id", (req,res)=>{ const existing=store.findApplicationById(req.params.id); if(!existing) return res.status(404).json({error:"Application not found."}); const normalized=normalizeApplication({...existing,...req.body}); const errors=validateApplication(normalized); if(errors.length) return res.status(400).json({errors}); res.json(store.updateApplication(req.params.id, normalized)); });
router.delete("/:id", (req,res)=>{ const deleted=store.deleteApplication(req.params.id); if(!deleted) return res.status(404).json({error:"Application not found."}); res.json({message:"Application deleted successfully."}); });
module.exports=router;
