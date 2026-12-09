// Server-side only. Host must supply an authenticated, tenant-scoped persistent store.
const kinds=new Set(["policy","incident","repair"]);
export function createBusinessMemory({store,tenantId,actorId}) {
 if(!tenantId||!actorId||!store) throw new Error("Authorized memory scope required");
 return {
  async remember({kind,text,source,verified=false}) {
   if(!kinds.has(kind)||typeof text!=="string"||!text.trim()||text.length>4000||typeof source!=="string"||!source.trim()) throw new Error("Invalid memory");
   // Verification must be performed by trusted host, never by model output.
   return store.insert({tenantId,actorId,kind,text,source,verified:verified===true,createdAt:new Date().toISOString()});
  },
  async recall(kind) {
   if(!kinds.has(kind)) throw new Error("Invalid memory category");
   const rows=await store.list({tenantId,kind,limit:20});
   return rows.filter(r=>r.tenantId===tenantId&&r.kind===kind&&r.verified===true).slice(0,20).map(({text,source,createdAt})=>({text,source,createdAt}));
  }
 };
}
