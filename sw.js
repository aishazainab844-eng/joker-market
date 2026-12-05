self.addEventListener("install",()=>self.skipWaiting());self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));self.addEventListener("fetch",e=>{if(e.request.mode==="navigate"&&new URL(e.request.url).origin===self.location.origin)e.respondWith(fetch(e.request).catch(()=>new Response("<h1>Joker Market</h1><p>You are offline. Reconnect to continue shopping.</p>",{headers:{"Content-Type":"text/html; charset=utf-8"}})));});

self.addEventListener("push",event=>{
 let payload={};try{payload=event.data?.json()||{};}catch{}
 const categories={payment_pending:"Payment requires attention",payment_failed:"Payment requires attention",payment_success:"Payment update",order_new:"New order update",withdrawal:"Withdrawal request update",delivery:"Delivery update",security:"Account security alert",refund:"Refund update",test:"Test notification"};
 const title=Object.prototype.hasOwnProperty.call(categories,payload.type)?categories[payload.type]:"Account update";
 event.waitUntil(self.registration.showNotification("Joker Market — "+title,{body:"Open Joker Market and sign in to view details.",icon:new URL("joker-192.png",self.registration.scope).href,tag:"jm-"+(Object.prototype.hasOwnProperty.call(categories,payload.type)?payload.type:"update")}));
});
self.addEventListener("notificationclick",event=>{
 event.notification.close();
 const url=new URL("./",self.registration.scope).href;
 event.waitUntil((async()=>{const windows=await self.clients.matchAll({type:"window",includeUncontrolled:true});for(const client of windows){if(client.url.startsWith(self.registration.scope)){await client.focus();return;}}await self.clients.openWindow(url);})());
});
