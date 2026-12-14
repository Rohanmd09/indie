const ACCOUNT={name:'INDUS ONE BUSINESS',number:'259849958717',customerId:'259849958717',holder:'SRI AMRUTHA VENTURES',address:'BANASWADI MAIN ROAD, BANGALORE, KARNATAKA 560043',branch:'Bangalore Banaswadi',ifsc:'INDB0001533',type:'CURRENT / BUSINESS',currency:'INR',upi:'amrutha@indus',email:'daganesan1979@gmail.com'};
/* ===== EmailJS CONFIG – replace these 3 values with your own ===== */
const EMAILJS_PUBLIC_KEY = 'h9pzzLBBlSihMv2fH';
const EMAILJS_SERVICE_ID = 'service_ki8os2r';
const EMAILJS_TEMPLATE_ID = 'template_lvzr9tb';
/* ================================================================ */
const BANKS={SBIN:'State Bank of India',HDFC:'HDFC Bank',ICIC:'ICICI Bank',UTIB:'Axis Bank',YESB:'Yes Bank',INDB:'IndusInd Bank',KKBK:'Kotak Mahindra Bank',PUNB:'Punjab National Bank'};
const state={balance:0,fdBalance:0,balHidden:true,filter:'all',rail:'IMPS',tenure:12,pending:null,reviewFrom:'upi',mpin:'',payees:[],txns:[]};
function seedTxns(){const data=[[0,'NEFT/INDB0001533/CR/CLIENT PAYMENT/ACME EXPORTS',0,4500000,'NEFT'],[0,'UPI/882211009933/DR/VENDOR/UTIB/store@oksbi',185000,0,'UPI'],[1,'IMPS/334455667788/CR/INVOICE SETTLE/HDFC0001234',0,2200000,'IMPS'],[1,'RTGS/RTGS9988776655/DR/MACHINERY/SBIN0005678',1250000,0,'RTGS'],[2,'NEFT/INDB0001533/CR/SALES RECEIPT/NORTHWIND',0,875000,'NEFT'],[3,'UPI/556677889900/DR/LOGISTICS/YESB/ship@ybl',42000,0,'UPI'],[4,'IMPS/112233445566/DR/SALARY BATCH/ICIC0009012',680000,0,'IMPS'],[5,'NEFT/INDB0001533/CR/GST REFUND/GOVT',0,156000,'NEFT'],[7,'RTGS/RTGS5544332211/CR/PROJECT MILESTONE/HDFC',0,3500000,'RTGS'],[8,'UPI/998877665544/DR/OFFICE SUPPLY/SBIN/mart@oksbi',28500,0,'UPI'],[10,'NEFT/INDB0001533/DR/RENT DEC/LANDLORD',175000,0,'NEFT'],[12,'IMPS/778899001122/CR/CONSULTING FEE/CLIENT',0,450000,'IMPS'],[14,'UPI/443322110099/DR/FUEL FLEET/IOCL@ybl',65000,0,'UPI'],[18,'NEFT/INDB0001533/CR/EXPORT LC PROCEEDS',0,8200000,'NEFT'],[20,'RTGS/RTGS1122334455/DR/RAW MATERIAL/SUPPLIER',2100000,0,'RTGS'],[22,'IMPS/667788990011/CR/INTEREST CREDIT/INDUSIND',0,41250.75,'IMPS'],[25,'UPI/123456789012/DR/SOFTWARE SUB/ADOBE@oksbi',18999,0,'UPI'],[28,'NEFT/INDB0001533/DR/PF ESI PAYMENT',95000,0,'NEFT']];const now=new Date();const list=data.map(([days,desc,w,d,mode],i)=>{const dt=new Date(now);dt.setDate(dt.getDate()-days);return{id:'t'+i,date:dt,desc,amount:(Number(d)||0)>0?Number(d):-Number(w),withdraw:Number(w)||0,deposit:Number(d)||0,balance:0,mode,ref:'S'+String(88000000+i*417).slice(0,9)};});const chrono=list.slice().sort((a,b)=>a.date-b.date);let run=0;chrono.forEach(t=>{run=Math.round((run-t.withdraw+t.deposit)*100)/100;t.balance=run;});return list.sort((a,b)=>b.date-a.date);}
function inr(n,dig=2){const sign=n<0?'-':'';return sign+'₹'+Math.abs(n).toLocaleString('en-IN',{minimumFractionDigits:dig,maximumFractionDigits:dig});}
function fmtAmt(n){if(!n&&n!==0)return'';return Number(n).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});}
function dateLabel(d){return d.toLocaleDateString('en-IN',{day:'2-digit',month:'short'}).toUpperCase();}
function dateFull(d){return d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}).replace(/ /g,'-');}
function coolingLeft(p){return Math.max(0,30*60*1000-(Date.now()-p.addedAt));}
function maskAcc(a){return'••••'+String(a).slice(-4);}
function refNo(){return'INDB'+Date.now().toString().slice(-10);}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function go(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));let el=document.getElementById(id);if(id==='rewards'||id==='help'){if(!el){el=document.createElement('section');el.id=id;el.className='screen';document.getElementById('app').insertBefore(el,document.getElementById('bottomNav'));}if(id==='rewards'){el.innerHTML=`<header class="topbar"><button type="button" class="back" data-go="home"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg></button><h1>Rewards</h1><span class="spacer"></span></header><div class="scroll simple-body"><h2>indie Rewards</h2><p>Business rewards on eligible spends.</p><p style="margin-top:16px;font-size:28px;font-weight:700;color:#C41230">18,450 pts</p></div>`;}else{el.innerHTML=`<header class="topbar"><button type="button" class="back" data-go="home"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg></button><h1>Help</h1><span class="spacer"></span></header><div class="scroll simple-body"><h2>Phone Banking 24×7</h2><p>IndusInd Bank customer care</p><a class="help-phone" href="tel:18602677777">1860-267-7777</a><p style="margin-top:16px">reachus@indusind.com</p></div>`;}bindClicks(el);}if(!el)return;el.classList.add('active');document.querySelectorAll('.nav').forEach(n=>n.classList.remove('on'));document.querySelector(`.nav[data-go="${id}"]`)?.classList.add('on');if(id==='statements'){renderTxnList();document.getElementById('stmtBal').textContent=inr(state.balance);}if(id==='home')renderHomeTxns();if(id==='payees')renderPayees();if(id==='rail'||id==='upi')updateAvail();if(id==='fd')updateFdMaturity();if(id==='bills')renderBills();if(id==='accounts')renderAccounts();}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove('show'),2400);}
function toggleBal(){state.balHidden=!state.balHidden;const el=document.getElementById('balText');el.textContent=state.balHidden?'XXXX':inr(state.balance);el.style.letterSpacing=state.balHidden?'.06em':'0';el.style.fontSize=state.balHidden?'26px':'22px';}
function updateAvail(){const t='Available balance '+inr(state.balance);const a=document.getElementById('availUpi');const b=document.getElementById('availRail');if(a)a.textContent=t;if(b)b.textContent=t;}
function updateBalDisplay(){if(!state.balHidden){const el=document.getElementById('balText');if(el){el.textContent=inr(state.balance);el.style.letterSpacing='0';el.style.fontSize='22px';}}updateAvail();const sb=document.getElementById('stmtBal');if(sb)sb.textContent=inr(state.balance);}
function txnRow(t){const parts=dateLabel(t.date).split(' ');const cls=t.amount<0?'out':'in';const amt=(t.amount<0?'-':'+')+inr(Math.abs(t.amount));return`<div class="txn"><div class="txn-d">${parts[0]||''}<br>${parts[1]||''}</div><div class="txn-m"><div class="txn-desc">${escapeHtml(t.desc)}</div></div><div class="txn-a ${cls}">${amt}</div></div>`;}
function periodStart(period){const d=new Date();d.setHours(0,0,0,0);if(period==='month')d.setDate(1);else if(period==='3m')d.setMonth(d.getMonth()-3);else if(period==='6m')d.setMonth(d.getMonth()-6);else if(period==='1y')d.setFullYear(d.getFullYear()-1);else if(period==='fy'){const y=d.getMonth()>=3?d.getFullYear()-1:d.getFullYear()-2;d.setFullYear(y,3,1);}return d;}
function periodLabel(p){return({month:'This Month','3m':'Last 3 Months','6m':'Last 6 Months','1y':'Last 1 Year',fy:'Last Financial Year'}[p]||p);}
function periodRangeText(period){return`${dateFull(periodStart(period))} To ${dateFull(new Date())}`;}
function filteredTxns(){let list=state.txns.slice();if(state.filter==='in')list=list.filter(t=>t.amount>0);if(state.filter==='out')list=list.filter(t=>t.amount<0);const period=document.getElementById('period')?.value||'6m';return list.filter(t=>t.date>=periodStart(period));}
function renderHomeTxns(){const box=document.getElementById('homeTxns');if(!box)return;const recent=state.txns.slice(0,3);box.innerHTML=recent.length?recent.map(txnRow).join(''):'<p class="hint" style="padding:12px 0">No recent transactions</p>';}
function renderTxnList(){const box=document.getElementById('txnList');if(!box)return;const rows=filteredTxns();box.innerHTML=rows.length?rows.map(txnRow).join(''):'<p class="hint">No transactions in this period.</p>';}
function downloadCsv(){const period=document.getElementById('period')?.value||'6m';const rows=filteredTxns().slice().sort((a,b)=>a.date-b.date);runLoading('Preparing CSV statement…',()=>{const header='Date,Particulars,Chq/Ref No,Withdrawal,Deposit,Balance\n';const body=rows.map(t=>{const d=t.date.toISOString().slice(0,10);return`${d},"${t.desc.replace(/"/g,'""')}",${t.ref||''},${t.withdraw||''},${t.deposit||''},${t.balance??''}`;}).join('\n');saveBlob(`IndusInd-Statement-${ACCOUNT.number}.csv`,new Blob([header+body],{type:'text/csv;charset=utf-8'}));go('success');document.getElementById('okTitle').textContent='CSV Downloaded';document.getElementById('okMsg').textContent=`${periodLabel(period)} · ${rows.length} transactions`;document.getElementById('okCard').innerHTML=`<div><b>Account</b> ${ACCOUNT.number}</div><div><b>Balance</b> ${inr(state.balance)}</div>`;},1800);}
function downloadPdf(){const period=document.getElementById('period')?.value||'6m';const rows=filteredTxns().slice().sort((a,b)=>a.date-b.date);runLoading('Preparing PDF statement…',()=>{openOfficialStatement(rows,period);go('success');document.getElementById('okTitle').textContent='Statement Ready';document.getElementById('okMsg').textContent=`${periodLabel(period)} · ${rows.length} transactions`;document.getElementById('okCard').innerHTML=`<div><b>Account</b> ${ACCOUNT.number}</div><div><b>Balance</b> ${inr(state.balance)}</div><div><b>Use Print → Save as PDF</b></div>`;},1800);}



function buildStatementText(){
  const period = document.getElementById('period')?.value || '6m';
  const rows = filteredTxns().slice().sort((a,b) => a.date - b.date);
  const lines = [];
  lines.push('INDUSIND BANK - ACCOUNT STATEMENT');
  lines.push('================================');
  lines.push('Account Holder : ' + ACCOUNT.holder);
  lines.push('Account Number : ' + ACCOUNT.number);
  lines.push('Account Type   : ' + ACCOUNT.type);
  lines.push('Branch         : ' + ACCOUNT.branch);
  lines.push('IFSC           : ' + ACCOUNT.ifsc);
  lines.push('Period         : ' + periodLabel(period));
  lines.push('Generated on   : ' + dateFull(new Date()));
  lines.push('Available Bal. : ' + inr(state.balance));
  lines.push('');
  lines.push('Date       | Particulars                              | Debit        | Credit       | Balance');
  lines.push('-----------|------------------------------------------|--------------|--------------|---------------');
  if (!rows.length) {
    lines.push('(No transactions in this period)');
  } else {
    rows.forEach(t => {
      const d = dateFull(t.date);
      const desc = (t.desc || '').slice(0, 40).padEnd(40);
      const deb = (t.withdraw ? fmtAmt(t.withdraw) : '').padStart(12);
      const cre = (t.deposit ? fmtAmt(t.deposit) : '').padStart(12);
      const bal = inr(t.balance).padStart(14);
      lines.push(d + ' | ' + desc + ' | ' + deb + ' | ' + cre + ' | ' + bal);
    });
  }
  lines.push('');
  lines.push('Total transactions: ' + rows.length);
  lines.push('This is a system generated statement from indie (IndusInd Bank simulation).');
  return lines.join('\n');
}

function sendStatementEmail(){
  if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY' || EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' || EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID') {
    toast('EmailJS not configured. Please add your keys in app.js');
    return;
  }
  const toEmail = ACCOUNT.email;
  if (!toEmail) {
    toast('No email address set');
    return;
  }

  const period = document.getElementById('period')?.value || '6m';
  const rows = filteredTxns();
  const statement = buildStatementText();

  runLoading('Sending statement to ' + toEmail + '…', () => {
    emailjs.init(EMAILJS_PUBLIC_KEY);
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      to_email: toEmail,
      to_name: ACCOUNT.holder,
      from_name: 'indie – IndusInd Bank',
      subject: 'Account Statement – ' + ACCOUNT.number + ' (' + periodLabel(period) + ')',
      message: statement,
      account_number: ACCOUNT.number,
      balance: inr(state.balance),
      txn_count: String(rows.length),
      period: periodLabel(period)
    }).then(() => {
      go('success');
      document.getElementById('okTitle').textContent = 'Statement Sent';
      document.getElementById('okMsg').textContent = 'Statement emailed to ' + toEmail;
      document.getElementById('okCard').innerHTML =
        '<div><b>Account</b> ' + ACCOUNT.number + '</div>' +
        '<div><b>Period</b> ' + periodLabel(period) + '</div>' +
        '<div><b>Transactions</b> ' + rows.length + '</div>' +
        '<div><b>Sent to</b> ' + toEmail + '</div>';
    }).catch(err => {
      console.error(err);
      toast('Failed to send email. Check EmailJS config / console');
    });
  }, 1000);
}

function openOfficialStatement(rows,period){const genDate=dateFull(new Date());const range=periodRangeText(period);const html=`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>IndusInd Bank – Statement of Account</title>
<style>
@page{size:A4;margin:12mm}
body{font-family:Arial,sans-serif;font-size:11px;color:#111;margin:0}
.page{max-width:210mm;margin:0 auto;padding:8px}
.header{background:#C41230;color:#fff;display:flex;justify-content:space-between;align-items:center;padding:14px 18px}
.header .bank{font-size:22px;font-weight:700}
.header .title{font-size:16px;font-style:italic;font-weight:600}
.info{display:grid;grid-template-columns:1.1fr 1fr;gap:12px;margin:14px 0}
.box{border:1px solid #333;padding:10px 12px;min-height:110px}
.box .name{font-weight:700;font-size:13px;margin-bottom:6px;text-transform:uppercase}
.meta{width:100%;border-collapse:collapse}
.meta td{padding:2px 0}.meta td:first-child{width:44%}
table.tx{width:100%;border-collapse:collapse;font-size:10px}
table.tx th{background:#C41230;color:#fff;padding:7px 6px;text-align:left}
table.tx td{border:1px solid #ccc;padding:5px 6px}
table.tx .num{text-align:right}
table.tx tr:nth-child(even) td{background:#faf7f7}
.foot{margin-top:10px;font-size:10px;display:flex;justify-content:space-between}
.disc{border:1px solid #333;padding:8px 10px;margin-top:10px;font-size:9px;line-height:1.4}
.actions{position:sticky;top:0;background:#fff;padding:10px;border-bottom:1px solid #ddd;display:flex;gap:10px;justify-content:center}
.actions button{background:#C41230;color:#fff;border:0;padding:10px 18px;border-radius:6px;font-weight:600;cursor:pointer}
@media print{.actions{display:none!important}body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body>
<div class="actions"><button onclick="window.print()">Print / Save as PDF</button><button style="background:#444" onclick="window.close()">Close</button></div>
<div class="page">
<div class="header"><div class="bank">IndusInd Bank</div><div class="title">Statement of Account</div></div>
<div class="info">
<div class="box"><div class="name">${escapeHtml(ACCOUNT.holder)}</div><div>${escapeHtml(ACCOUNT.address)}</div><div style="margin-top:6px">IFSC: ${ACCOUNT.ifsc}</div></div>
<div class="box"><table class="meta">
<tr><td>Generation Date</td><td>:</td><td>${genDate}</td></tr>
<tr><td>Period</td><td>:</td><td>${range}</td></tr>
<tr><td>Customer Id</td><td>:</td><td>${ACCOUNT.customerId}</td></tr>
<tr><td>Account No.</td><td>:</td><td>${ACCOUNT.number}</td></tr>
<tr><td>Account Type</td><td>:</td><td>${ACCOUNT.type}</td></tr>
<tr><td>Currency</td><td>:</td><td>${ACCOUNT.currency}</td></tr>
<tr><td>Effective Available Balance</td><td>:</td><td>${fmtAmt(state.balance)}</td></tr>
</table></div></div>
<table class="tx"><thead><tr>
<th>Date</th><th>Particulars</th><th>Chq./Ref.No.</th><th class="num">Withdrawal</th><th class="num">Deposit</th><th class="num">Balance</th>
</tr></thead><tbody>
${rows.map(t=>`<tr>
<td>${dateFull(t.date)}</td><td>${escapeHtml(t.desc)}</td><td>${escapeHtml(t.ref||'')}</td>
<td class="num">${t.withdraw?fmtAmt(t.withdraw):''}</td>
<td class="num">${t.deposit?fmtAmt(t.deposit):''}</td>
<td class="num">${t.balance!=null?fmtAmt(t.balance):''}</td>
</tr>`).join('')||'<tr><td colspan="6">No transactions</td></tr>'}
</tbody></table>
<div class="foot"><span>Available balance as on ${genDate}</span><span>Page : 1 / 1</span></div>
<div class="disc">
This is a system generated statement and does not require signature. Phone Banking: 1860-267-7777 · reachus@indusind.com · www.indusind.com<br>
Registered office: INDUSIND BANK LTD, 2401, General Thimmayya Road (Cantonment), Pune-411001. CIN: L65191PN1994PLC076333
</div></div></body></html>`;
const w=window.open('','_blank');if(!w){toast('Allow pop-ups for statement');saveBlob(`IndusInd-Statement-${ACCOUNT.number}.html`,new Blob([html],{type:'text/html'}));return;}w.document.write(html);w.document.close();}
function saveBlob(name,blob){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}
function startRail(rail){state.rail=rail;document.getElementById('railTitle').textContent=rail+' Transfer';fillPayeeSelect();go('rail');}
function fillPayeeSelect(){const sel=document.getElementById('payeeSel');if(!sel)return;sel.innerHTML='<option value="">— Choose payee —</option>';state.payees.forEach(p=>{const cool=coolingLeft(p);const opt=document.createElement('option');opt.value=p.id;opt.textContent=cool>0?`${p.name} · cooling ${Math.ceil(cool/60000)}m`:`${p.name} · ${p.ifsc}`;if(cool>0)opt.disabled=true;sel.appendChild(opt);});}
function payUPI(){const id=(document.getElementById('upiId').value||'').trim();const amount=Number(document.getElementById('upiAmt').value);const note=(document.getElementById('upiNote').value||'').trim();if(!id)return toast('Enter UPI ID or mobile');if(!id.includes('@')&&!/^\d{10}$/.test(id))return toast('Enter valid UPI ID or 10-digit mobile');if(!amount||amount<=0)return toast('Enter a valid amount');if(amount>100000)return toast('UPI limit is ₹1,00,000');if(amount>state.balance)return toast('Insufficient balance');state.pending={mode:'UPI',toName:id.includes('@')?id.split('@')[0]:id,toDetail:id,amount,note:note||'UPI payment'};state.reviewFrom='upi';showReview();}
function payRail(){const pid=document.getElementById('payeeSel').value;const amount=Number(document.getElementById('railAmt').value);const note=(document.getElementById('railNote').value||'').trim();if(!pid)return toast('Select a payee');if(!amount||amount<=0)return toast('Enter a valid amount');if(state.rail==='RTGS'&&amount<200000)return toast('RTGS minimum is ₹2,00,000');if(state.rail==='IMPS'&&amount>500000)return toast('IMPS limit is ₹5,00,000');if(amount>state.balance)return toast('Insufficient balance');const p=state.payees.find(x=>x.id===pid);if(!p)return toast('Payee not found');if(coolingLeft(p)>0)return toast('Payee in cooling period');state.pending={mode:state.rail,toName:p.name,toDetail:`${p.ifsc} / ${maskAcc(p.account)}`,amount,note:note||state.rail+' transfer'};state.reviewFrom='rail';showReview();}
function payBill(){const title=document.getElementById('billTitle').textContent;const amount=Number(document.getElementById('billAmt').value);const ref=(document.getElementById('billRef').value||'').trim()||'consumer';if(!amount||amount<=0)return toast('Enter amount');if(amount>state.balance)return toast('Insufficient balance');state.pending={mode:'UPI',toName:title,toDetail:ref,amount,note:'Bill payment'};state.reviewFrom='bill-pay';showReview();}
function payScan(){if(12500>state.balance)return toast('Insufficient balance');state.pending={mode:'UPI',toName:'Vendor QR',toDetail:'vendor@ybl',amount:12500,note:'QR payment'};state.reviewFrom='scan';showReview();}
function showReview(){const p=state.pending;if(!p)return toast('Nothing to confirm');document.getElementById('revAmt').textContent=inr(p.amount);document.getElementById('revCard').innerHTML=`<div><span>To</span><b>${escapeHtml(p.toName)}</b></div><div><span>Details</span><b>${escapeHtml(p.toDetail)}</b></div><div><span>From</span><b>${ACCOUNT.name}</b></div><div><span>Mode</span><b>${p.mode}</b></div><div><span>Remarks</span><b>${escapeHtml(p.note)}</b></div><div><span>Charges</span><b>₹0</b></div>`;go('review');}
function confirmPay(){const p=state.pending;if(!p)return toast('Session expired');if(p.amount>state.balance)return toast('Insufficient balance');runLoading('Processing your '+p.mode+' payment…',()=>{state.balance=Math.round((state.balance-p.amount)*100)/100;const r=refNo();state.txns.unshift({id:'t'+Date.now(),date:new Date(),desc:`${p.mode}/${r}/DR/${String(p.toName).slice(0,12).toUpperCase()}/${p.toDetail}`,amount:-p.amount,withdraw:p.amount,deposit:0,balance:state.balance,mode:p.mode,ref:r});persist();updateBalDisplay();go('success');document.getElementById('okTitle').textContent='Transfer Successful';document.getElementById('okMsg').textContent=`${inr(p.amount)} sent via ${p.mode}`;document.getElementById('okCard').innerHTML=`<div><b>To</b> ${escapeHtml(p.toName)}</div><div><b>Details</b> ${escapeHtml(p.toDetail)}</div><div><b>Mode</b> ${p.mode}</div><div><b>Ref No.</b> ${r}</div><div><b>Balance</b> ${inr(state.balance)}</div>`;state.pending=null;},2800);}
function addMoney(){const amount=Number(document.getElementById('addAmt').value);if(!amount||amount<100)return toast('Minimum ₹100');runLoading('Crediting your account…',()=>{state.balance=Math.round((state.balance+amount)*100)/100;state.txns.unshift({id:'t'+Date.now(),date:new Date(),desc:'IMPS/ADD MONEY/CR/SELF FUNDING',amount,withdraw:0,deposit:amount,balance:state.balance,mode:'IMPS',ref:refNo()});persist();updateBalDisplay();go('success');document.getElementById('okTitle').textContent='Money Added';document.getElementById('okMsg').textContent=`${inr(amount)} credited`;document.getElementById('okCard').innerHTML=`<div><b>New Balance</b> ${inr(state.balance)}</div>`;},2000);}
function bookFD(){const amount=Number(document.getElementById('fdAmt').value);if(!amount||amount<1000)return toast('Minimum FD ₹1,000');if(amount>state.balance)return toast('Insufficient balance');runLoading('Booking fixed deposit…',()=>{state.balance=Math.round((state.balance-amount)*100)/100;state.fdBalance+=amount;state.txns.unshift({id:'t'+Date.now(),date:new Date(),desc:`FD/BOOK/${state.tenure}M/INDUSIND DEPOSIT`,amount:-amount,withdraw:amount,deposit:0,balance:state.balance,mode:'NEFT',ref:refNo()});persist();updateBalDisplay();document.getElementById('fdBal').textContent=inr(state.fdBalance,0);go('success');document.getElementById('okTitle').textContent='FD Booked';document.getElementById('okMsg').textContent=`${inr(amount,0)} for ${state.tenure} months @ 7.25%`;document.getElementById('okCard').innerHTML=`<div><b>Principal</b> ${inr(amount,0)}</div><div><b>Tenure</b> ${state.tenure}m</div>`;},2500);}
function updateFdMaturity(){const amount=Number(document.getElementById('fdAmt')?.value)||0;const maturity=amount*Math.pow(1+0.0725/4,4*(state.tenure/12));const box=document.getElementById('fdMaturity');if(box)box.innerHTML=`<div><span>Rate</span><b>7.25% p.a.</b></div><div><span>Maturity</span><b>${inr(maturity)}</b></div><div><span>Available</span><b>${inr(state.balance)}</b></div>`;}
function runLoading(msg,onDone,ms=2500){document.getElementById('loadMsg').textContent=msg;document.getElementById('s1')?.classList.add('on');document.getElementById('s2')?.classList.remove('on');document.getElementById('s3')?.classList.remove('on');go('loading');setTimeout(()=>document.getElementById('s2')?.classList.add('on'),ms*0.35);setTimeout(()=>document.getElementById('s3')?.classList.add('on'),ms*0.7);setTimeout(()=>{try{onDone();}catch(e){console.error(e);toast('Something went wrong');go('home');}},ms);}
function renderPayees(){const box=document.getElementById('payeeList');if(!box)return;box.innerHTML=state.payees.map(p=>{const cool=coolingLeft(p);const badge=cool>0?`<span class="badge cool">Cooling ${Math.ceil(cool/60000)} min</span>`:`<span class="badge ok">Verified</span>`;const initials=p.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();return`<div class="payee"><div class="avatar-p">${initials}</div><div class="pinfo"><div class="pname">${escapeHtml(p.name)}</div><div class="pdet">${p.ifsc} · ${maskAcc(p.account)}</div>${badge}</div><button type="button" class="del" data-del="${p.id}">🗑</button></div>`;}).join('')+'<p class="note">New payees usable after 30 minutes.</p>';box.querySelectorAll('[data-del]').forEach(btn=>{btn.onclick=()=>{if(!confirm('Remove payee?'))return;state.payees=state.payees.filter(p=>p.id!==btn.dataset.del);persist();renderPayees();};});}
function detectBank(){const ifsc=(document.getElementById('pIfsc').value||'').toUpperCase();document.getElementById('pBank').value=BANKS[ifsc.slice(0,4)]||(ifsc.length>=4?'Other Bank':'');}
function savePayee(){const name=(document.getElementById('pName').value||'').trim();const acc=(document.getElementById('pAcc').value||'').trim();const acc2=(document.getElementById('pAcc2').value||'').trim();const ifsc=(document.getElementById('pIfsc').value||'').trim().toUpperCase();if(name.length<3)return toast('Enter name');if(acc.length<8)return toast('Enter account number');if(acc!==acc2)return toast('Account numbers do not match');if(!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc))return toast('Invalid IFSC');state.payees.unshift({id:'p'+Date.now(),name,account:acc,ifsc,bank:BANKS[ifsc.slice(0,4)]||'Other Bank',addedAt:Date.now()});persist();toast('Payee saved · 30 min cooling');go('payees');}
function renderBills(){const recharge=['Mobile Recharge','DTH','FasTag','Cable TV'];const util=['Electricity','Water','Piped Gas','Postpaid','Broadband','Education','Insurance','Tax'];const fill=(id,items)=>{const el=document.getElementById(id);if(!el)return;el.innerHTML=items.map(n=>`<button type="button" data-bill="${escapeHtml(n)}"><span>📄</span>${n}</button>`).join('');el.querySelectorAll('[data-bill]').forEach(b=>{b.onclick=()=>{document.getElementById('billTitle').textContent=b.dataset.bill;go('bill-pay');};});};fill('billGrid',recharge);fill('utilGrid',util);const home=document.getElementById('billHome');if(home){home.innerHTML=['Credit Card','Mobile','Electricity','More'].map(n=>`<button type="button" data-go="bills"><span>📄</span>${n}</button>`).join('');bindClicks(home);}}
function persist(){try{const payload={v:1,balance:state.balance,fdBalance:state.fdBalance,payees:state.payees.map(p=>({...p,addedAt:Number(p.addedAt)||Date.now()})),txns:state.txns.map(t=>({...t,date:(t.date instanceof Date?t.date:new Date(t.date)).toISOString()}))};localStorage.setItem('indie-v7',JSON.stringify(payload));}catch(_){}}
function restore(){try{try{localStorage.removeItem('indie-v6');}catch(_){} const raw=localStorage.getItem('indie-v7');if(!raw){state.balance=0;state.fdBalance=0;state.txns=[];state.payees=[];persist();return;}const data=JSON.parse(raw);state.balance=0;state.fdBalance=(typeof data.fdBalance==='number')?data.fdBalance:0;if(Array.isArray(data.payees)){state.payees=data.payees.map(p=>({...p,addedAt:Number(p.addedAt)||0}));}else{state.payees=[];}if(Array.isArray(data.txns)){state.txns=data.txns.map(t=>({...t,date:new Date(t.date),amount:Number(t.amount)||0,withdraw:Number(t.withdraw)||0,deposit:Number(t.deposit)||0,balance:Number(t.balance)||0}));}else{state.txns=[];}persist();}catch(_){state.balance=0;state.fdBalance=0;state.txns=[];state.payees=[];}}
function setupPersistence(){const save=()=>persist();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')save();});window.addEventListener('pagehide',save);window.addEventListener('beforeunload',save);}
function renderAccounts(){const name=document.getElementById('accDetailName');const type=document.getElementById('accDetailType');const bal=document.getElementById('accDetailBal');const rows=document.getElementById('accDetailRows');if(!rows)return;if(name)name.textContent=ACCOUNT.name;if(type)type.textContent=ACCOUNT.type;if(bal)bal.textContent=state.balHidden?'XXXX':inr(state.balance);const fields=[['Account Holder',ACCOUNT.holder],['Account Number',ACCOUNT.number],['Account Type',ACCOUNT.type],['Branch',ACCOUNT.branch],['IFSC',ACCOUNT.ifsc],['Customer ID',ACCOUNT.customerId],['UPI ID',ACCOUNT.upi],['Currency',ACCOUNT.currency],['Email',ACCOUNT.email],['Address',ACCOUNT.address]];rows.innerHTML=fields.map(([k,v])=>`<div class="adc-row"><span>${escapeHtml(k)}</span><b>${escapeHtml(v)}</b></div>`).join('');}
function bindClicks(root){root.querySelectorAll('[data-go]').forEach(el=>{el.addEventListener('click',e=>{e.preventDefault();const id=el.getAttribute('data-go');if(id)go(id);});});}
function setupMpin(){const dots=[...document.querySelectorAll('#mpinDots span')];const update=()=>{dots.forEach((d,i)=>d.classList.toggle('filled',i<state.mpin.length));if(state.mpin.length===4){setTimeout(()=>{state.mpin='';update();go('home');},250);}};document.getElementById('keypad').addEventListener('click',e=>{const btn=e.target.closest('[data-k]');if(!btn)return;const k=btn.dataset.k;if(k==='del')state.mpin=state.mpin.slice(0,-1);else if(state.mpin.length<4)state.mpin+=k;update();});}
function init(){restore();setupPersistence();setupMpin();bindClicks(document);document.getElementById('eyeBtn')?.addEventListener('click',toggleBal);document.getElementById('btnAddMoney')?.addEventListener('click',()=>go('add-money'));document.getElementById('btnLogout')?.addEventListener('click',()=>{state.mpin='';go('lock');});document.getElementById('btnRefresh')?.addEventListener('click',()=>{toast('Refreshed');renderHomeTxns();});document.querySelectorAll('[data-rail]').forEach(btn=>{btn.addEventListener('click',()=>startRail(btn.dataset.rail));});document.getElementById('btnPayUpi')?.addEventListener('click',payUPI);document.getElementById('btnPayRail')?.addEventListener('click',payRail);document.getElementById('btnConfirm')?.addEventListener('click',confirmPay);document.getElementById('btnPayBill')?.addEventListener('click',payBill);document.getElementById('btnPayScan')?.addEventListener('click',payScan);document.getElementById('btnBookFd')?.addEventListener('click',bookFD);document.getElementById('btnAddConfirm')?.addEventListener('click',addMoney);document.getElementById('btnSavePayee')?.addEventListener('click',savePayee);document.getElementById('btnDlCsv')?.addEventListener('click',downloadCsv);document.getElementById('btnDlPdf')?.addEventListener('click',downloadPdf);document.getElementById('btnDlCsvTop')?.addEventListener('click',downloadCsv);document.getElementById('btnDlPdfTop')?.addEventListener('click',downloadPdf);document.getElementById('btnSendEmail')?.addEventListener('click',sendStatementEmail);document.getElementById('btnRevBack')?.addEventListener('click',()=>go(state.reviewFrom||'transfer'));document.getElementById('btnCopyUpi')?.addEventListener('click',()=>{navigator.clipboard?.writeText(ACCOUNT.upi).then(()=>toast('Copied')).catch(()=>toast(ACCOUNT.upi));});document.getElementById('btnCash')?.addEventListener('click',()=>toast('Cash on Mobile'));document.body.addEventListener('click',e=>{const u=e.target.closest('[data-upi]');if(u)document.getElementById('upiId').value=u.dataset.upi;const a=e.target.closest('[data-amt]');if(a&&a.dataset.target){const el=document.getElementById(a.dataset.target);if(el)el.value=a.dataset.amt;}});document.querySelectorAll('.f').forEach(btn=>{btn.addEventListener('click',()=>{document.querySelectorAll('.f').forEach(x=>x.classList.remove('on'));btn.classList.add('on');state.filter=btn.dataset.f;renderTxnList();});});document.getElementById('period')?.addEventListener('change',renderTxnList);document.querySelectorAll('#tenureChips button').forEach(btn=>{btn.addEventListener('click',()=>{document.querySelectorAll('#tenureChips button').forEach(x=>x.classList.remove('on'));btn.classList.add('on');state.tenure=Number(btn.dataset.m);updateFdMaturity();});});document.getElementById('fdAmt')?.addEventListener('input',updateFdMaturity);document.getElementById('pIfsc')?.addEventListener('input',detectBank);document.getElementById('fdBal').textContent=inr(state.fdBalance,0);renderHomeTxns();updateAvail();}
document.addEventListener('DOMContentLoaded',init);
