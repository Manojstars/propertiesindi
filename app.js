"use strict";
/* Propertiesindi — static MVP. Data persists in localStorage. Seed listings are samples. */
const LS={get(k,d){try{const v=localStorage.getItem("lbb_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("lbb_"+k,JSON.stringify(v));return true}catch(e){return false}}};
const TXNS=["Sell","Lease","Rent","Joint Venture","Auction","Pre-Leased"];
const TYPES=["Residential Plot","Gated Layout","Agricultural Land","Industrial Land","Commercial Land","Warehouse","Factory","Cold Storage","Commercial Complex","Office Building","Retail / Showroom","Hotel","Hospital","School / Institution","Large Project"];
const CITIES=["Bengaluru Urban","Bengaluru Rural","Mysuru","Mangaluru","Hubballi","Tumakuru","Hassan","Chikkaballapur"];
const LOCXY={"Devanahalli":[56,10],"Sarjapur":[72,78],"Nelamangala":[22,22],"Whitefield":[82,42],"Peenya":[30,36],"MG Road":[52,52],"Yelahanka":[46,16],"Bidadi":[18,72],"Bommasandra":[58,88],"Richmond Road":[50,58],"Hoskote":[92,30],"Indiranagar":[66,48],"Hebbal":[48,26],"Yeshwanthpur":[36,32],"Electronic City":[56,96],"Koramangala":[62,66],"Bellandur":[76,58],"Attibele":[64,92],"Doddaballapura":[40,6],"Ramanagara":[16,84],"Chikkaballapur":[58,2]};
const PH={a:"9845012345",b:"9845023456",c:"9845034567"};
function mk(o){return Object.assign({sample:true,docs:{title:1,ec:1,khata:1,conversion:0,rera:0},price:null,rent:null,facing:"East",road:40,corner:false,gated:false,na:true,clear:true,rera:false,verified:true,docsChecked:true,sellerType:"Owner",highlight:"none",badges:[],furnishing:"Bare Shell",floor:null,floors:null,parking:10,power:50,ceiling:12,docks:false,leaseTerm:null,lockIn:null,deposit:6,yieldPct:null,auctionDate:null,reserve:null,distHwy:5,distMetro:8,distAir:30,distCentre:12,views:120,days:3,desc:""},o)}
const SEED=[
mk({id:"s1",title:"30×50 Residential Plot near Devanahalli Town",txn:"Sell",type:"Residential Plot",city:"Bengaluru Rural",locality:"Devanahalli",price:5400000,ppsf:3600,area:1500,facing:"East",road:30,gated:true,zone:"Residential",sellerName:"Ramesh Gowda",phone:PH.a,views:845,days:2,distHwy:2,distAir:12,distCentre:35,desc:"Clear-title plot in a developing layout, 10 minutes from the airport corridor."}),
mk({id:"s2",title:"Gated Layout Plots — 40×60, Sarjapur Road",txn:"Sell",type:"Gated Layout",city:"Bengaluru Urban",locality:"Sarjapur",price:16800000,ppsf:7000,area:2400,facing:"North",road:40,gated:true,corner:true,zone:"Residential",sellerType:"Developer",sellerName:"Karnataka Layouts LLP",phone:PH.b,highlight:"prime",views:2103,days:5,distHwy:3,distMetro:9,desc:"RERA-registered gated layout with clubhouse, wide internal roads and ready registration.",rera:true,docs:{title:1,ec:1,khata:1,conversion:1,rera:1}}),
mk({id:"s3",title:"2.5 Acre Agricultural Land, Doddaballapura",txn:"Sell",type:"Agricultural Land",city:"Bengaluru Rural",locality:"Doddaballapura",price:17500000,ppsf:161,area:108900,facing:"South",road:25,zone:"Agricultural",na:false,sellerName:"Lakshmamma",phone:PH.c,views:432,days:9,distHwy:4,desc:"Fertile red soil, borewell, mango trees. Suitable for farmhouse or future conversion."}),
mk({id:"s4",title:"1 Acre Industrial Land, Nelamangala KIADB",txn:"Sell",type:"Industrial Land",city:"Bengaluru Rural",locality:"Nelamangala",price:52000000,ppsf:1194,area:43560,facing:"West",road:60,zone:"Industrial",sellerName:"Industrial Estates Co",phone:PH.a,highlight:"featured",views:1180,days:4,distHwy:1,desc:"KIADB-allotted, single-window clearances nearby, power and water at site."}),
mk({id:"s5",title:"Commercial Land 20,000 sq.ft, Whitefield Main Road",txn:"Sell",type:"Commercial Land",city:"Bengaluru Urban",locality:"Whitefield",price:340000000,ppsf:17000,area:20000,facing:"North",road:100,corner:true,zone:"Commercial",sellerType:"Agent",sellerName:"Whitefield Realty",phone:PH.b,views:3320,days:12,distMetro:1,distCentre:16,desc:"Prime frontage for showroom, hospital or office development. High footfall stretch."}),
mk({id:"s6",title:"Residential Plot 60×40, Mysuru Ring Road",txn:"Sell",type:"Residential Plot",city:"Mysuru",locality:"Ring Road, Mysuru",price:9600000,ppsf:4000,area:2400,facing:"East",road:40,gated:true,zone:"Residential",sellerName:"Suresh M",phone:PH.c,views:389,days:6,desc:"MUDA-approved layout plot near schools and the ring road."}),
mk({id:"s7",title:"Farm Land 4 Acres with Farmhouse, Chikkaballapur",txn:"Sell",type:"Agricultural Land",city:"Chikkaballapur",locality:"Chikkaballapur",price:36000000,ppsf:207,area:174240,facing:"East",road:30,zone:"Agricultural",na:false,sellerName:"Anitha Farms",phone:PH.a,badges:["Price Drop"],views:654,days:15,distAir:28,desc:"Weekend farm with borewell, drip irrigation and a 2BHK farmhouse."}),
mk({id:"s8",title:"Warehouse Building 45,000 sq.ft for Sale, Peenya",txn:"Sell",type:"Warehouse",city:"Bengaluru Urban",locality:"Peenya",price:270000000,ppsf:6000,area:45000,facing:"North",road:60,zone:"Industrial",ceiling:30,docks:true,power:500,sellerName:"Peenya Industrial Assets",phone:PH.b,views:1490,days:8,distMetro:2,desc:"Grade-A warehouse, 30 ft ceiling, 6 dock levellers, fire NOC in place."}),
mk({id:"s9",title:"Commercial Complex for Sale, MG Road",txn:"Sell",type:"Commercial Complex",city:"Bengaluru Urban",locality:"MG Road",price:850000000,ppsf:21250,area:40000,facing:"West",road:80,zone:"Commercial",floors:6,parking:80,sellerType:"Agent",sellerName:"Central Business Brokers",phone:PH.c,highlight:"spotlight",views:5210,days:20,distMetro:0.5,distCentre:1,desc:"Landmark retail + office complex in the CBD. Tenant mix in place."}),
mk({id:"s10",title:"Hotel Building 60 Rooms for Sale, Mangaluru",txn:"Sell",type:"Hotel",city:"Mangaluru",locality:"Hampankatta, Mangaluru",price:420000000,ppsf:10500,area:40000,facing:"South",road:50,zone:"Commercial",floors:7,parking:40,furnishing:"Fully Furnished",sellerName:"Coastal Hospitality",phone:PH.a,views:980,days:11,desc:"Running hotel with restaurant and banquet hall. Licences transferable."}),
mk({id:"s11",title:"Warehouse 60,000 sq.ft on Lease, Bidadi Industrial Area",txn:"Lease",type:"Warehouse",city:"Bengaluru Rural",locality:"Bidadi",price:null,rent:1500000,ppsf:25,area:60000,facing:"East",road:60,zone:"Industrial",ceiling:32,docks:true,power:400,leaseTerm:60,lockIn:36,sellerName:"Bidadi Logistics Park",phone:PH.b,views:760,days:3,distHwy:1,desc:"Long lease for 3PL / e-commerce. Racking-ready, 32 ft clear height."}),
mk({id:"s12",title:"Industrial Land 3 Acres on Lease, Bommasandra",txn:"Lease",type:"Industrial Land",city:"Bengaluru Urban",locality:"Bommasandra",price:null,rent:900000,ppsf:7,area:130680,facing:"North",road:50,zone:"Industrial",leaseTerm:120,lockIn:60,sellerName:"Bommasandra Estates",phone:PH.c,views:512,days:7,distMetro:4,desc:"Build-to-suit possible. Near Electronic City and Hosur Road."}),
mk({id:"s13",title:"Commercial Land 1 Acre on Lease, Airport Road",txn:"Lease",type:"Commercial Land",city:"Bengaluru Urban",locality:"Yelahanka",price:null,rent:1200000,ppsf:28,area:43560,facing:"East",road:100,zone:"Commercial",leaseTerm:180,lockIn:60,sellerName:"North Bengaluru Holdings",phone:PH.a,views:689,days:5,distAir:22,desc:"Ideal for showroom, hospital or educational institution on long lease."}),
mk({id:"s14",title:"Factory Shed 25,000 sq.ft on Lease, Peenya Phase 2",txn:"Lease",type:"Factory",city:"Bengaluru Urban",locality:"Peenya",price:null,rent:625000,ppsf:25,area:25000,facing:"West",road:50,zone:"Industrial",ceiling:24,power:750,docks:true,leaseTerm:60,lockIn:24,sellerName:"Peenya Industrial Assets",phone:PH.b,views:445,days:10,distMetro:2,desc:"Heavy power, EOT crane provision, ready for fabrication / assembly."}),
mk({id:"s15",title:"Office Building 18,000 sq.ft on Lease, CBD Bengaluru",txn:"Lease",type:"Office Building",city:"Bengaluru Urban",locality:"Richmond Road",price:null,rent:2160000,ppsf:120,area:18000,facing:"North",road:60,zone:"Commercial",floors:5,parking:35,furnishing:"Warm Shell",leaseTerm:60,lockIn:36,sellerName:"CBD Offices LLP",phone:PH.c,highlight:"featured",views:1340,days:4,distMetro:1,distCentre:2,desc:"Single-tenant office building with 100% power backup and terrace rights."}),
mk({id:"s16",title:"Warehouse 35,000 sq.ft for Rent, Hoskote",txn:"Rent",type:"Warehouse",city:"Bengaluru Rural",locality:"Hoskote",price:null,rent:770000,ppsf:22,area:35000,facing:"South",road:50,zone:"Industrial",ceiling:28,docks:true,power:300,leaseTerm:36,lockIn:12,sellerName:"Hoskote Warehousing",phone:PH.a,views:398,days:2,distHwy:1,desc:"Immediate occupancy, truck terminal nearby, labour available locally."}),
mk({id:"s17",title:"Retail Showroom 6,000 sq.ft for Rent, Indiranagar 100 Ft Road",txn:"Rent",type:"Retail / Showroom",city:"Bengaluru Urban",locality:"Indiranagar",price:null,rent:900000,ppsf:150,area:6000,facing:"East",road:100,zone:"Commercial",floors:2,parking:15,furnishing:"Warm Shell",leaseTerm:60,lockIn:24,sellerName:"Indiranagar Retail",phone:PH.b,badges:["Urgent"],views:1870,days:6,distMetro:1,desc:"High-street frontage, 40 ft display front, suitable for flagship retail."}),
mk({id:"s18",title:"Office Space 9,500 sq.ft for Rent, Hebbal",txn:"Rent",type:"Office Building",city:"Bengaluru Urban",locality:"Hebbal",price:null,rent:760000,ppsf:80,area:9500,facing:"North",road:80,zone:"Commercial",floors:4,parking:25,furnishing:"Fully Furnished",leaseTerm:36,lockIn:12,sellerName:"Hebbal Business Centre",phone:PH.c,views:923,days:3,distMetro:3,distAir:28,desc:"Furnished plug-and-play office with meeting rooms and cafeteria."}),
mk({id:"s19",title:"Cold Storage 20,000 sq.ft for Rent, Yeshwanthpur",txn:"Rent",type:"Cold Storage",city:"Bengaluru Urban",locality:"Yeshwanthpur",price:null,rent:900000,ppsf:45,area:20000,facing:"West",road:50,zone:"Industrial",ceiling:26,power:600,docks:true,leaseTerm:60,lockIn:24,sellerName:"North Cold Chain",phone:PH.a,views:356,days:9,distMetro:2,desc:"Multi-temperature chambers, -25°C to +15°C, dock shelters fitted."}),
mk({id:"s20",title:"School Building 30,000 sq.ft for Rent, Electronic City",txn:"Rent",type:"School / Institution",city:"Bengaluru Urban",locality:"Electronic City",price:null,rent:1050000,ppsf:35,area:30000,facing:"East",road:50,zone:"Residential",floors:3,parking:20,leaseTerm:120,lockIn:60,sellerName:"EC Institutions Trust",phone:PH.b,views:289,days:14,desc:"Purpose-built campus with labs, playground and bus bays."}),
mk({id:"s21",title:"Joint Venture — 1.2 Acre Residential Land, Whitefield",txn:"Joint Venture",type:"Residential Plot",city:"Bengaluru Urban",locality:"Whitefield",price:null,ppsf:9500,area:52272,facing:"East",road:60,zone:"Residential",sellerName:"Whitefield Landowners",phone:PH.c,views:1105,days:5,distMetro:2,desc:"Owner seeks reputed developer for apartment JV. Clear title, ratio negotiable."}),
mk({id:"s22",title:"Joint Development — 3 Acres, Devanahalli",txn:"Joint Venture",type:"Agricultural Land",city:"Bengaluru Rural",locality:"Devanahalli",price:null,ppsf:2200,area:130680,facing:"North",road:40,zone:"Agricultural",na:false,sellerName:"Devanahalli Family Trust",phone:PH.a,views:743,days:8,distAir:10,desc:"Plotted-development JV near the airport corridor. Conversion support by owner."}),
mk({id:"s23",title:"Joint Venture — Commercial Land 15,000 sq.ft, Sarjapur Road",txn:"Joint Venture",type:"Commercial Land",city:"Bengaluru Urban",locality:"Sarjapur",price:null,ppsf:11000,area:15000,facing:"West",road:80,corner:true,zone:"Commercial",sellerName:"Sarjapur Holdings",phone:PH.b,views:621,days:13,desc:"Retail / office JV with revenue-share or area-share options."}),
mk({id:"s24",title:"Bank Auction — Industrial Plot 21,780 sq.ft, Tumakuru",txn:"Auction",type:"Industrial Land",city:"Tumakuru",locality:"Vasanthanarasapura, Tumakuru",price:28000000,reserve:28000000,ppsf:1286,area:21780,facing:"South",road:50,zone:"Industrial",auctionDate:"2026-12-28",sellerType:"Agent",sellerName:"Auction Facilitators",phone:PH.c,badges:["Urgent"],views:1560,days:4,distHwy:2,desc:"Bank e-auction. Reserve price shown; inspect the auction notice before bidding."}),
mk({id:"s25",title:"Auction — Commercial Building, Hubballi",txn:"Auction",type:"Commercial Complex",city:"Hubballi",locality:"Vidyanagar, Hubballi",price:39000000,reserve:39000000,ppsf:3250,area:12000,facing:"East",road:60,zone:"Commercial",floors:3,parking:12,auctionDate:"2027-01-09",sellerType:"Agent",sellerName:"Auction Facilitators",phone:PH.a,views:834,days:7,desc:"Court auction of a tenanted commercial building. Documents available for inspection."}),
mk({id:"s26",title:"Auction — Agricultural Land 2 Acres, Mysuru Road",txn:"Auction",type:"Agricultural Land",city:"Bengaluru Rural",locality:"Ramanagara",price:19000000,reserve:19000000,ppsf:218,area:87120,facing:"North",road:30,zone:"Agricultural",na:false,auctionDate:"2027-01-15",sellerType:"Agent",sellerName:"Auction Facilitators",phone:PH.b,views:502,days:10,desc:"DRT auction land near the expressway. Bidder registration required."}),
mk({id:"s27",title:"Pre-Leased Warehouse 50,000 sq.ft, Nelamangala — 9% Yield",txn:"Pre-Leased",type:"Warehouse",city:"Bengaluru Rural",locality:"Nelamangala",price:300000000,rent:2250000,ppsf:6000,area:50000,facing:"East",road:60,zone:"Industrial",ceiling:30,docks:true,power:400,yieldPct:9,leaseTerm:84,lockIn:60,sellerName:"Yield Assets India",phone:PH.c,highlight:"featured",views:1980,days:6,distHwy:1,desc:"Leased to a national 3PL. 7-year lease, 5-year lock-in, annual escalation."}),
mk({id:"s28",title:"Pre-Leased Showroom, Koramangala — 8.2% Yield",txn:"Pre-Leased",type:"Retail / Showroom",city:"Bengaluru Urban",locality:"Koramangala",price:146000000,rent:1000000,ppsf:18250,area:8000,facing:"South",road:80,zone:"Commercial",floors:2,parking:10,yieldPct:8.2,leaseTerm:60,lockIn:36,sellerName:"Yield Assets India",phone:PH.a,views:2210,days:9,distMetro:3,desc:"Leased to a national electronics brand. High-street corner visibility."}),
mk({id:"s29",title:"Pre-Leased Office, Outer Ring Road — 9.5% Yield",txn:"Pre-Leased",type:"Office Building",city:"Bengaluru Urban",locality:"Bellandur",price:252000000,rent:2000000,ppsf:10500,area:24000,facing:"North",road:100,zone:"Commercial",floors:5,parking:45,furnishing:"Fully Furnished",yieldPct:9.5,leaseTerm:72,lockIn:48,sellerName:"Yield Assets India",phone:PH.b,views:2640,days:3,distMetro:2,desc:"Single IT tenant, Grade-A fit-outs, ORR tech-corridor frontage."}),
mk({id:"s30",title:"Large Project — 120-Plot Layout, Hosur Road (Attibele)",txn:"Sell",type:"Large Project",city:"Bengaluru Urban",locality:"Attibele",price:7200000,ppsf:6000,area:1200,facing:"East",road:40,gated:true,zone:"Residential",sellerType:"Developer",sellerName:"South County Developers",phone:PH.c,highlight:"prime",views:3015,days:1,distHwy:1,distMetro:6,desc:"RERA-registered plotted project, plots from 1,200 sq.ft. Bank loans available.",rera:true,docs:{title:1,ec:1,khata:1,conversion:1,rera:1}}),
mk({id:"s31",title:"Residential Plot 2,400 sq.ft, Tumakuru Road",txn:"Sell",type:"Residential Plot",city:"Tumakuru",locality:"Tumakuru Road",price:8400000,ppsf:3500,area:2400,facing:"West",road:30,zone:"Residential",sellerName:"Manjunath T",phone:PH.a,views:277,days:2,desc:"Fast-developing corridor plot, clear title, ready for construction."}),
mk({id:"s32",title:"Hospital Building for Sale, Hassan",txn:"Sell",type:"Hospital",city:"Hassan",locality:"Hassan City",price:380000000,ppsf:9500,area:40000,facing:"East",road:60,zone:"Commercial",floors:4,parking:50,furnishing:"Fully Furnished",sellerName:"Hassan Healthcare Assets",phone:PH.b,views:690,days:16,desc:"100-bed hospital building with OT complex and medical-gas lines."}),
mk({id:"s33",title:"Factory Building for Sale, Bommasandra Industrial Area",txn:"Sell",type:"Factory",city:"Bengaluru Urban",locality:"Bommasandra",price:195000000,ppsf:6500,area:30000,facing:"North",road:50,zone:"Industrial",ceiling:26,power:1000,docks:true,sellerName:"Bommasandra Estates",phone:PH.c,badges:["Price Drop"],views:877,days:18,distMetro:4,desc:"Manufacturing facility with 1 MW power, ETP and office block."})
];
SEED.forEach(l=>{l.vstate="Sample — not verified"});
const PLANS=[{id:"featured",name:"Featured",price:999,dur:"30 days",desc:"Gold Featured badge and top-of-search placement."},{id:"prime",name:"Prime",price:2499,dur:"30 days",desc:"Prime rail on the home page plus Featured placement and gold badge."},{id:"spotlight",name:"Spotlight",price:4999,dur:"30 days",desc:"Spotlight badge, top sort priority, and Prime rail placement."},{id:"hero-banner",name:"Hero Banner",price:25000,dur:"per month",desc:"Homepage hero banner, labelled Advertisement."},{id:"category-banner",name:"Category Banner",price:40000,dur:"per month",desc:"Banner on a category or locality results page."},{id:"locality-banner",name:"Locality Banner",price:60000,dur:"per month",desc:"Banner across a premium locality across the site."},{id:"launch",name:"Project Launch",price:149999,dur:"per launch",desc:"Launch package: hero, banners, spotlight and launch story."}];
const inr=n=>n==null?"—":"₹"+Number(n).toLocaleString("en-IN");
const fmtPrice=l=>l.rent&&!l.price?inr(l.rent)+"/mo":inr(l.price);
const UNITS={sqft:1,sqyd:9,acre:43560,guntha:1089,cent:435.6};
const state={txn:"Sell",view:"grid",unit:"sqft",filters:{},limit:12,_sig:""};
let userListings=LS.get("userListings",[]);
let all=()=>[...userListings,...SEED];
let saved=LS.get("saved",[]),compare=LS.get("compare",[]),recent=LS.get("recent",[]),enquiries=LS.get("enquiries",[]),alerts=LS.get("alerts",[]),hlReq=LS.get("hlRequests",[]),adEnq=LS.get("adEnquiries",[]);
let savedByScope=LS.get("savedByScope",{});
function ownerKey(){const m=currentMember();return m?m.memberId:"guest"}
function savesCount(id){let n=(LS.get("saved",[]).includes(id)?1:0);const sc=LS.get("savedByScope",{});for(const k in sc)if((sc[k]||[]).includes(id))n++;return n}
function loadSaved(){const m=currentMember();saved=m?(savedByScope[m.memberId]||[]):LS.get("saved",[]);const c=$("#savedCount");if(c)c.textContent=saved.length}
function persistSaved(){const m=currentMember();if(m){savedByScope[m.memberId]=saved;LS.set("savedByScope",savedByScope)}else LS.set("saved",saved)}
function resetSearchState(){state.filters={};state.txn="Sell";state.limit=12;const q=$("#q");if(q)q.value="";const qt=$("#qType");if(qt)qt.value="";const qc=$("#qCity");if(qc)qc.value="";const so=$("#sortSel");if(so)so.value="relevance";$$("#filterForm [data-f]").forEach(el=>el.value="");$$("#filterForm [data-fc]").forEach(el=>el.checked=false);syncTxnTabs();syncFilterVisibility();render()}
function applyAuthScope(){loadSaved();compare=[];LS.set("compare",compare);updateCompareBar();recent=[];LS.set("recent",recent);resetSearchState();renderSavedSearches();const dp=$("#dashPhone");const m=currentMember();if(dp)dp.value=m?m.mobile:""}
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(m){const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(t._x);t._x=setTimeout(()=>t.hidden=true,Math.min(8000,2600+m.length*45))}
function art(l,seed){const h=(seed*47)%360;return `background:linear-gradient(150deg,oklch(62% .09 ${h}),oklch(38% .08 ${h+40}));`}
function artSVG(l){const v=[...String(l.id||"x")].reduce((a,c)=>a+c.charCodeAt(0),0)%3;const hue=[155,80,200][v];
 const common=`<line x1="0" y1="118" x2="400" y2="118" stroke="oklch(45% .08 ${hue})" stroke-width="3"/><text x="352" y="26" font-size="15" fill="oklch(40% .06 ${hue})" font-family="Inter,sans-serif">N ↑</text>`;
 let body="";
 if(["Warehouse","Factory","Cold Storage"].includes(l.type)){const doors=l.docks?[120,185,250]:[180];body=`<rect x="90" y="45" width="220" height="73" fill="oklch(88% .04 ${hue})" stroke="oklch(40% .07 ${hue})" stroke-width="2.5"/><path d="M80 45 L200 15 L320 45" fill="none" stroke="oklch(40% .07 ${hue})" stroke-width="2.5"/>${doors.map(x=>`<rect x="${x}" y="78" width="42" height="40" fill="oklch(70% .06 ${hue})"/>`).join("")}<text x="200" y="138" text-anchor="middle" font-size="13" fill="oklch(42% .05 ${hue})" font-family="Inter,sans-serif">${esc(l.type)} · ${l.ceiling||"—"} ft ceiling${l.docks?" · dock levellers":""}</text>`}
 else if(["Commercial Complex","Office Building","Retail / Showroom","Hotel","Hospital","School / Institution"].includes(l.type)){const rows=Math.max(1,Math.min(6,l.floors||3));body=`<rect x="150" y="18" width="100" height="100" fill="oklch(88% .04 ${hue})" stroke="oklch(40% .07 ${hue})" stroke-width="2.5"/>${Array.from({length:rows},(_,r)=>[0,1,2].map(c=>`<rect x="${162+c*28}" y="${28+r*Math.floor(88/rows)}" width="18" height="12" fill="oklch(72% .06 ${hue})"/>`).join("")).join("")}<text x="200" y="138" text-anchor="middle" font-size="13" fill="oklch(42% .05 ${hue})" font-family="Inter,sans-serif">${esc(l.type)}${l.floors?" · "+l.floors+" floors":""}</text>`}
 else if(l.type==="Large Project"||l.type==="Gated Layout"){body=`${[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>`<rect x="${70+c*54}" y="${22+r*25}" width="44" height="18" fill="oklch(${82-(r+c)*2}% .05 ${hue})" stroke="oklch(45% .06 ${hue})" stroke-width="1.5"/>`).join("")).join("")}<text x="200" y="140" text-anchor="middle" font-size="13" fill="oklch(42% .05 ${hue})" font-family="Inter,sans-serif">Layout plan — plots in a grid</text>`}
 else{body=`<rect x="95" y="28" width="210" height="90" fill="oklch(90% .04 ${hue})" stroke="oklch(38% .08 ${hue})" stroke-width="3"/><line x1="95" y1="28" x2="305" y2="118" stroke="oklch(55% .06 ${hue})" stroke-width="1.5" stroke-dasharray="5 4"/><text x="200" y="66" text-anchor="middle" font-size="14" font-weight="600" fill="oklch(38% .07 ${hue})" font-family="Fraunces,serif">${esc(l.type)}</text><text x="200" y="86" text-anchor="middle" font-size="12" fill="oklch(45% .05 ${hue})" font-family="Inter,sans-serif">${areaFmt(l)} · ${esc(l.facing)} facing · ${l.road} ft road</text>`}
 return `<svg viewBox="0 0 400 150" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Survey diagram for ${esc(l.title)}" style="display:block">${common}${body}</svg>`}
function badges(l){let b=l.sample?`<span class="badge sample">Sample listing</span>`:"";if(l.highlight==="featured")b+=`<span class="badge gold">Featured</span>`;if(l.highlight==="prime")b+=`<span class="badge gold">Prime</span>`;if(l.highlight==="spotlight")b+=`<span class="badge gold">Spotlight</span>`;if(l.highlight==="sponsored")b+=`<span class="badge">Sponsored</span>`;if(l.badges.includes("Urgent"))b+=`<span class="badge urgent">Urgent Sale</span>`;if(l.badges.includes("Price Drop"))b+=`<span class="badge drop">Price Drop — seller-flagged</span>`;if(l.verified&&!l.sample)b+=`<span class="badge">Verified ${esc(l.sellerType)}</span>`;if(l.docsChecked&&!l.sample)b+=`<span class="badge">Docs Checked</span>`;return b}
function areaFmt(l){const u=state.unit;const v=l.area/UNITS[u];return (v>=100?Math.round(v):v.toFixed(2).replace(/\.?0+$/,""))+" "+({sqft:"sq.ft",sqyd:"sq.yd",acre:"acre",guntha:"guntha",cent:"cent"})[u]}
function card(l,i){const isS=saved.includes(l.id);return `<article class="card ${l.highlight!=="none"?"hl":""}">
<div class="art" ${l.photos&&l.photos.length?`style="background-image:url(${l.photos[0]});background-size:cover;background-position:center" data-photo="1"`: ``}>${l.photos&&l.photos.length?"":artSVG(l)}</div><div class="body">
<div class="badges">${badges(l)}</div>
<h3>${esc(l.title)}</h3><p class="meta">${esc(l.locality)}, ${esc(l.city)} · ${esc(l.type)} · ${esc(l.txn)}</p>
<p class="price">${fmtPrice(l)} <span class="meta">· ${inr(l.ppsf)}/${l.rent&&!l.price?"mo · sq.ft":"sq.ft"}</span></p>
<p class="meta">Area ${areaFmt(l)} · Facing ${esc(l.facing)} · Road ${l.road} ft${l.sample?"":` · ${l.views} views`}</p>
<div class="actions"><button class="btn primary sm" data-open="${l.id}">View details</button>
<button class="btn secondary sm" data-save="${l.id}" aria-pressed="${isS}">${isS?"Saved":"Save"}</button>
<button class="btn ghost sm" data-compare="${l.id}">Compare</button></div></div></article>`}
/* ---------- Filters ---------- */
const FDEF=[
 {k:"type",label:"Property type",kind:"select",opts:TYPES},
 {k:"city",label:"City / District",kind:"select",opts:CITIES},
 {k:"locality",label:"Locality contains",kind:"text"},
 {k:"priceBand",label:"Sale price",kind:"select",opts:["Under ₹1 Cr","₹1–5 Cr","₹5–25 Cr","₹25–100 Cr","Above ₹100 Cr"]},
 {k:"rentBand",label:"Monthly rent / lease",kind:"select",opts:["Under ₹5 Lakh/mo","₹5–10 Lakh/mo","₹10–20 Lakh/mo","Above ₹20 Lakh/mo"]},
 {k:"ppsfMax",label:"Max price per sq.ft (₹)",kind:"number"},
 {k:"areaMin",label:"Min area (sq.ft)",kind:"number"},{k:"areaMax",label:"Max area (sq.ft)",kind:"number"},
 {k:"facing",label:"Facing",kind:"select",opts:["East","West","North","South","North-East","North-West","South-East","South-West"]},
 {k:"roadMin",label:"Min road width (ft)",kind:"number"},
 {k:"zoning",label:"Zoning",kind:"select",opts:["Residential","Commercial","Industrial","Agricultural","Mixed"]},
 {k:"furnishing",label:"Furnishing",kind:"select",opts:["Bare Shell","Warm Shell","Fully Furnished"]},
 {k:"floorMin",label:"Min floor (buildings)",kind:"number"},{k:"parkingMin",label:"Min parking (cars)",kind:"number"},
 {k:"powerMin",label:"Min power load (kW)",kind:"number"},{k:"ceilingMin",label:"Min ceiling height (ft)",kind:"number"},
 {k:"leaseTermMin",label:"Min lease term (months)",kind:"number"},{k:"lockInMin",label:"Min lock-in (months)",kind:"number"},
 {k:"yieldMin",label:"Min rental yield %",kind:"number"},
 {k:"distHwyMax",label:"Max distance to highway (km)",kind:"number"},{k:"distMetroMax",label:"Max distance to metro (km)",kind:"number"},
 {k:"distAirMax",label:"Max distance to airport (km)",kind:"number"},{k:"distCentreMax",label:"Max distance to city centre (km)",kind:"number"},
 {k:"sellerType",label:"Listed by",kind:"select",opts:["Owner","Agent","Developer"]},
 {k:"doc",label:"Document available",kind:"select",opts:["title","ec","khata","conversion","rera"],labels:{title:"Title deed",ec:"EC",khata:"Khata",conversion:"Conversion",rera:"RERA"}},
 {k:"posted",label:"Posted within",kind:"select",opts:["7","30"],labels:{"7":"Last 7 days","30":"Last 30 days"}}
];
const CDEF=[["corner","Corner plot"],["gated","Gated layout"],["na","NA-converted"],["clear","Clear title"],["rera","RERA registered"],["verifiedOnly","Verified only"],["docsOnly","Docs-checked only"],["hlOnly","Highlighted only"],["docks","Dock levellers"]];
const TXN_FILTERS={priceBand:["Sell","Auction","Pre-Leased"],rentBand:["Lease","Rent","Pre-Leased"],yieldMin:["Pre-Leased"],leaseTermMin:["Lease","Rent","Pre-Leased"],lockInMin:["Lease","Rent","Pre-Leased"]};
function syncFilterVisibility(){$$("#filterForm [data-f]").forEach(el=>{const k=el.dataset.f;const grp=el.closest(".fgroup");if(!grp)return;const allowed=TXN_FILTERS[k];grp.hidden=!!(allowed&&!allowed.includes(state.txn));if(grp.hidden&&state.filters[k]){state.filters[k]="";el.value=""}})}
function buildFilters(){
 $("#filterForm").innerHTML=FDEF.map(f=>`<div class="fgroup"><h4>${f.label}</h4>${f.kind==="select"
  ?`<select data-f="${f.k}" aria-label="${f.label}"><option value="">Any</option>${f.opts.map(o=>`<option value="${esc(o)}">${esc(f.labels?f.labels[o]:o)}</option>`).join("")}</select>`
  :`<input data-f="${f.k}" aria-label="${f.label}" type="${f.kind==="number"?"number":"text"}" min="0">`}</div>`).join("")
  +`<div class="fgroup"><h4>Must have</h4>${CDEF.map(([k,l])=>`<label class="check"><input type="checkbox" data-fc="${k}" aria-label="${l}"> ${l}</label>`).join("")}</div>`;
 let _fT=null;$$("#filterForm [data-f]").forEach(el=>el.addEventListener("input",()=>{state.filters[el.dataset.f]=el.value;
  if(el.tagName==="INPUT"){clearTimeout(_fT);_fT=setTimeout(render,150)}else render()}));syncFilterVisibility();
 $$("#filterForm [data-fc]").forEach(el=>el.addEventListener("change",()=>{state.filters[el.dataset.fc]=el.checked;render()}));
}
const PRICE_BANDS=["Under ₹1 Cr","₹1–5 Cr","₹5–25 Cr","₹25–100 Cr","Above ₹100 Cr"];
function inBand(v,band,bands){bands=bands||PRICE_BANDS;if(v==null)return false;const i=bands.indexOf(band);if(i<0)return false;const R=[[0,1e7],[1e7,5e7],[5e7,25e7],[25e7,100e7],[100e7,Infinity]];return v>=R[i][0]&&v<R[i][1]}
function inRentBand(v,band){if(v==null)return false;const R=[[0,5e5],[5e5,1e6],[1e6,2e6],[2e6,Infinity]];const bands=["Under ₹5 Lakh/mo","₹5–10 Lakh/mo","₹10–20 Lakh/mo","Above ₹20 Lakh/mo"];const i=bands.indexOf(band);return v>=R[i][0]&&v<R[i][1]}
function applyFilters(list){return list.filter(l=>matchListing(l,state.txn,state.filters,($("#q").value||"").trim().toLowerCase()))}
function matchListing(l,txn,f,q){
  if(l.sold)return false;
  if(l.txn!==txn)return false;
  if(q){const hay=(l.title+" "+l.locality+" "+l.city+" "+l.type+" "+(l.desc||"")+" "+(l.zone||"")+" "+(l.sellerName||"")).toLowerCase();if(!q.split(/\s+/).every(tok=>hay.includes(tok)))return false}
  if(f.type&&l.type!==f.type)return false; if(f.city&&l.city!==f.city)return false;
  if(f.locality&&!l.locality.toLowerCase().includes(f.locality.toLowerCase()))return false;
  if(f.priceBand&&!inBand(l.price,f.priceBand))return false;
  if(f.rentBand&&!inRentBand(l.rent,f.rentBand))return false;
  if(f.ppsfMax&&l.ppsf>+f.ppsfMax)return false;
  if(f.areaMin&&l.area<+f.areaMin)return false; if(f.areaMax&&l.area>+f.areaMax)return false;
  if(f.facing&&l.facing!==f.facing)return false; if(f.roadMin&&l.road<+f.roadMin)return false;
  if(f.zoning&&l.zone!==f.zoning)return false; if(f.furnishing&&l.furnishing!==f.furnishing)return false;
  if(f.floorMin&&((l.floors??l.floor)==null||(l.floors??l.floor)<+f.floorMin))return false;
  if(f.parkingMin&&l.parking<+f.parkingMin)return false; if(f.powerMin&&l.power<+f.powerMin)return false;
  if(f.ceilingMin&&l.ceiling<+f.ceilingMin)return false;
  if(f.leaseTermMin&&(l.leaseTerm==null||l.leaseTerm<+f.leaseTermMin))return false;
  if(f.lockInMin&&(l.lockIn==null||l.lockIn<+f.lockInMin))return false;
  if(f.yieldMin&&(l.yieldPct==null||l.yieldPct<+f.yieldMin))return false;
  if(f.distHwyMax&&(l.distHwy==null||l.distHwy>+f.distHwyMax))return false; if(f.distMetroMax&&(l.distMetro==null||l.distMetro>+f.distMetroMax))return false;
  if(f.distAirMax&&(l.distAir==null||l.distAir>+f.distAirMax))return false; if(f.distCentreMax&&(l.distCentre==null||l.distCentre>+f.distCentreMax))return false;
  if(f.sellerType&&l.sellerType!==f.sellerType)return false;
  if(f.doc&&!l.docs[f.doc])return false; if(f.posted&&l.days>+f.posted)return false;
  for(const [k] of CDEF){if(f[k]){if(k==="verifiedOnly"){if(!l.verified||l.sample)return false}else if(k==="docsOnly"){if(!l.docsChecked||l.sample)return false}else if(k==="hlOnly"){if(l.highlight==="none")return false}else if(!l[k])return false}}
  return true;
}
const HLW={spotlight:3,prime:2,featured:1,sponsored:1,none:0};
function sortList(list){const s=$("#sortSel").value;const val=l=>l.price??l.rent??0;const arr=[...list];
 if(s==="priceAsc")arr.sort((a,b)=>val(a)-val(b)); else if(s==="priceDesc")arr.sort((a,b)=>val(b)-val(a));
 else if(s==="ppsf")arr.sort((a,b)=>a.ppsf-b.ppsf); else if(s==="areaDesc")arr.sort((a,b)=>b.area-a.area);
 else if(s==="newest")arr.sort((a,b)=>a.days-b.days); else arr.sort((a,b)=>HLW[b.highlight]-HLW[a.highlight]||b.views-a.views); return arr}
function activeChips(){const f=state.filters;const out=[];const lbl=k=>{const fd=FDEF.find(x=>x.k===k);if(fd)return fd.label;const cd=CDEF.find(x=>x[0]===k);return cd?cd[1]:k};
 const val=(k,v)=>{const fd=FDEF.find(x=>x.k===k);if(fd&&fd.labels&&fd.labels[v])return fd.labels[v];return v};
 for(const k in f){if(f[k]===false||f[k]===""||f[k]==null)continue;out.push([k,f[k]===true?lbl(k):`${lbl(k)}: ${val(k,f[k])}`])}
 $("#activeChips").innerHTML=out.map(([k,v])=>`<button class="chip active" data-chip="${k}" title="Remove filter">${esc(v)} ×</button>`).join("");
 $$("#activeChips [data-chip]").forEach(c=>c.addEventListener("click",()=>{const k=c.dataset.chip;state.filters[k]="";const el=$(`[data-f="${k}"],[data-fc="${k}"]`);if(el){el.value="";el.checked=false}render()}))}
function render(){
 const list=sortList(applyFilters(all()));
 $("#resultTitle").textContent=`${state.txn} — big properties in Karnataka`;
 $("#resultCount").textContent=`${list.length} propert${list.length===1?"y":"ies"} found`;
 activeChips();
 const box=$("#listings");$("#noResults").hidden=list.length>0;
 const sig=state.txn+"|"+state.view+"|"+JSON.stringify(state.filters)+"|"+($("#q").value||"")+"|"+$("#sortSel").value;
 if(sig!==state._sig){state._sig=sig;state.limit=12}
 const moreBtn=$("#moreBtn");
 if(moreBtn)moreBtn.hidden=true;
 if(state.view==="map"){const mapped=list.filter(l=>LOCXY[l.locality]);const unmapped=list.filter(l=>!LOCXY[l.locality]);
  box.innerHTML=`<div class="mapbox" role="group" aria-label="Locality map of Bengaluru listings — schematic locality map, not GPS"><span class="map-note">Locality map — schematic positions by area, not GPS coordinates</span>${mapped.map((l,i)=>{const xy=LOCXY[l.locality];const jx=Math.min(94,Math.max(6,xy[0]+((i%3)-1)*2.5)),jy=Math.min(94,Math.max(6,xy[1]+((i%2)*3)));const lbl=l.rent&&!l.price?fmtPrice(l):fmtPrice(l);return `<button class="pin ${["featured","prime","spotlight"].includes(l.highlight)?"gold":""}" style="left:${jx}%;top:${jy}%" data-open="${l.id}" aria-label="${esc(l.title)} — ${esc(l.locality)}, ${esc(fmtPrice(l))}" title="${esc(l.title)} — ${esc(l.locality)}">${esc(lbl)}</button>`}).join("")}</div>${unmapped.length?`<div class="map-unmapped"><h3>Outside the Bengaluru locality map</h3>${unmapped.map((l,i)=>card(l,i)).join("")}</div>`:""}`}

 else if(state.view==="locality"){if(moreBtn)moreBtn.hidden=true;const g={};list.forEach(l=>{(g[l.locality]=g[l.locality]||[]).push(l)});
  box.innerHTML=Object.keys(g).sort().map(k=>`<div class="locality-group"><h3>${esc(k)} — ${g[k].length}</h3></div>`+g[k].map((l,i)=>card(l,i)).join("")).join("");}
 else {const vis=list.slice(0,state.limit);box.innerHTML=vis.map((l,i)=>card(l,i)).join("");if(moreBtn){moreBtn.hidden=list.length<=state.limit;moreBtn.textContent=`Show more (${list.length-state.limit} more)`}}
 box.className="grid"+(state.view==="list"?" list":"");
 renderRecent(); bindCards(box); renderPrime();
}
function bindCards(scope){scope.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>openDetail(b.dataset.open));
 scope.querySelectorAll("[data-save]").forEach(b=>b.onclick=()=>toggleSave(b.dataset.save));
 scope.querySelectorAll("[data-compare]").forEach(b=>b.onclick=()=>addCompare(b.dataset.compare))}
function renderRecent(){const items=recent.map(id=>all().find(l=>l.id===id)).filter(Boolean);
 $("#recentSection").hidden=!items.length;const box=$("#recentList");box.innerHTML=items.map((l,i)=>card(l,i)).join("");bindCards(box)}
function toggleSave(id){saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];persistSaved();$("#savedCount").textContent=saved.length;render();renderSaved();const nb=document.querySelector(`[data-save="${id}"]`);if(nb&&(document.activeElement===document.body))nb.focus();toast(saved.includes(id)?"Saved":"Removed from saved")}
function addCompare(id){if(compare.includes(id)){openCompare();return}if(compare.length>=3){toast("Compare holds 3 properties. Clear one first.");return}compare.push(id);LS.set("compare",compare);updateCompareBar();toast("Added to compare")}
function updateCompareBar(){$("#compareBar").hidden=!compare.length;$("#compareText").textContent=`Compare: ${compare.length} of 3 selected`}
/* ---------- Detail ---------- */
let current=null;
let _lastFocus=null;
function trapTab(e,modal){if(e.key==="Escape"){modal.hidden=true;if(_lastFocus)_lastFocus.focus();return}if(e.key!=="Tab")return;const f=[...modal.querySelectorAll("button,a[href],input,select,textarea,[tabindex]")].filter(el=>(!el.disabled&&el.offsetParent!==null)||el===document.activeElement);if(!f.length)return;const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}
function openDetail(id){const l=all().find(x=>x.id===id);if(!l)return;current=l;l.views++;if(userListings.some(x=>x.id===id)){userListings=userListings.map(x=>x.id===id?{...x,views:l.views}:x);LS.set("userListings",userListings)}recent=[id,...recent.filter(x=>x!==id)].slice(0,6);LS.set("recent",recent);
 const _me=currentMember();const _myPhones=[...new Set([...(LS.get("myPhones",[])),...(_me?[_me.mobile]:[])])];
 const revealed=enquiries.some(e=>e.listingId===id&&_myPhones.includes(e.phone));
 const docRow=[["Title deed","title"],["EC","ec"],["Khata","khata"],["Conversion","conversion"],["RERA","rera"]].map(([n,k])=>`<div class="doc"><b>${n}</b>${l.docs[k]?"Available":"Not available"}</div>`).join("");
 $("#detailBody").innerHTML=`<div class="d-art" id="dArt" ${l.photos&&l.photos.length?`style="background-image:url(${l.photos[0]});background-size:cover;background-position:center" data-photo="1"`: ``}>${l.photos&&l.photos.length?"":artSVG(l)}</div>${l.photos&&l.photos.length?`<div class="thumbs">${l.photos.map((p,i)=>`<button class="thumb ${i===0?"active":""}" data-photo-idx="${i}" style="background-image:url(${p});background-size:cover" aria-label="Photo ${i+1}"></button>`).join("")}</div>`:""}
 <p class="muted sm-note">No photos provided — the survey diagram above is drawn from this listing's stated area, facing and road width.</p>
 <div class="badges">${badges(l)}</div><h2 id="dTitle">${esc(l.title)}</h2>
 <p class="muted">${esc(l.locality)}, ${esc(l.city)} · ${esc(l.type)} · ${esc(l.txn)} · Seller: ${esc(l.sellerName)} (${esc(l.sellerType)})</p>
 <p class="price">${fmtPrice(l)} · ${inr(l.ppsf)} per sq.ft · Area ${areaFmt(l)} (${l.area.toLocaleString("en-IN")} sq.ft)</p>
 <p>${esc(l.desc)}</p>
 <div class="cmp-scroll" tabindex="0" role="region" aria-label="Property specification table"><table class="cmp"><tr><th>Facing</th><td>${esc(l.facing)}</td><th>Road width</th><td>${l.road} ft</td></tr>
 <tr><th>Zoning</th><td>${esc(l.zone)}</td><th>NA-converted</th><td>${l.na?"Yes":"No"}</td></tr>
 <tr><th>Clear title</th><td>${l.clear?"Yes":"Check documents"}</td><th>RERA</th><td>${l.rera?"Registered"+(l.reraNo?" — "+esc(l.reraNo):""):"Not registered"}</td></tr>
 ${l.leaseTerm?`<tr><th>Lease term</th><td>${l.leaseTerm} months</td><th>Lock-in</th><td>${l.lockIn??"—"} months</td></tr>`:""}
 ${l.yieldPct?`<tr><th>Rental yield</th><td>${l.yieldPct}%</td><th>Monthly rent</th><td>${inr(l.rent)}</td></tr>`:""}
 ${l.auctionDate?`<tr><th>Auction date</th><td>${esc(l.auctionDate)}</td><th>Reserve price</th><td>${inr(l.reserve)}</td></tr>`:""}
 ${(["Warehouse","Factory","Cold Storage","Commercial Complex","Office Building","Retail / Showroom","Hotel","Hospital","School / Institution","Large Project"].includes(l.type)&&(l.ceiling||l.power||l.docks))?`<tr><th>Ceiling / Power</th><td>${l.ceiling?l.ceiling+" ft":"—"} / ${l.power?l.power+" kW":"—"}</td><th>Dock levellers</th><td>${l.docks?"Yes":"No"}</td></tr>`:""}
 ${(["Warehouse","Factory","Cold Storage","Commercial Complex","Office Building","Retail / Showroom","Hotel","Hospital","School / Institution","Large Project"].includes(l.type)&&(l.parking||l.floors||l.furnishing))?`<tr><th>Parking / Floors</th><td>${l.parking??"—"} cars / ${l.floors??"—"}</td><th>Furnishing</th><td>${esc(l.furnishing||"—")}</td></tr>`:""}
 ${l.deposit&&l.rent?`<tr><th>Security deposit</th><td>${l.deposit} months of rent</td><th></th><td></td></tr>`:""}
 <tr><th>Distances</th><td colspan="3">Highway ${l.distHwy??"—"} km · Metro ${l.distMetro??"—"} km · Airport ${l.distAir??"—"} km · City centre ${l.distCentre??"—"} km</td></tr></table></div>
 <h3 style="margin-top:16px">Documents</h3><div class="docs">${docRow}</div>
 <p class="muted sm-note">Verification status: <strong>${esc(l.vstate||(l.docsChecked?"Docs Checked":"Docs Pending"))}</strong> — the current platform workflow state for this listing. It is not a legal guarantee.</p>
 ${(l.price&&(l.txn==="Sell"||l.txn==="Pre-Leased"))?`<div class="emi-box"><h3>EMI / loan calculator</h3>
 <label>Loan amount (₹)<input id="emiAmt" type="number" min="0" value="${Math.round(l.price*0.8)}"></label>
 <label>Interest rate % / year<input id="emiRate" type="number" min="0" step="0.1" value="9"></label>
 <label>Tenure (years)<input id="emiYrs" type="number" min="1" max="30" value="15"></label>
 <p id="emiOut" class="form-msg"></p><p class="muted sm-note">Indicative only — actual loan terms depend on the bank, the property documents and your eligibility. Loan is capped at the asking price.</p></div>`:""}
 ${l.rent&&(l.txn==="Rent"||l.txn==="Lease")?`<div class="emi-box"><h3>Move-in cost</h3><p>First month ${inr(l.rent)} + deposit ${l.deposit??6} months (${inr((l.deposit??6)*l.rent)}) = <strong>${inr(l.rent+((l.deposit??6)*l.rent))}</strong> before you move in, plus any brokerage or agreement costs the seller states.</p></div>`:""}
 ${l.txn==="Auction"?`<div class="visit-box"><h3>Inspections</h3><p class="muted">Auction properties are inspected through the auction facilitator and the official auction notice — there is no seller site-visit booking for this listing.</p></div>`:`<div class="visit-box"><h3>Schedule a site visit</h3><p class="muted sm-note">Demo build: the request is stored in this browser and shown in the seller dashboard on this device.</p>`}
 <form id="visitForm"><label>Date<input id="vDate" type="date" required></label>
 <label>Time<select id="vTime"><option>10:00 AM</option><option>12:00 PM</option><option>3:00 PM</option><option>5:00 PM</option></select></label>
 <label>Your name<input id="vName" required></label><label>Your mobile<input id="vPhone" inputmode="tel" required></label>
 <button class="btn secondary" type="submit">Request site visit</button><p id="visitMsg" class="form-msg" role="status"></p></form></div>
 <h3>Seller contact</h3><p id="phoneLine">${revealed?`Phone: <strong>+91 ${esc(l.phone)}</strong> <a class="btn secondary sm" href="https://wa.me/91${esc(l.phone)}" target="_blank" rel="noopener">WhatsApp</a> <a class="btn secondary sm" href="tel:+91${esc(l.phone)}">Call</a>`:`Phone stays masked (+91 •••••${esc(l.phone.slice(-3))}) until you send an enquiry.`}</p>
 <form id="enqForm"><label>Your name<input id="enqName" required></label><label>Your mobile<input id="enqPhone" inputmode="tel" required></label>
 <label>Message<textarea id="enqMsg" rows="2">I am interested in ${esc(l.title)} (${esc(l.type)}, ${esc(l.locality)}) at ${esc(fmtPrice(l))}. Please share documents and next steps.</textarea></label>
 <button class="btn primary" type="submit">Send enquiry &amp; reveal number</button><p id="enqMsgOut" class="form-msg" role="status"></p></form>
 <div class="actions" style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><button class="btn secondary" id="dSave">${saved.includes(l.id)?"Saved":"Save"}</button>
 <button class="btn secondary" id="dCompare">Compare</button><button class="btn secondary" id="dShare">Share — copy link</button><a class="btn secondary" id="dWa" target="_blank" rel="noopener">Share on WhatsApp</a></div>`;
 if($("#detailModal").hidden)_lastFocus=document.activeElement;$("#compareModal").hidden=true;$("#detailModal").hidden=false;$("#detailClose").focus();
 const waText=encodeURIComponent(`${l.title} — ${fmtPrice(l)} in ${l.locality}, ${l.city}. See it on Propertiesindi: ${location.origin}${location.pathname}#${l.id}`);const waEl=$("#dWa");if(waEl)waEl.href=`https://wa.me/?text=${waText}`;
 {const _m2=currentMember();if(_m2){const en=$("#enqName"),ep=$("#enqPhone"),vn=$("#vName"),vp=$("#vPhone");if(en&&!en.value)en.value=_m2.name;if(ep&&!ep.value)ep.value=_m2.mobile;if(vn&&!vn.value)vn.value=_m2.name;if(vp&&!vp.value)vp.value=_m2.mobile}}
 $$("#detailBody [data-photo-idx]").forEach(t=>{t.setAttribute("aria-pressed",t.classList.contains("active")?"true":"false");t.onclick=()=>{$$("#detailBody [data-photo-idx]").forEach(x=>{x.classList.remove("active");x.setAttribute("aria-pressed","false")});t.classList.add("active");t.setAttribute("aria-pressed","true");$("#dArt").style.backgroundImage=`url(${l.photos[+t.dataset.photoIdx]})`}});
 $("#dSave").onclick=()=>toggleSave(l.id);$("#dCompare").onclick=()=>addCompare(l.id);
 $("#dShare").onclick=async()=>{const link=location.origin+location.pathname+"#"+l.id;try{await navigator.clipboard.writeText(link);toast("Link copied")}catch(e){toast("Copy this link: "+link)}};
 const emiCalc=()=>{const P=+$("#emiAmt").value,R=+$("#emiRate").value,Y=+$("#emiYrs").value,out=$("#emiOut");if(!out)return;
  if(!(P>0)||!(R>=0)||!(Y>=1)){out.textContent="Enter a loan amount above 0, a rate of 0 or more, and at least 1 year.";out.className="form-msg err";return}
  const Pc=Math.min(P,current?current.price||P:P);if(Pc!==P){out.textContent="Loan amount capped at the asking price "+inr(Pc)+"."; }
  const Yc=Math.min(30,Math.max(1,Y));const r=R/1200,n=Yc*12;const emi=r===0?Pc/n:Pc*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);const total=emi*n;const Puse=Pc;
  out.textContent=`Monthly EMI ${inr(Math.round(emi))} · Total interest ${inr(Math.round(total-Puse))} · Total payable ${inr(Math.round(total))}`;out.className="form-msg ok"};
 if($("#emiAmt")){["emiAmt","emiRate","emiYrs"].forEach(id=>$("#"+id).addEventListener("input",emiCalc));emiCalc()}
 const vf=$("#visitForm");if(vf)vf.onsubmit=e=>{e.preventDefault();const out=$("#visitMsg");const nm=$("#vName").value.trim(),ph=$("#vPhone").value.trim(),dt=$("#vDate").value;
  if(!dt){out.textContent="Pick a visit date.";out.className="form-msg err";return}
  if(dt<new Date().toISOString().slice(0,10)){out.textContent="That date has passed — pick a future date.";out.className="form-msg err";return}
  if(nm.length<2){out.textContent="Enter your name.";out.className="form-msg err";return}
  if(!/^[6-9]\d{9}$/.test(ph)){out.textContent="Enter a valid 10-digit Indian mobile number.";out.className="form-msg err";return}
  const visits=LS.get("visits",[]);visits.push({id:"v"+Date.now(),listingId:l.id,name:nm,phone:ph,date:dt,time:$("#vTime").value,at:Date.now()});
  if(!LS.set("visits",visits)){out.textContent="Could not save the visit request — browser storage is full. Free up space and try again.";out.className="form-msg err";return}
  out.textContent="Site visit requested for "+dt+" at "+$("#vTime").value+". The seller sees it in their dashboard (demo build: stored in this browser).";out.className="form-msg ok"};
 $("#enqForm").onsubmit=e=>{e.preventDefault();const name=$("#enqName").value.trim(),ph=$("#enqPhone").value.trim(),out=$("#enqMsgOut");
  if(name.length<2){out.textContent="Enter your name so the seller can address you.";out.className="form-msg err";return}
  if(!/^[6-9]\d{9}$/.test(ph)){out.textContent="Enter a valid 10-digit Indian mobile number.";out.className="form-msg err";return}
  enquiries.push({id:"e"+Date.now(),listingId:l.id,name,phone:ph,msg:$("#enqMsg").value,status:"New",at:Date.now()});if(!LS.set("enquiries",enquiries)){out.textContent="Could not save your enquiry — browser storage is full. Free up space and try again.";out.className="form-msg err";return}const _mp=LS.get("myPhones",[]);if(!_mp.includes(ph)){_mp.push(ph);LS.set("myPhones",_mp)}
  out.textContent="Enquiry sent and stored in this browser (demo build — the seller sees it in their dashboard on this device). Seller number revealed below.";out.className="form-msg ok";
  const pl=$("#phoneLine");if(pl)pl.innerHTML=`Phone: <strong>+91 ${esc(l.phone)}</strong> <a class="btn secondary sm" href="https://wa.me/91${esc(l.phone)}" target="_blank" rel="noopener">WhatsApp</a> <a class="btn secondary sm" href="tel:+91${esc(l.phone)}">Call</a>`;toast("Enquiry sent")};
 render();
}
/* ---------- Compare ---------- */
function openCompare(){const items=compare.map(id=>all().find(l=>l.id===id)).filter(Boolean);if(!items.length)return;
 const rows=[["Price",l=>fmtPrice(l)],["Price / sq.ft",l=>inr(l.ppsf)],["Area",l=>l.area.toLocaleString("en-IN")+" sq.ft"],["Type",l=>l.type],["Transaction",l=>l.txn],["Locality",l=>l.locality+", "+l.city],["Facing",l=>l.facing],["Road",l=>l.road+" ft"],["Zoning",l=>l.zone],["NA-converted",l=>l.na?"Yes":"No"],["Clear title",l=>l.clear?"Yes":"No"],["Documents",l=>["title","ec","khata","conversion","rera"].filter(k=>l.docs[k]).length+" of 5 available"],["Ceiling / Power / Docks",l=>`${l.ceiling||"—"} ft / ${l.power||"—"} kW / ${l.docks?"Yes":"No"}`],["Parking / Floors",l=>`${l.parking??"—"} / ${l.floors??"—"}`],["Lease / Lock-in / Deposit",l=>l.leaseTerm?`${l.leaseTerm} mo / ${l.lockIn??"—"} mo / ${l.deposit??"—"} mo`:"—"],["Yield",l=>l.yieldPct?l.yieldPct+"%":"—"],["Auction date",l=>l.auctionDate||"—"],["Seller",l=>l.sellerType]];
 $("#compareBody").innerHTML=`<h2>Compare properties</h2><div class="cmp-scroll" tabindex="0" role="region" aria-label="Comparison table, scroll horizontally"><table class="cmp"><tr><th></th>${items.map(l=>`<th>${esc(l.title)} <button class="btn ghost sm" data-uncompare="${l.id}" aria-label="Remove ${esc(l.title)} from compare">Remove</button></th>`).join("")}</tr>${rows.map(([n,f])=>`<tr><th>${n}</th>${items.map(l=>`<td>${esc(f(l))}</td>`).join("")}</tr>`).join("")}</table></div>`;
 $$("#compareBody [data-uncompare]").forEach(b=>b.onclick=()=>{compare=compare.filter(x=>x!==b.dataset.uncompare);LS.set("compare",compare);updateCompareBar();if(compare.length)openCompare();else $("#compareModal").hidden=true});
 $("#detailModal").hidden=true;$("#compareModal").hidden=false;_lastFocus=document.activeElement;$("#compareClose").focus()}
/* ---------- Post Property ---------- */
function buildPost(){
 $("#postForm").innerHTML=`
 <label>Transaction type<select id="pTxn">${TXNS.map(t=>`<option>${t}</option>`).join("")}</select></label>
 <label>Title<input id="pTitle" placeholder="e.g. 30×50 plot near Devanahalli" required></label>
 <label>Property type<select id="pType">${TYPES.map(t=>`<option>${t}</option>`).join("")}</select></label>
 <label>City / District<select id="pCity">${CITIES.map(c=>`<option>${c}</option>`).join("")}</select></label>
 <label>Locality<input id="pLocality" required></label>
 <div class="ptype sale"><label>Total price (₹)<input id="pPrice" type="number" min="0"></label></div>
 <div class="ptype lease rent pre" hidden><label>Monthly rent (₹)<input id="pRent" type="number" min="0"></label></div>
 <div class="ptype lease rent" hidden><label>Lease term (months)<input id="pTerm" type="number" min="1"></label><label>Lock-in (months)<input id="pLock" type="number" min="0"></label><label>Deposit (months of rent)<input id="pDep" type="number" min="0" value="6"></label></div>
 <div class="ptype pre" hidden><label>Rental yield %<input id="pYield" type="number" step="0.1" min="0"></label></div>
 <div class="ptype auction" hidden><label>Auction date<input id="pAucDate" type="date"></label><label>Reserve price (₹)<input id="pReserve" type="number" min="0"></label></div>
 <label>Area (sq.ft)<input id="pArea" type="number" min="1" required></label>
 <label>Facing<select id="pFacing">${["East","West","North","South","North-East","North-West","South-East","South-West"].map(x=>`<option>${x}</option>`).join("")}</select></label>
 <label>Road width (ft)<input id="pRoad" type="number" min="0" value="30"></label>
 <label>Furnishing<select id="pFurn">${["Bare Shell","Warm Shell","Fully Furnished"].map(x=>`<option>${x}</option>`).join("")}</select></label>
 <label>Floor (buildings)<input id="pFloor" type="number" min="0"></label>
 <label>Total floors<input id="pFloors" type="number" min="0"></label>
 <label>Parking (cars)<input id="pParking" type="number" min="0" value="0"></label>
 <label>Power load (kW)<input id="pPower" type="number" min="0" value="0"></label>
 <label>Ceiling height (ft)<input id="pCeiling" type="number" min="0" value="0"></label>
 <label class="check"><input type="checkbox" id="pDocks"> Dock levellers</label>
 <label>RERA registration no. (if registered)<input id="pReraNo" type="text" placeholder="e.g. PRM/KA/RERA/…"></label>
 <label>Distance to highway (km)<input id="pDH" type="number" min="0"></label>
 <label>Distance to metro (km)<input id="pDM" type="number" min="0"></label>
 <label>Distance to airport (km)<input id="pDA" type="number" min="0"></label>
 <label>Distance to city centre (km)<input id="pDC" type="number" min="0"></label>
 <label>Zoning<select id="pZone">${["Residential","Commercial","Industrial","Agricultural","Mixed"].map(x=>`<option>${x}</option>`).join("")}</select></label>
 <label class="check"><input type="checkbox" id="pNa"> NA-converted (tick only if the land is legally converted)</label>
 <label class="check"><input type="checkbox" id="pClear" checked> Clear title</label>
 <label class="check"><input type="checkbox" id="pCorner"> Corner plot</label>
 <label class="check"><input type="checkbox" id="pGated"> Gated layout</label>
 <fieldset><legend>Documents available</legend>${[["title","Title deed"],["ec","EC"],["khata","Khata"],["conversion","Conversion"],["rera","RERA"]].map(([k,n])=>`<label class="check"><input type="checkbox" id="pd_${k}"> ${n}</label>`).join("")}</fieldset>
 <label>Your name / firm<input id="pSeller" required></label>
 <label>Your mobile (dashboard login)<input id="pPhone" inputmode="tel" required></label>
 <label>Listed by<select id="pSellerType">${["Owner","Agent","Developer"].map(x=>`<option>${x}</option>`).join("")}</select></label>
 <label>Description<textarea id="pDesc" rows="3"></textarea></label>
 <label>Photos — up to 3, images only, 2 MB each<input id="pPhotos" type="file" accept="image/*" multiple></label><div id="photoPrev" class="photo-prev" aria-live="polite"></div><p id="photoMsg" class="form-msg" role="status"></p>
 <label>Add a highlight (optional, request-based — no online payment)<select id="pHl"><option value="none">No highlight — free</option>${PLANS.slice(0,3).map(p=>`<option value="${p.id}">${p.name} — ${inr(p.price)} / ${p.dur}</option>`).join("")}</select></label>
 <button class="btn primary" type="submit">Publish property</button>`;
 const sync=()=>{const t=$("#pTxn").value;$$(".ptype").forEach(e=>{e.hidden=!((e.classList.contains("sale")&&(t==="Sell"||t==="Pre-Leased"||t==="Auction"||t==="Joint Venture"))||(e.classList.contains("lease")&&t==="Lease")||(e.classList.contains("rent")&&t==="Rent")||(e.classList.contains("pre")&&t==="Pre-Leased")||(e.classList.contains("auction")&&t==="Auction"))})};
 $("#pTxn").addEventListener("change",sync);sync();
 window._postPhotos=[];
 const pIn=$("#pPhotos");
 if(pIn)pIn.addEventListener("change",()=>{const prev=$("#photoPrev"),pm=$("#photoMsg");prev.innerHTML="";window._postPhotos=[];pm.textContent="";pm.className="form-msg";
  const files=[...pIn.files].slice(0,3);
  if(pIn.files.length>3){pm.textContent="Only the first 3 photos are kept.";pm.className="form-msg err"}
  files.forEach(f=>{if(!f.type.startsWith("image/")){pm.textContent="Photos must be image files — "+f.name+" was skipped.";pm.className="form-msg err";return}
   if(f.size>2*1024*1024){pm.textContent=f.name+" is over 2 MB and was skipped. Add a smaller photo.";pm.className="form-msg err";return}
   const rd=new FileReader();rd.onerror=()=>{pm.textContent="Could not read "+f.name+". Try a different photo.";pm.className="form-msg err"};
   rd.onload=()=>{const raw=rd.result;const done=url=>{if(window._postPhotos.join("").length+url.length>900000){pm.textContent="Photos are too large in total. Fewer or smaller photos, please.";pm.className="form-msg err";return}window._postPhotos.push(url);const im=document.createElement("img");im.src=url;im.alt="Photo preview "+(window._postPhotos.length);prev.appendChild(im);
    const rm=document.createElement("button");rm.type="button";rm.className="btn ghost sm";rm.textContent="Remove";rm.setAttribute("aria-label","Remove photo "+window._postPhotos.length);
    rm.onclick=()=>{const ix=window._postPhotos.indexOf(url);if(ix>=0)window._postPhotos.splice(ix,1);im.remove();rm.remove()};prev.appendChild(rm)};
    const img=new Image();let settled=false;img.onload=()=>{if(settled)return;settled=true;try{const sc=Math.min(1,640/Math.max(img.width,img.height));const cv=document.createElement("canvas");cv.width=Math.max(1,Math.round(img.width*sc));cv.height=Math.max(1,Math.round(img.height*sc));cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);done(cv.toDataURL("image/jpeg",0.72))}catch(e){done(raw)}};
    img.onerror=()=>{if(!settled){settled=true;done(raw)}};setTimeout(()=>{if(!settled){settled=true;done(raw)}},900);img.src=raw};
   rd.readAsDataURL(f)})});
 $("#postForm").addEventListener("submit",e=>{e.preventDefault();const msg=$("#postMsg");const fail=t=>{msg.textContent=t;msg.className="form-msg err"};
  const title=$("#pTitle").value.trim(),loc=$("#pLocality").value.trim(),area=+$("#pArea").value,ph=$("#pPhone").value.trim(),txn=$("#pTxn").value;
  if(title.length<8)return fail("Give the property a clear title (at least 8 characters) — include size or locality.");
  if(!loc)return fail("Add the locality so buyers can find it.");
  if(!(area>0))return fail("Enter the area in sq.ft — it drives price-per-sq.ft search.");
  if(!/^[6-9]\d{9}$/.test(ph))return fail("Enter a valid 10-digit Indian mobile — it is also your dashboard login.");
  const price=+$("#pPrice").value||null,rent=+$("#pRent").value||null;
  if(txn==="Sell"&&!price)return fail("Enter the total sale price.");
  if(txn==="Joint Venture"&&!price)return fail("Enter the indicative project/land value for a Joint Venture listing.");
  if(txn==="Pre-Leased"&&!price)return fail("Enter the property price for a Pre-Leased listing.");
  if(!$("#pSeller").value.trim())return fail("Enter the seller name.");
  if((txn==="Lease"||txn==="Rent")&&!rent)return fail("Enter the monthly rent for a "+txn+" listing.");
  if((txn==="Lease"||txn==="Rent")&&!(+$("#pTerm").value>0))return fail("Enter the lease term in months.");
  if(txn==="Pre-Leased"&&!(+$("#pYield").value>0))return fail("Pre-leased listings need a rental yield %.");
  if(txn==="Auction"&&(!$("#pAucDate").value||!(+$("#pReserve").value>0)))return fail("Auction listings need a date and a reserve price.");
  const effPrice=txn==="Auction"?(+$("#pReserve").value):price;
  const l=mk({sample:false,id:"u"+Date.now(),title,txn,type:$("#pType").value,city:$("#pCity").value,locality:loc,price:effPrice,rent,ppsf:Math.round((effPrice||rent||0)/(area||1)),area,facing:$("#pFacing").value,road:+$("#pRoad").value||0,zone:$("#pZone").value,na:$("#pNa").checked,clear:$("#pClear").checked,corner:$("#pCorner").checked,gated:$("#pGated").checked,leaseTerm:+$("#pTerm").value||null,lockIn:+$("#pLock").value||null,deposit:$("#pDep").value===""?6:+$("#pDep").value,yieldPct:+$("#pYield").value||null,auctionDate:$("#pAucDate").value||null,reserve:+$("#pReserve").value||null,docs:{title:$("#pd_title").checked,ec:$("#pd_ec").checked,khata:$("#pd_khata").checked,conversion:$("#pd_conversion").checked,rera:$("#pd_rera").checked},rera:$("#pd_rera").checked,verified:false,docsChecked:false,sellerType:$("#pSellerType").value,sellerName:$("#pSeller").value.trim(),phone:ph,views:1,days:0,furnishing:$("#pFurn").value,floor:+$("#pFloor").value||null,floors:+$("#pFloors").value||null,parking:+$("#pParking").value||0,power:+$("#pPower").value||0,ceiling:+$("#pCeiling").value||0,docks:$("#pDocks").checked,distHwy:$("#pDH").value===""?null:+$("#pDH").value,distMetro:$("#pDM").value===""?null:+$("#pDM").value,distAir:$("#pDA").value===""?null:+$("#pDA").value,distCentre:$("#pDC").value===""?null:+$("#pDC").value,reraNo:$("#pReraNo").value.trim(),vstate:"Docs Pending",desc:$("#pDesc").value.trim()||"Seller-listed property. Send an enquiry for full details."});
  l.photos=(window._postPhotos||[]).slice(0,3);window._postPhotos=[];l.highlight="none";userListings.unshift(l);
  if(!LS.set("userListings",userListings)){userListings=userListings.filter(x=>x.id!==l.id);return fail("Storage is full in this browser — your listing and photos could not be saved. Remove a photo or use fewer photos, then publish again.")}
  if(!(LS.get("userListings",[]).some(x=>x.id===l.id))){return fail("Your listing could not be saved in this browser. Try again with fewer photos.")}
  const hl=$("#pHl").value;if(hl!=="none"){hlReq.push({listingId:l.id,plan:hl,status:"Requested",phone:ph,at:Date.now()});LS.set("hlRequests",hlReq)}
  const _ss=LS.get("savedSearches",[]);const _matches=LS.get("searchMatches",[]);
  _ss.forEach((s,si)=>{if(matchListing(l,s.txn,s.filters||{},(s.q||"").toLowerCase())&&!_matches.some(m=>m.searchIdx===si&&m.listingId===l.id))_matches.push({searchIdx:si,owner:s.owner||"guest",listingId:l.id,at:Date.now()})});
  (LS.get("alerts",[])).forEach((a,ai)=>{if(matchListing(l,a.txn,a.filters||{},"")&&!_matches.some(m=>m.alertIdx===ai&&m.listingId===l.id))_matches.push({alertIdx:ai,owner:a.owner||"guest",listingId:l.id,at:Date.now()})});
  LS.set("searchMatches",_matches);
  msg.textContent="Published. Your property is live under "+txn+(hl!=="none"?" and its highlight request is in your dashboard.":".");msg.className="form-msg ok";
  e.target.reset();state.txn=txn;syncTxnTabs();showView("home");render();openDetail(l.id)});
}
/* ---------- Dashboard ---------- */
function renderDashboard(phone){
 const mine=all().filter(l=>l.phone===phone);const box=$("#dashList");const msg=$("#dashMsg");
 if(!mine.length){box.innerHTML=`<div class="empty"><h3>No listings on this number</h3><p>Post a property with this mobile number and it will appear here.</p><button class="btn primary" data-nav="post">Post a property</button></div>`;bindNav(box);return}
 msg.textContent=mine.length+" listing(s) · "+enquiries.filter(e=>mine.some(l=>l.id===e.listingId)).length+" enquiries";msg.className="form-msg ok";
 const visitsAll=LS.get("visits",[]);
 box.innerHTML=mine.map(l=>{const enqs=enquiries.filter(e=>e.listingId===l.id);const reqs=hlReq.filter(r=>r.listingId===l.id);const vts=visitsAll.filter(v=>v.listingId===l.id);const svd=saved.filter(id=>id===l.id).length;
  const canSee=(()=>{const m=currentMember();return !!(m&&m.mobile===phone)})();const canManage=canSee;
  return `<div class="dash-card"><strong>${esc(l.title)}</strong>${l.sold?` <span class="badge urgent">Sold / Closed</span>`:""}<p class="meta">${esc(l.txn)} · Highlight: ${reqs.length&&l.highlight==="none"?"none yet — request pending":esc(l.highlight)}${reqs.length?" · Request: "+reqs.map(r=>esc(r.plan)+" ("+esc(r.status)+")").join(", "):""}</p>${reqs.length&&l.highlight==="none"?`<p class="muted sm-note">Next step: our team confirms the ${esc(reqs[reqs.length-1].plan)} request and payment on a call — the badge goes live only after approval. Until then your listing stays free.</p>`:""}
  <p class="meta">${l.sample?"Sample baseline counters (seed figures, not measured performance)":"Analytics (this device) — views counted on this device only"}: ${l.views} views · ${savesCount(l.id)} saves · ${enqs.length} enquiries · ${vts.length} visit requests</p>
  <p class="meta">Verification: <strong>${esc(l.vstate||(l.docsChecked?"Docs Checked":"Docs Pending"))}</strong>${(l.vstate==="Docs Pending"&&canManage)?` <button class="btn secondary sm" data-vreq="${l.id}">Request verification</button>`:""}</p>
  ${enqs.length?`<h4>Lead inbox</h4>${canManage?"":`<p class="muted sm-note">Lead details and actions are visible only to this listing's seller when signed in with +91 ${esc(phone)}. Counts above still show.</p>`}${enqs.map(e=>`<div class="lead"><p class="meta">${canManage?`Enquiry from ${esc(e.name)} (+91 ${esc(e.phone)}): ${esc(e.msg)}`:`Enquiry received (details hidden — seller access only)`}</p>${canManage?`<label>Status<select data-eq="${e.id||""}" aria-label="Status for enquiry from ${esc(e.name)}">`:`<label hidden>Status<select data-eq="${e.id||""}" disabled>`}${["New","Contacted","Closed"].map(s=>`<option ${s===(e.status||"New")?"selected":""}>${s}</option>`).join("")}</select></label></div>`).join("")}`:""}
  ${vts.length?`<h4>Site visits</h4>${vts.map(v=>`<p class="meta">${canManage?`${esc(v.date)} · ${esc(v.time)} — ${esc(v.name)} (+91 ${esc(v.phone)})`:`Visit booked for ${esc(v.date)} (details hidden — seller access only)`}</p>`).join("")}`:""}
  ${canManage&&userListings.some(x=>x.id===l.id)?`<div class="actions" style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">${l.sold?"":`<button class="btn secondary sm" data-sold="${l.id}">Mark sold / closed</button>`}<button class="btn ghost sm" data-del="${l.id}">Delete listing</button></div>`:""}
  ${canManage?`<label>Highlight this listing<select id="hl_${l.id}">${PLANS.slice(0,3).map(p=>`<option value="${p.id}">${p.name} — ${inr(p.price)} / ${p.dur}</option>`).join("")}</select></label>
  <button class="btn primary sm" data-hl="${l.id}">Request highlight</button>`:`<p class="muted sm-note">Sign in as this seller to manage highlights, verification and lifecycle.</p>`}</div>`}).join("");
 box.querySelectorAll("[data-sold]").forEach(b=>b.onclick=()=>{userListings=userListings.map(x=>x.id===b.dataset.sold?{...x,sold:true}:x);LS.set("userListings",userListings);toast("Listing marked sold / closed");renderDashboard(phone);render()});
 box.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{userListings=userListings.filter(x=>x.id!==b.dataset.del);LS.set("userListings",userListings);toast("Listing deleted");renderDashboard(phone);render()});
 box.querySelectorAll("[data-eq]").forEach(sel=>sel.onchange=()=>{const e=enquiries.find(x=>x.id===sel.dataset.eq);if(e){e.status=sel.value;LS.set("enquiries",enquiries);toast("Lead marked "+sel.value)}});
 box.querySelectorAll("[data-vreq]").forEach(b=>b.onclick=()=>{const id=b.dataset.vreq;
  if(userListings.some(x=>x.id===id)){userListings=userListings.map(x=>x.id===id?{...x,vstate:"Under Review"}:x);LS.set("userListings",userListings)}
  else{const vr=LS.get("vRequests",[]);vr.push({listingId:id,phone,at:Date.now()});LS.set("vRequests",vr)}
  toast("Verification requested — status: Under Review");renderDashboard(phone)});
 box.querySelectorAll("[data-hl]").forEach(b=>b.onclick=()=>{const id=b.dataset.hl;const plan=document.getElementById("hl_"+id).value;const l=all().find(x=>x.id===id);
  hlReq.push({listingId:id,plan,status:"Requested",phone,at:Date.now()});LS.set("hlRequests",hlReq);
  toast("Highlight requested: "+plan+" — it goes live after payment/approval, not instantly.");renderDashboard(phone);render()});
}
/* ---------- Registrations (multi-role) ---------- */
const ROLES=[
 {id:"buyer",name:"Buyer / Investor",desc:"Looking to buy plots, land or big buildings.",fields:[
  {k:"budget",label:"Budget range",kind:"select",opts:["Under ₹50 Lakh","₹50 Lakh – ₹1 Cr","₹1–5 Cr","₹5–25 Cr","Above ₹25 Cr"]},
  {k:"types",label:"Interested property types",kind:"text",ph:"e.g. Residential Plot, Industrial Land"},
  {k:"prefCities",label:"Preferred cities",kind:"text",ph:"e.g. Bengaluru Urban, Mysuru"}]},
 {id:"renter",name:"Renter / Tenant",desc:"Looking to rent or lease a property.",fields:[
  {k:"lookingFor",label:"Looking for (property type)",kind:"select",opts:TYPES},
  {k:"rentBudget",label:"Budget per month (₹)",kind:"number"},
  {k:"neededBy",label:"Needed by",kind:"date"},
  {k:"duration",label:"Lease duration",kind:"select",opts:["Under 12 months","1–3 years","3–5 years","5+ years"]}]},
 {id:"landowner",name:"Land Owner",desc:"Owns land or plots to sell or lease.",fields:[
  {k:"landType",label:"Land type",kind:"select",opts:["Residential Plot","Agricultural Land","Industrial Land","Commercial Land","Gated Layout"]},
  {k:"landArea",label:"Total area",kind:"number"},
  {k:"landUnit",label:"Area unit",kind:"select",opts:["sq.ft","sq.yd","acre","guntha","cent"]},
  {k:"landLocation",label:"Location / district",kind:"text",ph:"Locality, district"},
  {k:"intent",label:"Intent",kind:"select",opts:["Sell","Lease","Joint Venture"]}]},
 {id:"buildingowner",name:"Building / Property Owner",desc:"Owns commercial buildings, warehouses and other big properties.",fields:[
  {k:"bType",label:"Building type",kind:"select",opts:["Commercial Complex","Office Building","Warehouse","Factory","Cold Storage","Retail / Showroom","Hotel","Hospital","School / Institution"]},
  {k:"builtup",label:"Built-up area (sq.ft)",kind:"number"},
  {k:"bLocation",label:"Location",kind:"text",ph:"Locality, city"},
  {k:"intent",label:"Intent",kind:"select",opts:["Sell","Lease","Rent"]}]},
 {id:"broker",name:"Broker / Agent",desc:"Agent or agency listing properties for clients.",fields:[
  {k:"agency",label:"Agency name",kind:"text"},
  {k:"reraAgent",label:"RERA agent registration no.",kind:"text",ph:"e.g. PRM/KA/RERA/…"},
  {k:"areasServed",label:"Areas served",kind:"text",ph:"e.g. Whitefield, Devanahalli"},
  {k:"experience",label:"Years of experience",kind:"number"}]},
 {id:"developer",name:"Developer / Builder",desc:"Builder or developer with projects and layouts.",fields:[
  {k:"company",label:"Company name",kind:"text"},
  {k:"reraDev",label:"RERA developer / project no.",kind:"text"},
  {k:"projects",label:"Ongoing projects (count)",kind:"number"},
  {k:"citiesActive",label:"Cities active in",kind:"text",ph:"e.g. Bengaluru Urban, Tumakuru"}]},
 {id:"advertiser",name:"Advertiser / Business",desc:"Wants banner or featured advertising on Propertiesindi.",fields:[
  {k:"business",label:"Business name",kind:"text"},
  {k:"bizCategory",label:"Business category",kind:"select",opts:["Home Loan","Legal","Interiors","Furniture","Other"]},
  {k:"adBudget",label:"Monthly ad budget (₹)",kind:"number"}]},
 {id:"nri",name:"NRI Buyer",desc:"Buying from outside India.",fields:[
  {k:"country",label:"Country of residence",kind:"text",ph:"e.g. UAE, USA, Singapore"},
  {k:"budget",label:"Budget range",kind:"select",opts:["Under ₹50 Lakh","₹50 Lakh – ₹1 Cr","₹1–5 Cr","₹5–25 Cr","Above ₹25 Cr"]},
  {k:"types",label:"Interested property types",kind:"text",ph:"e.g. Gated Layout, Commercial Complex"},
  {k:"siteVisit",label:"Needs site-visit assistance?",kind:"select",opts:["Yes","No"]}]}
];
let members=LS.get("members",[]),session=LS.get("session",null),regRole="buyer";
function hashPw(pw,salt){let h1=5381,h2=52711;const s=salt+"::"+pw;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=((h1*33)^c)>>>0;h2=((h2*31)+c)>>>0}return "h:"+h1.toString(36)+"."+h2.toString(36)}
function newToken(){try{const a=new Uint8Array(16);crypto.getRandomValues(a);return [...a].map(b=>b.toString(16).padStart(2,"0")).join("")}catch(e){return "t"+Date.now()+Math.random().toString(36).slice(2)}}
const roleById=id=>ROLES.find(r=>r.id===id);
function currentMember(){const id=session&&typeof session==="object"?session.id:session;const m=members.find(x=>x.memberId===id)||null;
 if(m&&m.sessionToken&&(!session||typeof session!=="object"||session.token!==m.sessionToken))return null;return m}
function bindSessionToken(member,token){member.sessionToken=token;LS.set("members",members)}
function memberCountsText(){const parts=ROLES.map(r=>`${r.name}: ${members.filter(m=>m.role===r.id).length}`).join(" · ");return `Registered members: ${members.length} — ${parts}`}
function renderMemberCounts(){const f=$("#memberCounts");if(f)f.textContent=memberCountsText();const a=$("#accountCounts");if(a)a.textContent=memberCountsText()}
function updateAuthUI(){const m=currentMember();const nav=$("#navAccount");if(nav)nav.hidden=!m;const hero=$("#heroRegister");if(hero){hero.dataset.nav=m?"account":"register";hero.textContent=m?`My Account — ${m.name}`:"Register free — join Propertiesindi"}}
function fieldErr(id,msg){const e=document.getElementById("err_"+id);if(e){e.textContent=msg||"";e.hidden=!msg}}
function pwStrength(pw){let s=0;if(pw.length>=6)s++;if(pw.length>=10)s++;if(/[a-z]/.test(pw)&&/[A-Z]/.test(pw))s++;if(/\d/.test(pw))s++;if(/[^A-Za-z0-9]/.test(pw))s++;return ["Weak","Weak","Fair","Good","Strong","Strong"][s]}
function buildRegister(){
 $("#roleGrid").innerHTML=ROLES.map(r=>`<button type="button" class="role-card ${r.id===regRole?"selected":""}" data-role="${r.id}" aria-pressed="${r.id===regRole}"><strong>${esc(r.name)}</strong><span>${esc(r.desc)}</span></button>`).join("");
 $$("#roleGrid [data-role]").forEach(b=>b.onclick=()=>{regRole=b.dataset.role;buildRegister()});
 renderRegForm();
}
function renderRegForm(){
 const role=roleById(regRole);const form=$("#regForm");form.hidden=false;$("#regWelcome").hidden=true;
 const roleFields=role.fields.map(f=>`<label>${esc(f.label)}${f.kind==="select"
  ?`<select id="rf_${f.k}">${f.opts.map(o=>`<option>${esc(o)}</option>`).join("")}</select>`
  :`<input id="rf_${f.k}" type="${f.kind}" ${f.ph?`placeholder="${esc(f.ph)}"`:""}>`}<span class="field-err" id="err_rf_${f.k}" hidden></span></label>`).join("");
 form.innerHTML=`
 <label>Full name<input id="reg_name" autocomplete="name" placeholder="Your full name"><span class="field-err" id="err_reg_name" hidden></span></label>
 <label>Mobile number<input id="reg_mobile" inputmode="tel" autocomplete="tel" placeholder="10-digit mobile number"><span class="field-err" id="err_reg_mobile" hidden></span></label>
 <label>Email<input id="reg_email" type="email" autocomplete="email" placeholder="you@example.com"><span class="field-err" id="err_reg_email" hidden></span></label>
 <label>City<select id="reg_city">${CITIES.map(c=>`<option>${c}</option>`).join("")}<option>Outside Karnataka</option></select><span class="field-err" id="err_reg_city" hidden></span></label>
 <label>Password<div class="pw-wrap"><input id="reg_pw" type="password" autocomplete="new-password" placeholder="At least 6 characters"><button type="button" class="btn secondary sm pw-toggle" data-pw="reg_pw">Show</button></div><span class="field-err" id="err_reg_pw" hidden></span><span class="pw-hint" id="pwHint">Strength: —</span></label>
 <label>Confirm password<div class="pw-wrap"><input id="reg_pw2" type="password" autocomplete="new-password" placeholder="Repeat the password"><button type="button" class="btn secondary sm pw-toggle" data-pw="reg_pw2">Show</button></div><span class="field-err" id="err_reg_pw2" hidden></span></label>
 <fieldset><legend>${esc(role.name)} details</legend>${roleFields}</fieldset>
 <label class="check"><input type="checkbox" id="reg_terms"> I agree to the Propertiesindi terms and confirm these details are mine.</label>
 <span class="field-err" id="err_reg_terms" hidden></span>
 <button class="btn primary wide" type="submit">Register as ${esc(role.name)}</button>`;
 $$("#regForm .pw-toggle").forEach(b=>b.onclick=()=>{const inp=document.getElementById(b.dataset.pw);const show=inp.type==="password";inp.type=show?"text":"password";b.textContent=show?"Hide":"Show"});
 $("#reg_pw").addEventListener("input",e=>{$("#pwHint").textContent="Strength: "+(e.target.value?pwStrength(e.target.value):"—")});
 form.onsubmit=submitRegistration;
}
function submitRegistration(e){
 e.preventDefault();const role=roleById(regRole);const msg=$("#regMsg");msg.textContent="";msg.className="form-msg";
 const name=$("#reg_name").value.trim(),mobile=$("#reg_mobile").value.trim(),email=$("#reg_email").value.trim(),city=$("#reg_city").value,pw=$("#reg_pw").value,pw2=$("#reg_pw2").value,terms=$("#reg_terms").checked;
 let ok=true;const chk=(id,cond,text)=>{fieldErr(id,cond?"":text);if(!cond)ok=false};
 chk("reg_name",name.length>=3,"Enter your full name (at least 3 characters).");
 chk("reg_mobile",/^\d{10}$/.test(mobile),"Enter a valid 10-digit mobile number.");
 chk("reg_email",/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),"Enter a valid email address.");
 chk("reg_city",!!city,"Select your city.");
 chk("reg_pw",pw.length>=6,"Password must be at least 6 characters.");
 chk("reg_pw2",pw2===pw&&pw2.length>0,"Passwords do not match. Re-enter the same password.");
 chk("reg_terms",terms,"Please accept the terms to register.");
 if(!ok){msg.textContent="Please fix the highlighted fields and try again.";msg.className="form-msg err";return}
 const dupMobile=members.find(m=>m.mobile===mobile);
 if(dupMobile){fieldErr("reg_mobile",`This mobile is already registered as ${dupMobile.roleName} (${dupMobile.memberId}). Sign in or use another number.`);msg.textContent="Duplicate registration blocked — mobile number already registered.";msg.className="form-msg err";return}
 const dupEmail=members.find(m=>m.email.toLowerCase()===email.toLowerCase());
 if(dupEmail){fieldErr("reg_email",`This email is already registered as ${dupEmail.roleName} (${dupEmail.memberId}). Sign in or use another email.`);msg.textContent="Duplicate registration blocked — email already registered.";msg.className="form-msg err";return}
 const details={};role.fields.forEach(f=>{const el=document.getElementById("rf_"+f.k);details[f.label]=el?el.value.trim():""});
 const _mid="PI-2026-"+String(members.length+1).padStart(4,"0");const member={memberId:_mid,role:role.id,roleName:role.name,name,mobile,email,city,password:hashPw(pw,_mid),details,at:Date.now()};
 members.push(member);LS.set("members",members);const _tok=newToken();session={id:member.memberId,token:_tok};LS.set("session",session);bindSessionToken(member,_tok);LS.set("actingRole",member.role);applyAuthScope();
 updateAuthUI();renderMemberCounts();
 const w=$("#regWelcome");$("#regForm").hidden=true;w.hidden=false;
 w.innerHTML=`<div class="welcome-card"><h2>Welcome, ${esc(member.name)}</h2><p>You are registered as <strong>${esc(member.roleName)}</strong>.</p><p>Your Member ID is <strong class="member-id">${esc(member.memberId)}</strong> — keep it for enquiries and support.</p><div class="actions"><button class="btn primary" data-nav="account">Go to My Account</button><button class="btn secondary" id="regAnother">Register another account</button></div></div>`;
 bindNav(w);$("#regAnother").onclick=()=>{w.hidden=true;renderRegForm();window.scrollTo({top:0})};
 msg.textContent="Registration complete. You are signed in.";msg.className="form-msg ok";toast("Welcome to Propertiesindi, "+member.name);
}
function renderAccount(){
 const body=$("#accountBody");if(!body)return;const m=currentMember();
 if(!m){body.innerHTML=`<p class="muted">Sign in with the mobile number and password you registered with.</p>
 <form id="signForm" novalidate><label>Mobile number<input id="sign_mobile" inputmode="tel" placeholder="10-digit mobile number"></label>
 <label>Password<div class="pw-wrap"><input id="sign_pw" type="password" placeholder="Your password"><button type="button" class="btn secondary sm pw-toggle" data-pw="sign_pw">Show</button></div></label>
 <button class="btn primary wide" type="submit">Sign in</button><p id="signMsg" class="form-msg" role="status"></p></form>
 <p class="muted sm-note">New to Propertiesindi? <button class="linkbtn" data-nav="register">Register first</button></p>
 <div class="counts-box" id="accountCounts">${esc(memberCountsText())}</div>
`;
  bindNav(body);
  body.querySelector(".pw-toggle").onclick=function(){const inp=document.getElementById(this.dataset.pw);const show=inp.type==="password";inp.type=show?"text":"password";this.textContent=show?"Hide":"Show"};
  $("#signForm").onsubmit=e=>{e.preventDefault();const out=$("#signMsg");const mob=$("#sign_mobile").value.trim(),pw=$("#sign_pw").value;
   const found=members.find(x=>x.mobile===mob);
   if(!/^\d{10}$/.test(mob)){out.textContent="Enter a valid 10-digit mobile number.";out.className="form-msg err";return}
   if(!found){out.textContent="No account found for this mobile number. Register first.";out.className="form-msg err";return}
   const storedPw=found.password||"";const pwOk=storedPw.startsWith("h:")?hashPw(pw,found.memberId)===storedPw:storedPw===pw;
   if(!pwOk){out.textContent="Incorrect password for this account. Try again.";out.className="form-msg err";return}
   if(!storedPw.startsWith("h:")){found.password=hashPw(pw,found.memberId);LS.set("members",members)}
   const _tok2=newToken();session={id:found.memberId,token:_tok2};LS.set("session",session);bindSessionToken(found,_tok2);applyAuthScope();updateAuthUI();renderAccount();toast("Signed in as "+found.name)};return}
 const acting=LS.get("actingRole",m.role);
 const rows=[["Member ID",m.memberId],["Role",m.roleName],["Full name",m.name],["Mobile",m.mobile],["Email",m.email],["City",m.city],...Object.entries(m.details||{}).filter(([,v])=>v!=="")];
 body.innerHTML=`<div class="welcome-card"><h2>${esc(m.name)}</h2><p class="muted">${esc(m.roleName)} · Member since ${new Date(m.at).toLocaleDateString("en-IN")}</p>
 <table class="cmp profile">${rows.map(([k,v])=>`<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>
 <label>Acting role for Post Property &amp; Advertise<select id="actingRoleSel">${ROLES.map(r=>`<option value="${r.id}" ${r.id===acting?"selected":""}>${esc(r.name)}</option>`).join("")}</select></label>
 <p class="muted sm-note">Post Property and Advertise forms are prefilled with your name and mobile, and the seller type follows your acting role.</p>
 <div class="actions"><button class="btn primary" data-nav="post">Post Property</button><button class="btn secondary" data-nav="advertise">Advertise</button><button class="btn secondary" data-nav="register">Register another account</button><button class="btn ghost" id="signOut">Sign out</button></div></div>
 <div class="counts-box" id="accountCounts">${esc(memberCountsText())}</div>
 ${(()=>{const myAds=adEnq.filter(a=>a.phone===m.mobile);const myCamp=LS.get("campaigns",[]).filter(c=>c.phone===m.mobile||c.owner===m.memberId);if(!myAds.length&&!myCamp.length)return "";
  return `<div class="counts-box"><strong>My advertising</strong><br>${myCamp.map(c=>`Campaign ${esc(c.id)} (${new Date(c.at).toLocaleDateString("en-IN")}): ${esc(c.slotName)} · ${esc(c.locality)} · ${c.months} month(s) · ${inr(c.total)} — ${esc(c.status)}`).join("<br>")}${myCamp.length&&myAds.length?"<br>":""}${myAds.map(a=>`Enquiry: ${esc(a.product)} — sent ${new Date(a.at).toLocaleDateString("en-IN")}`).join("<br>")}</div>`})()}
 ${(()=>{const myEnq=enquiries.filter(e=>e.phone===m.mobile);const myVis=LS.get("visits",[]).filter(v=>v.phone===m.mobile);if(!myEnq.length&&!myVis.length)return "";
  return `<div class="counts-box"><strong>My enquiries &amp; visits</strong><br>${myEnq.map(e=>{const l=all().find(x=>x.id===e.listingId);return `Enquiry: ${l?esc(l.title):e.listingId} — status ${esc(e.status||"New")}`}).join("<br>")}${myEnq.length&&myVis.length?"<br>":""}${myVis.map(v=>{const l=all().find(x=>x.id===v.listingId);return `Visit: ${l?esc(l.title):v.listingId} — ${esc(v.date)} ${esc(v.time)}`}).join("<br>")}</div>`})()}
 ${(()=>{const mm=LS.get("searchMatches",[]).filter(x=>(x.owner||"guest")===m.memberId);return mm.length?`<div class="counts-box"><strong>Saved-search &amp; alert matches: ${mm.length} new</strong><br>${mm.map(mt=>{const l=all().find(x=>x.id===mt.listingId);return l?`<button class="linkbtn" data-open="${l.id}">${esc(l.title)}</button>`:""}).join("<br>")}</div>`:""})()}`;
 bindNav(body);body.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>openDetail(b.dataset.open));
 $("#actingRoleSel").onchange=e=>{LS.set("actingRole",e.target.value);toast("Acting role: "+roleById(e.target.value).name)};
 $("#signOut").onclick=()=>{session=null;LS.set("session",null);applyAuthScope();updateAuthUI();renderAccount();toast("Signed out")};
}
function prefillFromProfile(v){const m=currentMember();if(!m)return;
 if(v==="post"){const n=$("#pSeller"),p=$("#pPhone");if(n)n.value=m.name;if(p)p.value=m.mobile;
  const map={landowner:"Owner",buildingowner:"Owner",broker:"Agent",developer:"Developer"};const ar=LS.get("actingRole",m.role);const st=$("#pSellerType");if(st&&map[ar])st.value=map[ar]}
 if(v==="advertise"){const n=$("#adName"),p=$("#adPhone");if(n)n.value=m.name;if(p)p.value=m.mobile}}
/* ---------- Saved / Advertise / Nav ---------- */
function renderSaved(){const items=saved.map(id=>all().find(l=>l.id===id)).filter(Boolean);const box=$("#savedList");box.innerHTML=items.map((l,i)=>card(l,i)).join("");$("#savedEmpty").hidden=items.length>0;bindCards(box)}
const CAMPAIGN_SLOTS=["hero-banner","category-banner","locality-banner","launch","featured","prime","spotlight"];
function planById(id){return PLANS.find(p=>p.id===id)}
function campaignTotal(){const p=planById($("#cSlot").value);const m=p.id==="launch"?1:+$("#cMonths").value;return p.price*m}
function renderCampaigns(){const box=$("#campaignList");if(!box)return;const mine=LS.get("campaigns",[]).filter(c=>(c.owner||"guest")===ownerKey());
 box.innerHTML=mine.length?`<h3>Your campaign requests</h3>`+mine.map(c=>`<div class="dash-card"><strong>${esc(c.slotName)}</strong><p class="meta">Ref ${esc(c.id)} · ${new Date(c.at).toLocaleDateString("en-IN")} · ${esc(c.locality)} · ${c.months} month(s) · Total ${inr(c.total)} · Status: ${esc(c.status)} · ${esc(c.name)} (+91 ${esc(c.phone)})</p></div>`).join(""):""}
function buildCampaign(){const slotSel=$("#cSlot");if(!slotSel)return;
 const _m=currentMember();if(_m){if(!$("#cName").value)$("#cName").value=_m.name;if(!$("#cPhone").value)$("#cPhone").value=_m.mobile}
 slotSel.innerHTML=CAMPAIGN_SLOTS.map(id=>{const p=planById(id);return `<option value="${p.id}">${p.name} — ${inr(p.price)} / ${p.dur}</option>`}).join("");
 const locSel=$("#cLocality");locSel.innerHTML=["All Karnataka",...new Set(all().map(l=>l.locality))].map(x=>`<option>${esc(x)}</option>`).join("");
 const upd=()=>{const p=planById(slotSel.value);$("#cMonths").disabled=p.id==="launch";$("#cTotal").textContent=`Total: ${inr(campaignTotal())} for ${p.id==="launch"?1:+$("#cMonths").value} month(s) — ${p.name}, ${$("#cLocality").value}`};
 slotSel.onchange=upd;$("#cMonths").onchange=upd;locSel.onchange=upd;upd();
 $("#campaignForm").onsubmit=e=>{e.preventDefault();const out=$("#campaignMsg");const nm=$("#cName").value.trim(),ph=$("#cPhone").value.trim();
  if(nm.length<2){out.textContent="Enter your name.";out.className="form-msg err";return}
  if(!/^[6-9]\d{9}$/.test(ph)){out.textContent="Enter a valid 10-digit Indian mobile number.";out.className="form-msg err";return}
  const p=planById(slotSel.value);const months=p.id==="launch"?1:+$("#cMonths").value;
  if(p.id==="locality-banner"&&locSel.value==="All Karnataka"){out.textContent="Locality Banner needs one specific locality — pick a locality, not All Karnataka.";out.className="form-msg err";return}
  const cs=LS.get("campaigns",[]);const c={id:"c"+Date.now(),slot:p.id,slotName:p.name,months,locality:locSel.value,total:p.price*months,name:nm,phone:ph,owner:ownerKey(),status:"Requested",at:Date.now()};
  cs.push(c);if(!LS.set("campaigns",cs)){out.textContent="Could not save the campaign — browser storage is full.";out.className="form-msg err";return}
  out.textContent=`Campaign requested: ${p.name} in ${c.locality} for ${months} month(s), total ${inr(c.total)}. Status: Requested — our ads team confirms payment and dates before anything goes live.`;out.className="form-msg ok";renderCampaigns()};
 renderCampaigns()}
function buildAdvertise(){buildCampaign();$("#rateCards").innerHTML=PLANS.map(p=>`<div class="rate ${["featured","prime","spotlight"].includes(p.id)?"gold":""}"><h3>${p.name}</h3><p class="amt">${inr(p.price)}<span class="meta"> / ${p.dur}</span></p><p class="muted">${p.desc}</p><span class="badge">Labelled Advertisement / Sponsored</span></div>`).join("");
 $("#adProduct").innerHTML=PLANS.map(p=>`<option value="${p.name}">${p.name} — ${inr(p.price)}</option>`).join("")}
function showView(v){["home","post","dashboard","saved","advertise","register","account"].forEach(x=>$("#view-"+x).hidden=x!==v);window.scrollTo({top:0});if(v==="saved")renderSaved();if(v==="account")renderAccount();if(v==="post"||v==="advertise")prefillFromProfile(v);
 if(v==="dashboard"){const m=currentMember();const dp=$("#dashPhone");if(dp)dp.value=m?m.mobile:"";if(m)renderDashboard(m.mobile)}}
function bindNav(scope){(scope||document).querySelectorAll("[data-nav]").forEach(b=>b.onclick=e=>{e.preventDefault();showView(b.dataset.nav)})}
function syncTxnTabs(){$$("#txnTabs button").forEach(b=>{const on=b.dataset.txn===state.txn;b.classList.toggle("active",on);b.setAttribute("aria-pressed",on)});$$(".vbtn").forEach(b=>b.setAttribute("aria-pressed",b.classList.contains("active")))}
/* ---------- Init ---------- */
function init(){
 document.documentElement.dataset.theme=LS.get("theme","light");
 $("#themeToggle").onclick=e=>{const t=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=t;LS.set("theme",t);e.currentTarget.setAttribute("aria-pressed",t==="dark")};
 $("#txnTabs").innerHTML=TXNS.map(t=>`<button data-txn="${t}" aria-pressed="false">${t==="Sell"?"Buy / Sell":t}</button>`).join("");
 $$("#txnTabs button").forEach(b=>b.onclick=()=>{state.txn=b.dataset.txn;syncTxnTabs();syncFilterVisibility();render()});syncTxnTabs();
 $("#qType").innerHTML=`<option value="">All types</option>`+TYPES.map(t=>`<option>${t}</option>`).join("");
 $("#qCity").innerHTML=`<option value="">All Karnataka</option>`+CITIES.map(c=>`<option>${c}</option>`).join("");
 $("#qType").onchange=e=>{state.filters.type=e.target.value;const el=$(`[data-f="type"]`);if(el)el.value=e.target.value;render()};
 $("#qCity").onchange=e=>{state.filters.city=e.target.value;const el=$(`[data-f="city"]`);if(el)el.value=e.target.value;render()};
 const locs=["Devanahalli","Whitefield","Sarjapur","Peenya","Nelamangala","Indiranagar","Koramangala"];
 $("#localityChips").innerHTML=locs.map(l=>`<button class="chip" data-loc="${l}">${l}</button>`).join("");
 $$("#localityChips [data-loc]").forEach(c=>c.onclick=()=>{$("#q").value=c.dataset.loc;render();document.querySelector("#results").scrollIntoView()});
 $("#heroSearch").onsubmit=e=>{e.preventDefault();render();document.querySelector("#results").scrollIntoView()};
 let _qT=null;$("#q").addEventListener("input",()=>{clearTimeout(_qT);_qT=setTimeout(render,150)});
 buildFilters();
 $("#sortSel").onchange=render;$("#unitSel").onchange=e=>{state.unit=e.target.value;render()};
 const mb=$("#moreBtn");if(mb)mb.onclick=()=>{state.limit+=12;render()};
 $$(".vbtn").forEach(b=>b.onclick=()=>{state.view=b.dataset.view;$$(".vbtn").forEach(x=>x.classList.toggle("active",x===b));syncTxnTabs();render()});
 const clear=()=>{state.filters={};$$("#filterForm [data-f]").forEach(el=>el.value="");$$("#filterForm [data-fc]").forEach(el=>el.checked=false);$("#q").value="";render();toast("Filters cleared")};
 $("#clearFilters").onclick=clear;$("#clearFilters2").onclick=clear;
 $("#saveSearchBtn").onclick=()=>{const ss=LS.get("savedSearches",[]);ss.push({txn:state.txn,filters:{...state.filters},q:$("#q").value,owner:ownerKey(),at:Date.now()});LS.set("savedSearches",ss);renderSavedSearches();toast("Search saved")};
 $("#alertForm").onsubmit=e=>{e.preventDefault();const ph=$("#alertContact").value.trim();const m=$("#alertMsg");
  if(!/^[6-9]\d{9}$/.test(ph)){m.textContent="Enter a valid 10-digit mobile to create the alert.";m.className="form-msg err";return}
  alerts.push({phone:ph,txn:state.txn,filters:{...state.filters},owner:ownerKey(),at:Date.now()});LS.set("alerts",alerts);m.textContent="Alert created. New matching properties will be flagged for +91 "+ph+".";m.className="form-msg ok"};
 $("#compareOpen").onclick=openCompare;$("#compareClear").onclick=()=>{compare=[];LS.set("compare",compare);updateCompareBar()};
 $("#compareClose").onclick=()=>{$("#compareModal").hidden=true;if(_lastFocus)_lastFocus.focus()};$("#detailClose").onclick=()=>{$("#detailModal").hidden=true;if(_lastFocus)_lastFocus.focus()};
 document.addEventListener("keydown",e=>{const dm=$("#detailModal"),cm=$("#compareModal");if(!dm.hidden)trapTab(e,dm);else if(!cm.hidden)trapTab(e,cm)});
 $$(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m){m.hidden=true;if(_lastFocus)_lastFocus.focus()}}));
 buildPost();buildAdvertise();buildRegister();renderMemberCounts();updateAuthUI();bindNav(document);
 $("#dashForm").onsubmit=e=>{e.preventDefault();const ph=$("#dashPhone").value.trim();
  if(!/^[6-9]\d{9}$/.test(ph)){$("#dashMsg").textContent="Enter a valid 10-digit mobile number.";$("#dashMsg").className="form-msg err";return}renderDashboard(ph)};
 $("#adForm").onsubmit=e=>{e.preventDefault();const m=$("#adFormMsg");const ph=$("#adPhone").value.trim();
  if($("#adName").value.trim().length<2){m.textContent="Enter your name.";m.className="form-msg err";return}
  if(!/^[6-9]\d{9}$/.test(ph)){m.textContent="Enter a valid 10-digit mobile number.";m.className="form-msg err";return}
  adEnq.push({name:$("#adName").value.trim(),phone:ph,product:$("#adProduct").value,msg:$("#adMsg").value,at:Date.now()});LS.set("adEnquiries",adEnq);
  m.textContent="Enquiry sent. Our ads team will call you back.";m.className="form-msg ok";e.target.reset()};
 loadSaved();$("#savedCount").textContent=saved.length;updateCompareBar();renderSavedSearches();
 renderPrime();render();
 const hid=(location.hash||"").slice(1);if(hid&&all().some(l=>l.id===hid))openDetail(hid);
}
function renderSavedSearches(){const ss=LS.get("savedSearches",[]);const mine=ss.map((s,i)=>[s,i]).filter(([s])=>(s.owner||"guest")===ownerKey());$("#savedSearches").innerHTML=mine.length?`<h4>Saved searches</h4>`+mine.map(([s,i])=>`<span class="ss-row"><button data-ss="${i}">${esc(s.txn)}${s.q?" · “"+esc(s.q)+"”":""} · ${Object.keys(s.filters).filter(k=>s.filters[k]).length} filters · ${new Date(s.at).toLocaleDateString("en-IN")}</button><button data-ssdel="${i}" class="btn ghost sm" aria-label="Delete saved search ${i+1}">Delete</button></span>`).join(""):"";
 $$("#savedSearches [data-ssdel]").forEach(b=>b.onclick=()=>{const cur=LS.get("savedSearches",[]);cur.splice(+b.dataset.ssdel,1);LS.set("savedSearches",cur);renderSavedSearches()});
 $$("#savedSearches [data-ss]").forEach(b=>b.onclick=()=>{const s=ss[+b.dataset.ss];state.txn=s.txn;state.filters={...s.filters};syncTxnTabs();syncFilterVisibility();
  $("#q").value=s.q||"";$$("#filterForm [data-f]").forEach(el=>el.value=state.filters[el.dataset.f]||"");$$("#filterForm [data-fc]").forEach(el=>el.checked=!!state.filters[el.dataset.fc]);render()})}
function renderInsights(){const box=$("#insightsList");if(!box)return;const by={};all().filter(l=>l.txn==="Sell"&&l.ppsf).forEach(l=>{(by[l.locality]=by[l.locality]||[]).push(l.ppsf)});const rows=Object.entries(by).map(([k,v])=>({k,n:v.length,avg:Math.round(v.reduce((a,b)=>a+b,0)/v.length)})).filter(r=>r.n>=3).sort((a,b)=>b.n-a.n).slice(0,8);box.innerHTML=rows.length?rows.map(r=>`<button class="chip insight" data-loc="${esc(r.k)}"><strong>${esc(r.k)}</strong> avg ${inr(r.avg)}/sq.ft · ${r.n} Sell listings</button>`).join(""):`<span class="muted sm-note">Not enough Sell listings in any locality yet (need 3+) to publish a fair average.</span>`;$$("#insightsList [data-loc]").forEach(b=>b.onclick=()=>{state.filters.locality=b.dataset.loc;const el=$(`[data-f="locality"]`);if(el)el.value=b.dataset.loc;render();document.getElementById("results").scrollIntoView({behavior:"smooth"})})}
function renderDeals(){const sec=$("#dealsSection");if(!sec)return;const deals=all().filter(l=>!l.sold&&(l.badges.includes("Price Drop")||l.badges.includes("Urgent")));
 sec.hidden=!deals.length;const box=$("#dealsList");if(box){box.innerHTML=deals.map((l,i)=>card(l,i)).join("");bindCards(box)}}
function renderPrime(){renderInsights();renderDeals();const primes=all().filter(l=>(l.highlight==="prime"||l.highlight==="spotlight")&&!l.sold);
 $("#primeSection").hidden=!primes.length;const box=$("#primeCarousel");box.innerHTML=primes.map((l,i)=>card(l,i)).join("");bindCards(box)}
document.addEventListener("DOMContentLoaded",init);
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost")){window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})})}
window.addEventListener("offline",()=>toast("You are offline — Propertiesindi keeps working from this device, and everything you save is stored here."));
window.addEventListener("online",()=>toast("Back online."));
