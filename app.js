const evidenceCopy={
  invoice:['Invoice fingerprint match','The normalized invoice content matches an already approved payment across four independent fields. The agent cannot release or cancel funds—only place a temporary hold.'],
  timing:['Timing anomaly','The second submission arrived 11 minutes after the approved invoice, outside this vendor’s normal monthly billing cadence. Timing increases risk but is not sufficient alone.'],
  history:['Vendor history','North Valley Systems has no prior duplicates in 18 months. This lowers confidence slightly and is why the agent proposes a reversible hold instead of cancellation.']
};
document.querySelectorAll('.evidence').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.evidence').forEach(x=>x.classList.remove('open'));
  button.classList.add('open');
  const [title,copy]=evidenceCopy[button.dataset.evidence];
  document.getElementById('evidenceDetail').innerHTML=`<b>${title}</b><p>${copy}</p>`;
}));
function resolveDecision(approved){
  const result=document.getElementById('result');
  result.className=`result show ${approved?'approved':'rejected'}`;
  result.innerHTML=approved
    ? '<b>Action approved.</b> Payment hold recorded under FIN-AP-07. Accounts Payable has been asked to verify the invoice; the complete evidence trace is now immutable in the audit log.'
    : '<b>Action rejected.</b> The payment remains scheduled. Your decision and rationale prompt have been recorded as an override for policy review.';
  document.getElementById('riskBadge').textContent=approved?'CONTROLLED':'REVIEWED';
  document.getElementById('riskBadge').style.background=approved?'#dff7e8':'#fbe5e3';
}
document.getElementById('approveBtn').addEventListener('click',()=>resolveDecision(true));
document.getElementById('rejectBtn').addEventListener('click',()=>resolveDecision(false));
