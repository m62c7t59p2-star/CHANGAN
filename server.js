const express = require('express');
const path = require('path');
const app = express();
app.use(express.json({limit:'32kb'}));
app.use(express.static(path.join(__dirname)));
const ownerToken = process.env.CHANGAN_OWNER_TOKEN;
function ownerOnly(req,res,next){
  if(!ownerToken) return res.status(503).json({ok:false,error:'owner_auth_not_configured'});
  const supplied = req.get('authorization') || '';
  if(supplied !== 'Bearer ' + ownerToken) return res.status(403).json({ok:false,error:'owner_only'});
  next();
}
app.get('/api/health',(req,res)=>res.json({ok:true,app:'CHANGAN',starlineConfigured:Boolean(process.env.STARLINE_APP_ID && process.env.STARLINE_APP_SECRET && process.env.STARLINE_LOGIN && process.env.STARLINE_PASSWORD)}));
app.get('/api/starline/status',ownerOnly,(req,res)=>res.status(503).json({ok:false,error:'starline_adapter_not_implemented',message:'Live StarLine authentication and telemetry adapter must be completed and tested.'}));
app.post('/api/starline/command',ownerOnly,(req,res)=>{
  const allowed = ['arm','disarm','engine_start','engine_stop'];
  if(!allowed.includes(req.body && req.body.action)) return res.status(400).json({ok:false,error:'invalid_action'});
  return res.status(423).json({ok:false,error:'commands_locked',message:'Vehicle commands are disabled until StarLine integration is validated.'});
});
const port = process.env.PORT || 3000;
app.listen(port,()=>console.log('CHANGAN server listening on '+port));