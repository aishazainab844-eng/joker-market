// Server-side only. Trusted host supplies preapproved recovery handlers.
export async function recover({incident,handlers,enabled=false}) {
 if(!enabled) return {status:"disabled"};
 const handler=Object.hasOwn(handlers,incident?.kind)?handlers[incident.kind]:null;
 if(!handler||handler.approved!==true) return {status:"escalate",reason:"No approved recovery"};
 try {
  if(await handler.verify(incident)===true) return {status:"already_healthy"};
  if(handler.reversible!==true) return {status:"escalate",reason:"Recovery not reversible"};
  const checkpoint=await handler.checkpoint(incident);
  try {
   await handler.repair(incident,checkpoint);
   if(await handler.verify(incident)===true) return {status:"recovered"};
  } catch {}
  try {
   await handler.rollback(incident,checkpoint);
   return {status:"escalate",rollbackCompleted:true};
  } catch {
   return {status:"critical",rollbackCompleted:false};
  }
 } catch {
  return {status:"escalate",reason:"Recovery preparation failed"};
 }
}
