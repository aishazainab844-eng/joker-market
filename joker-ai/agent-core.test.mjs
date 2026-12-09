import test from "node:test";
import assert from "node:assert/strict";
import {runAgent} from "./agent-core.mjs";
import {createProviderRouter} from "./provider.mjs";
test("reads authorized tool then answers",async()=>{
 let calls=0;
 const model=createProviderRouter({primary:"mock",providers:{mock:async()=>++calls===1?{type:"tool",name:"health",args:{}}:{type:"answer",text:"Checked"}}});
 const r=await runAgent({request:"Check health",model,tools:{health:{mode:"read",description:"Health",run:async()=>({ok:true})}},context:{}});
 assert.equal(r.status,"answered");assert.equal(r.audit[0].status,"completed");
});
test("blocks write tool",async()=>{
 const r=await runAgent({request:"Change payment",model:async()=>({type:"tool",name:"pay",args:{}}),tools:{pay:{mode:"write",run:async()=>{throw Error("must not run")}}},context:{}});
 assert.equal(r.status,"blocked");assert.equal(r.audit.length,0);
});
test("rejects malformed provider result",async()=>{
 const model=createProviderRouter({primary:"mock",providers:{mock:async()=>({type:"unknown"})}});
 await assert.rejects(()=>model({}));
});
