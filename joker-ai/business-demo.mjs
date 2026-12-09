// Fictional demonstration only; never connects to real payment or order systems.
export function paymentDemo() {
 const order={reference:"DEMO-001",amountKobo:2500000,status:"pending"};
 const payment={reference:"DEMO-001",amountKobo:2500000,status:"success",simulated:true};
 const events=[{action:"inspect_order",status:order.status},{action:"inspect_payment",status:payment.status}];
 if(payment.simulated&&payment.reference===order.reference&&payment.amountKobo===order.amountKobo&&payment.status==="success"){
  order.status="simulated_paid";
  events.push({action:"simulate_reconciliation",status:"completed"});
 }
 events.push({action:"verify_simulated_order",status:order.status});
 return {mode:"fictional_sandbox",realMoney:false,liveChanges:false,order,events};
}
