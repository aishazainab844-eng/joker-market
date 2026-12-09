// Trusted server only. Scope must be derived from authenticated authorization.
export function createSupabaseMemoryStore(client,{tenantId,actorId}) {
 if(!client||!tenantId||!actorId) throw Error("Authorized scope required");
 return {
 async insert(row){
  if(row.tenantId!==tenantId||row.actorId!==actorId) throw Error("Scope mismatch");
  const {data,error}=await client.from("jm_ai_business_memory").insert({tenant_id:tenantId,actor_id:actorId,kind:row.kind,body:row.text,source:row.source,verified:row.verified===true}).select("id").single();
  if(error) throw Error("Memory write failed");
  return data;
 },
 async list({tenantId:requested,kind,limit}){
  if(requested!==tenantId) throw Error("Scope mismatch");
  const {data,error}=await client.from("jm_ai_business_memory").select("tenant_id,kind,body,source,verified,created_at").eq("tenant_id",tenantId).eq("kind",kind).eq("verified",true).order("created_at",{ascending:false}).limit(Math.max(1,Math.min(20,Number.isInteger(limit)?limit:20)));
  if(error) throw Error("Memory read failed");
  return data.map(r=>({tenantId:r.tenant_id,kind:r.kind,text:r.body,source:r.source,verified:r.verified,createdAt:r.created_at}));
 }
 };
}
