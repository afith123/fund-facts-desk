const G='https://growwmf.in/mutual-funds/';
const SRC={
 fs:'https://assets-netstorage.growwmf.in/compliance_docs/Downloads/Fact%20Sheet/2026%20-%202027/Monthly%20Factsheet%20Sept%202026.pdf',
 cg:'https://www.mutualfundssahihai.com/en/how-get-capital-gain-statement-mutual-funds',
 cas:'https://www.amfiindia.com/online-center/download-cas',
 risk:'https://www.mutualfundssahihai.com/en/what-riskometer-and-what-are-different-levels',
 edu:'https://www.amfiindia.com/uploads/AMFI_Understanding_Mutual_Funds_IAP_Booklet_Final_Website_version_860a5b77aa.pdf'
};
const D='11 Dec 2026', F='30 Sep 2026';
const S={
 large:{name:'Groww Large Cap Fund',d:G+'groww-large-cap-fund-direct-growth',r:G+'groww-large-cap-fund-regular-growth',
  ter:{d:'1.27%',r:'2.42%'},ber:{d:'1.18%',r:'2.09%'},exit:'1% if redeemed or switched out within 7 days of allotment, and nil after that',
  sip:{d:'₹500',r:'₹100'},lump:{d:'₹500',r:'₹100'},bench:'Nifty 100 TRI',lock:'has no lock-in listed on its scheme page'},
 elss:{name:'Groww ELSS Tax Saver Fund',d:G+'groww-elss-tax-saver-fund-direct-growth',r:G+'groww-elss-tax-saver-fund-regular-growth',
  ter:{d:'0.50%',r:'2.25%'},ber:{d:'0.83%',r:'2.08%'},exit:'nil, but units are locked in for 3 years',
  sip:{d:'₹500',r:'₹500'},lump:{d:'₹500',r:'₹500'},bench:'Nifty 500 TRI',lock:'has a lock-in of 3 years'},
 multi:{name:'Groww Multicap Fund',d:G+'groww-multicap-fund-direct-growth',r:G+'groww-multicap-fund-regular-growth',
  ber:{d:'0.34%',r:'1.79%'},exit:'1% if redeemed or switched out within 1 year of allotment, and nil after that',
  sip:{r:'₹500'},lump:{d:'₹500',r:'₹500'},bench:'Nifty 500 Multicap 50:25:25 TRI',lock:'has no lock-in listed on its scheme page'}
};
const out=(type,text,url,date=D)=>({type,text,url,date});

function hasPII(q){
 return /\b[A-Z]{5}\d{4}[A-Z]\b/i.test(q)            // PAN
  || /[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(q)             // email
  || /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/.test(q)         // Aadhaar
  || /(\+91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/.test(q)  // phone
  || /\b\d{9,18}\b/.test(q)                            // account / folio
  || /\botp\b\D{0,15}\d{4,8}/i.test(q) || /\d{4,8}\D{0,15}\botp\b/i.test(q);
}
const ADVICE=/\bshould\b|\bbetter\b|\bbest\b|recommend|suggest|advi[sc]e|portfolio|worth (it|buying|investing)|good (fund|scheme|investment|time|choice|option)|is (it|this|the .+) (a )?(good|safe)\b|buy or sell|can i (buy|sell)\b|which (fund|scheme|one)|where .*invest/;
const INTENTS=[
 ['expense',/expense|\bter\b|\bber\b|charges?\b|\bfees?\b/],
 ['exit',/exit|redemption (load|charge)/],
 ['sip',/\bsip\b|minimum|\bmin\b|lump ?sum/],
 ['lock',/lock/],
 ['risk',/risk/],
 ['bench',/benchmark|index it/]
];

function answer(raw){
 if(hasPII(raw)) return out('refused','Please do not share PAN, Aadhaar, account or folio numbers, OTPs, emails or phone numbers here. Your message was not stored or processed, so ask again without personal details.',SRC.edu);
 const q=raw.toLowerCase().replace(/multi[\s-]cap/g,'multicap').replace(/large[\s-]cap/g,'largecap');
 if(ADVICE.test(q)) return out('refused','I can only share facts about these schemes, so I cannot say whether to buy, sell, hold or pick a fund. This AMFI investor guide explains how to understand schemes, and a SEBI-registered investment adviser can give personal advice.',SRC.edu);
 if(/capital[\s-]?gain|gain.*statement|tax statement|80c (proof|statement)/.test(q))
  return out('answer','On the KFintech investor portal (mfs.kfintech.com), open Investor Statement and Report, choose Capital Gains Statement, then Consolidated Capital Gains Statement, and have it emailed to you. CAMS (camsonline.com) and your investment platform\'s Reports section also offer capital gains statements.',SRC.cg);
 if(/statement|\bcas\b/.test(q))
  return out('answer','You can request a Consolidated Account Statement (CAS) from CAMS or KFintech, and it is mailed to the email registered with your mutual funds. You can also view and download it on MFCentral.',SRC.cas);
 if(/fact ?sheet/.test(q)) return out('answer','The September 2026 Groww Mutual Fund factsheet covers all three schemes here.',SRC.fs,F);
 if(/\breturns?\b|performance|cagr|\bnav\b|profit|how much (will|can|would)/.test(q))
  return out('refused','I do not state, compare or calculate returns. Please see the official factsheet for performance figures.',SRC.fs,F);
 if(/\b(hdfc|sbi|icici|axis|kotak|nippon|quant|parag|mirae|uti|tata)\b|small ?cap|mid ?cap|liquid|flexi|index fund|value fund|\bgilt\b|\betf\b/.test(q))
  return out('refused','That scheme is outside this prototype. I cover Groww Large Cap, Groww ELSS Tax Saver and Groww Multicap only.',SRC.fs,F);
 const found=[];
 if(/largecap|\blarge\b/.test(q)) found.push('large');
 if(/elss|tax[\s-]?sav/.test(q)) found.push('elss');
 if(/multicap|\bmulti\b/.test(q)) found.push('multi');
 const hits=INTENTS.filter(([,re])=>re.test(q)).map(x=>x[0]);
 if(!hits.length){
  if(/what (is|are).*elss/.test(q)) return out('answer','ELSS is an equity mutual fund category with at least 80% in equity and a 3-year lock-in. It is eligible for a Section 80C deduction of up to ₹1,50,000 under the old tax regime.',SRC.edu);
  return out('refused','I can answer expense ratio, exit load, minimum SIP, lock-in, riskometer, benchmark and statement questions. Name a scheme: Large Cap, ELSS Tax Saver or Multicap.',SRC.fs,F);
 }
 const it=hits[0];
 if(found.length>1) return out('refused','Please ask about one scheme at a time. I report facts and do not compare schemes.',SRC.fs,F);
 if(!found.length){
  if(it==='lock'&&!/\b(my|this)\b/.test(q)) return out('answer','ELSS funds have a lock-in period of 3 years. Groww ELSS Tax Saver Fund is the ELSS scheme covered here.',SRC.edu);
  if(it==='risk'&&/level|what is/.test(q)) return out('answer','The riskometer has six levels: Low, Low to Moderate, Moderate, Moderately High, High and Very High.',SRC.risk);
  if(it==='exit'&&/what is/.test(q)) return out('answer','An exit load is a fee charged when you redeem units within a period set by the scheme.',SRC.edu);
  if(it==='sip'&&/what is/.test(q)) return out('answer','A Systematic Investment Plan (SIP) invests a fixed amount in a scheme at regular intervals.',SRC.edu);
  return out('refused','Which scheme do you mean: Large Cap, ELSS Tax Saver or Multicap?',SRC.fs,F);
 }
 const s=S[found[0]], p=/regular/.test(q)?'r':'d', plan=p==='r'?'Regular':'Direct';
 let a;
 if(it==='expense'){
  a=s.ter? out('answer',`The total expense ratio of ${s.name} (${plan} plan) is ${s.ter[p]}, including GST.`,s[p])
   : out('answer',`The base expense ratio of ${s.name} (${plan} plan) was ${s.ber[p]} as on 30 September 2026. This excludes brokerage, transaction costs and statutory levies.`,SRC.fs,F);
 } else if(it==='exit') a=out('answer',`The exit load for ${s.name} is ${s.exit}.`,s[p]);
 else if(it==='sip'){
  if(s.sip[p]) a=out('answer',`For ${s.name} (${plan} plan), the minimum SIP is ${s.sip[p]} and the minimum lumpsum is ${s.lump[p]}.`,s[p]);
  else a=out('answer',`The minimum lumpsum for ${s.name} is ₹500, and its Regular plan page lists a minimum SIP of ₹500. The Direct plan page does not show a SIP minimum.`,s.r);
 } else if(it==='lock') a=out('answer',`${s.name} ${s.lock}.`,s[p]);
 else if(it==='risk') a=out('answer',`The riskometer for ${s.name} shows Very High risk.`,s[p]);
 else a=out('answer',`The benchmark of ${s.name} is ${s.bench}.`,found[0]==='multi'?SRC.fs:s[p],found[0]==='multi'?F:D);
 if(hits.length>1) a.text+=' Please ask your other question separately.';
 return a;
}
if(typeof module!=='undefined') module.exports={answer,SRC,S};
