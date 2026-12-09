import {runAgent} from "./agent-core.mjs";
import {createBusinessMemory} from "./memory.mjs";
import {createSupabaseMemoryStore} from "./supabase-memory.mjs";
// Server-only entry point. Host must authenticate admin and derive scope before calling.
export async function runEngineer({request,model,client,authorizedScope,readHealth}){
 if(authorizedScope?.role!=="admin"||!authorizedScope.actorId||authorizedScope.tenantId!=="joker-market") throw Error("Admin authorization required");
 const {tenantId,actorId}=authorizedScope;
 const memory=createBusinessMemory({store:createSupabaseMemoryStore(client,{tenantId,actorId}),tenantId,actorId});
 const tools={recall_memory:{mode:"read",description:"Recall verified business policies, incidents or repairs by kind",run:({kind})=>memory.recall(kind)}};
 if(typeof readHealth==="function") tools.read_health={mode:"read",description:"Read verified system health from trusted host",run:()=>readHealth()};
 return runAgent({request,model,tools,context:{tenantId,role:"engineer",mode:"read_only"},maxSteps:5});
}
