"use strict";(()=>{var Zt=`

CREATE TABLE restaurants (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  city TEXT,
  owner_name TEXT,
  whatsapp_number TEXT NOT NULL,
  owner_pin_hash TEXT NOT NULL,
  wifi_note TEXT,
  upi_id TEXT,
  upi_note TEXT,
  plan_status TEXT NOT NULL DEFAULT 'paid' CHECK (plan_status IN ('paid', 'pending', 'overdue')),
  plan_expiry TEXT,
  razorpay_subscription_id TEXT UNIQUE,
  billing_event_at INTEGER,
  item_limit INTEGER NOT NULL DEFAULT 50,
  scan_count INTEGER NOT NULL DEFAULT 0,
  auto_reset_time TEXT NOT NULL DEFAULT '06:00',
  last_reset_date TEXT,
  enable_dine_in INTEGER NOT NULL DEFAULT 1,
  enable_takeaway INTEGER NOT NULL DEFAULT 1,
  enable_delivery INTEGER NOT NULL DEFAULT 0,
  enable_whatsapp_order INTEGER NOT NULL DEFAULT 1,
  enable_coupons_upi INTEGER NOT NULL DEFAULT 1,
  enable_allergen_filter INTEGER NOT NULL DEFAULT 1,
  enable_auto_reset INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE dishes (
  id TEXT PRIMARY KEY,
  restaurant_id TEXT NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  price INTEGER NOT NULL CHECK (price >= 0),
  calories INTEGER NOT NULL DEFAULT 0,
  is_veg INTEGER NOT NULL DEFAULT 1,
  allergens TEXT NOT NULL DEFAULT '',
  promo_tag TEXT,
  is_sold_out INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX dishes_by_restaurant ON dishes (restaurant_id, sort_order);

CREATE TABLE coupons (
  id TEXT PRIMARY KEY,
  restaurant_id TEXT NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  discount_type TEXT NOT NULL CHECK (discount_type IN ('percent', 'flat')),
  discount_value INTEGER NOT NULL CHECK (discount_value > 0),
  min_order INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1,
  UNIQUE (restaurant_id, code)
);
CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  restaurant_id TEXT NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
  ref TEXT NOT NULL,
  order_type TEXT NOT NULL CHECK (order_type IN ('dine_in', 'takeaway', 'delivery')),
  table_no TEXT,
  customer_name TEXT,
  customer_phone TEXT,
  customer_address TEXT,
  note TEXT,
  items_json TEXT NOT NULL,
  subtotal INTEGER NOT NULL,
  discount INTEGER NOT NULL DEFAULT 0,
  coupon_code TEXT,
  total INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'done')),
  created_at INTEGER NOT NULL
);
CREATE INDEX orders_by_restaurant ON orders (restaurant_id, created_at);
CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,
  role TEXT NOT NULL CHECK (role IN ('owner', 'hq')),
  restaurant_id TEXT REFERENCES restaurants(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL
);
CREATE TABLE rate_limits (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  reset_at INTEGER NOT NULL
);
CREATE TABLE webhook_events (
  id TEXT PRIMARY KEY,
  received_at INTEGER NOT NULL
);
`;var Ie=class extends Error{constructor(t,n={}){super(n.message??"Something went wrong. Please try again."),this.status=t,this.code=n.code,this.field=n.field,this.unavailable=n.unavailable}},Qt=(e,t)=>fetch(e,t),Jt=e=>Qt=e;async function B(e,t,n,o={}){let a;try{a=await Qt(t,{method:e,headers:n===void 0?o:{"Content-Type":"application/json",...o},body:n===void 0?void 0:JSON.stringify(n)})}catch{throw new Ie(0,{code:"offline",message:"Can't reach the server. Check your internet connection and try again."})}let s=await a.json().catch(()=>({}));if(!a.ok)throw new Ie(a.status,s.error);return s}var I=e=>"\u20B9"+e.toLocaleString("en-IN"),H=(e,t,n=t+"s")=>`${e} ${e===1?t:n}`;var oe=()=>new Date(Date.now()+198e5).toISOString().slice(0,10),$t=e=>Math.round((Date.parse(e)-Date.parse(oe()))/864e5),en=e=>new Intl.DateTimeFormat("en-IN",e),Q=e=>en({day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(e)),Ee=e=>en({hour:"numeric",minute:"2-digit",hour12:!0,timeZone:"Asia/Kolkata"}).format(new Date(e)).toUpperCase(),bt=e=>new Date(e+198e5).toISOString().slice(0,10),Ue=e=>{let[t,n]=e.split(":").map(Number);return`${t%12||12}:${String(n).padStart(2,"0")} ${t<12?"AM":"PM"}`};function Be(e,t){let[n,o,a]=e.split("-").map(Number),s=new Date(Date.UTC(n,o-1+t+1,0)).getUTCDate();return new Date(Date.UTC(n,o-1+t,Math.min(a,s))).toISOString().slice(0,10)}var ve=e=>e.startsWith("91")&&e.length===12?`+91 ${e.slice(2,7)} ${e.slice(7)}`:"+"+e,He=e=>/^91[0-5]/.test(e);function tn(e){let t=Math.floor((Date.now()-e)/6e4);return t<1?"just now":t<60?`${t} min ago`:`${Math.floor(t/60)} hr ago`}var le=(e=>(e[e.Border=-1]="Border",e[e.Data=0]="Data",e[e.Function=1]="Function",e[e.Position=2]="Position",e[e.Timing=3]="Timing",e[e.Alignment=4]="Alignment",e))(le||{}),is=[0,1],on=[1,0],sn=[2,3],an=[3,2],ls={L:is,M:on,Q:sn,H:an},cs=/^\d*$/,us=/^[A-Z0-9 $%*+./:-]*$/,wt="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",Tt=1,kt=40,nn=3,ps=3,Fe=40,ds=10,rn=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],ln=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],yt=class{constructor(t,n,o,a){if(this.version=t,this.ecc=n,t<Tt||t>kt)throw new RangeError("Version value out of range");if(a<-1||a>7)throw new RangeError("Mask value out of range");this.size=t*4+17;let s=Array.from({length:this.size}).fill(!1);for(let i=0;i<this.size;i++)this.modules.push(s.slice()),this.types.push(s.map(()=>0));this.drawFunctionPatterns();let r=this.addEccAndInterleave(o);if(this.drawCodewords(r),a===-1){let i=1e9;for(let u=0;u<8;u++){this.applyMask(u),this.drawFormatBits(u);let d=this.getPenaltyScore();d<i&&(a=u,i=d),this.applyMask(u)}}this.mask=a,this.applyMask(a),this.drawFormatBits(a)}size;mask;modules=[];types=[];getModule(t,n){return t>=0&&t<this.size&&n>=0&&n<this.size&&this.modules[n][t]}drawFunctionPatterns(){for(let o=0;o<this.size;o++)this.setFunctionModule(6,o,o%2===0,le.Timing),this.setFunctionModule(o,6,o%2===0,le.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let t=this.getAlignmentPatternPositions(),n=t.length;for(let o=0;o<n;o++)for(let a=0;a<n;a++)o===0&&a===0||o===0&&a===n-1||o===n-1&&a===0||this.drawAlignmentPattern(t[o],t[a]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(t){let n=this.ecc[1]<<3|t,o=n;for(let s=0;s<10;s++)o=o<<1^(o>>>9)*1335;let a=(n<<10|o)^21522;for(let s=0;s<=5;s++)this.setFunctionModule(8,s,J(a,s));this.setFunctionModule(8,7,J(a,6)),this.setFunctionModule(8,8,J(a,7)),this.setFunctionModule(7,8,J(a,8));for(let s=9;s<15;s++)this.setFunctionModule(14-s,8,J(a,s));for(let s=0;s<8;s++)this.setFunctionModule(this.size-1-s,8,J(a,s));for(let s=8;s<15;s++)this.setFunctionModule(8,this.size-15+s,J(a,s));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let t=this.version;for(let o=0;o<12;o++)t=t<<1^(t>>>11)*7973;let n=this.version<<12|t;for(let o=0;o<18;o++){let a=J(n,o),s=this.size-11+o%3,r=Math.floor(o/3);this.setFunctionModule(s,r,a),this.setFunctionModule(r,s,a)}}drawFinderPattern(t,n){for(let o=-4;o<=4;o++)for(let a=-4;a<=4;a++){let s=Math.max(Math.abs(a),Math.abs(o)),r=t+a,i=n+o;r>=0&&r<this.size&&i>=0&&i<this.size&&this.setFunctionModule(r,i,s!==2&&s!==4,le.Position)}}drawAlignmentPattern(t,n){for(let o=-2;o<=2;o++)for(let a=-2;a<=2;a++)this.setFunctionModule(t+a,n+o,Math.max(Math.abs(a),Math.abs(o))!==1,le.Alignment)}setFunctionModule(t,n,o,a=le.Function){this.modules[n][t]=o,this.types[n][t]=a}addEccAndInterleave(t){let n=this.version,o=this.ecc;if(t.length!==We(n,o))throw new RangeError("Invalid argument");let a=ln[o[0]][n],s=rn[o[0]][n],r=Math.floor(Et(n)/8),i=a-r%a,u=Math.floor(r/a),d=[],l=ys(s);for(let p=0,h=0;p<a;p++){let f=t.slice(h,h+u-s+(p<i?0:1));h+=f.length;let g=Es(f,l);p<i&&f.push(0),d.push(f.concat(g))}let m=[];for(let p=0;p<d[0].length;p++)d.forEach((h,f)=>{(p!==u-s||f>=i)&&m.push(h[p])});return m}drawCodewords(t){if(t.length!==Math.floor(Et(this.version)/8))throw new RangeError("Invalid argument");let n=0;for(let o=this.size-1;o>=1;o-=2){o===6&&(o=5);for(let a=0;a<this.size;a++)for(let s=0;s<2;s++){let r=o-s,u=(o+1&2)===0?this.size-1-a:a;!this.types[u][r]&&n<t.length*8&&(this.modules[u][r]=J(t[n>>>3],7-(n&7)),n++)}}}applyMask(t){if(t<0||t>7)throw new RangeError("Mask value out of range");for(let n=0;n<this.size;n++)for(let o=0;o<this.size;o++){let a;switch(t){case 0:a=(o+n)%2===0;break;case 1:a=n%2===0;break;case 2:a=o%3===0;break;case 3:a=(o+n)%3===0;break;case 4:a=(Math.floor(o/3)+Math.floor(n/2))%2===0;break;case 5:a=o*n%2+o*n%3===0;break;case 6:a=(o*n%2+o*n%3)%2===0;break;case 7:a=((o+n)%2+o*n%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[n][o]&&a&&(this.modules[n][o]=!this.modules[n][o])}}getPenaltyScore(){let t=0;for(let s=0;s<this.size;s++){let r=!1,i=0,u=[0,0,0,0,0,0,0];for(let d=0;d<this.size;d++)this.modules[s][d]===r?(i++,i===5?t+=nn:i>5&&t++):(this.finderPenaltyAddHistory(i,u),r||(t+=this.finderPenaltyCountPatterns(u)*Fe),r=this.modules[s][d],i=1);t+=this.finderPenaltyTerminateAndCount(r,i,u)*Fe}for(let s=0;s<this.size;s++){let r=!1,i=0,u=[0,0,0,0,0,0,0];for(let d=0;d<this.size;d++)this.modules[d][s]===r?(i++,i===5?t+=nn:i>5&&t++):(this.finderPenaltyAddHistory(i,u),r||(t+=this.finderPenaltyCountPatterns(u)*Fe),r=this.modules[d][s],i=1);t+=this.finderPenaltyTerminateAndCount(r,i,u)*Fe}for(let s=0;s<this.size-1;s++)for(let r=0;r<this.size-1;r++){let i=this.modules[s][r];i===this.modules[s][r+1]&&i===this.modules[s+1][r]&&i===this.modules[s+1][r+1]&&(t+=ps)}let n=0;for(let s of this.modules)n=s.reduce((r,i)=>r+(i?1:0),n);let o=this.size*this.size,a=Math.ceil(Math.abs(n*20-o*10)/o)-1;return t+=a*ds,t}getAlignmentPatternPositions(){if(this.version===1)return[];{let t=Math.floor(this.version/7)+2,n=this.version===32?26:Math.ceil((this.version*4+4)/(t*2-2))*2,o=[6];for(let a=this.size-7;o.length<t;a-=n)o.splice(1,0,a);return o}}finderPenaltyCountPatterns(t){let n=t[1],o=n>0&&t[2]===n&&t[3]===n*3&&t[4]===n&&t[5]===n;return(o&&t[0]>=n*4&&t[6]>=n?1:0)+(o&&t[6]>=n*4&&t[0]>=n?1:0)}finderPenaltyTerminateAndCount(t,n,o){return t&&(this.finderPenaltyAddHistory(n,o),n=0),n+=this.size,this.finderPenaltyAddHistory(n,o),this.finderPenaltyCountPatterns(o)}finderPenaltyAddHistory(t,n){n[0]===0&&(t+=this.size),n.pop(),n.unshift(t)}};function ee(e,t,n){if(t<0||t>31||e>>>t)throw new RangeError("Value out of range");for(let o=t-1;o>=0;o--)n.push(e>>>o&1)}function J(e,t){return(e>>>t&1)!==0}var Te=class{constructor(t,n,o){if(this.mode=t,this.numChars=n,this.bitData=o,n<0)throw new RangeError("Invalid argument");this.bitData=o.slice()}getData(){return this.bitData.slice()}},hs=[1,10,12,14],ms=[2,9,11,13],fs=[4,8,16,16];function cn(e,t){return e[Math.floor((t+7)/17)+1]}function un(e){let t=[];for(let n of e)ee(n,8,t);return new Te(fs,e.length,t)}function _s(e){if(!pn(e))throw new RangeError("String contains non-numeric characters");let t=[];for(let n=0;n<e.length;){let o=Math.min(e.length-n,3);ee(Number.parseInt(e.substring(n,n+o),10),o*3+1,t),n+=o}return new Te(hs,e.length,t)}function gs(e){if(!dn(e))throw new RangeError("String contains unencodable characters in alphanumeric mode");let t=[],n;for(n=0;n+2<=e.length;n+=2){let o=wt.indexOf(e.charAt(n))*45;o+=wt.indexOf(e.charAt(n+1)),ee(o,11,t)}return n<e.length&&ee(wt.indexOf(e.charAt(n)),6,t),new Te(ms,e.length,t)}function $s(e){return e===""?[]:pn(e)?[_s(e)]:dn(e)?[gs(e)]:[un(ws(e))]}function pn(e){return cs.test(e)}function dn(e){return us.test(e)}function bs(e,t){let n=0;for(let o of e){let a=cn(o.mode,t);if(o.numChars>=1<<a)return Number.POSITIVE_INFINITY;n+=4+a+o.bitData.length}return n}function ws(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)!=="%"?t.push(e.charCodeAt(n)):(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2);return t}function Et(e){if(e<Tt||e>kt)throw new RangeError("Version number out of range");let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function We(e,t){return Math.floor(Et(e)/8)-rn[t[0]][e]*ln[t[0]][e]}function ys(e){if(e<1||e>255)throw new RangeError("Degree out of range");let t=[];for(let o=0;o<e-1;o++)t.push(0);t.push(1);let n=1;for(let o=0;o<e;o++){for(let a=0;a<t.length;a++)t[a]=vt(t[a],n),a+1<t.length&&(t[a]^=t[a+1]);n=vt(n,2)}return t}function Es(e,t){let n=t.map(o=>0);for(let o of e){let a=o^n.shift();n.push(0),t.forEach((s,r)=>n[r]^=vt(s,a))}return n}function vt(e,t){if(e>>>8||t>>>8)throw new RangeError("Byte out of range");let n=0;for(let o=7;o>=0;o--)n=n<<1^(n>>>7)*285,n^=(t>>>o&1)*e;return n}function vs(e,t,n=1,o=40,a=-1,s=!0){if(!(Tt<=n&&n<=o&&o<=kt)||a<-1||a>7)throw new RangeError("Invalid value");let r,i;for(r=n;;r++){let m=We(r,t)*8,p=bs(e,r);if(p<=m){i=p;break}if(r>=o)throw new RangeError("Data too long")}for(let m of[on,sn,an])s&&i<=We(r,m)*8&&(t=m);let u=[];for(let m of e){ee(m.mode[0],4,u),ee(m.numChars,cn(m.mode,r),u);for(let p of m.getData())u.push(p)}let d=We(r,t)*8;ee(0,Math.min(4,d-u.length),u),ee(0,(8-u.length%8)%8,u);for(let m=236;u.length<d;m^=253)ee(m,8,u);let l=Array.from({length:Math.ceil(u.length/8)},()=>0);return u.forEach((m,p)=>l[p>>>3]|=m<<7-(p&7)),new yt(r,t,l,a)}function hn(e,t){let{ecc:n="L",boostEcc:o=!1,minVersion:a=1,maxVersion:s=40,maskPattern:r=-1,border:i=1}=t||{},u=typeof e=="string"?$s(e):Array.isArray(e)?[un(e)]:void 0;if(!u)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let d=vs(u,ls[n],a,s,r,o),l=Ts({version:d.version,maskPattern:d.mask,size:d.size,data:d.modules,types:d.types},i);return t?.invert&&(l.data=l.data.map(m=>m.map(p=>!p))),t?.onEncoded?.(l),l}function Ts(e,t=1){if(!t)return e;let{size:n}=e,o=n+t*2;e.size=o,e.data.forEach(s=>{for(let r=0;r<t;r++)s.unshift(!1),s.push(!1)});for(let s=0;s<t;s++)e.data.unshift(Array.from({length:o},r=>!1)),e.data.push(Array.from({length:o},r=>!1));let a=le.Border;e.types.forEach(s=>{for(let r=0;r<t;r++)s.unshift(a),s.push(a)});for(let s=0;s<t;s++)e.types.unshift(Array.from({length:o},r=>a)),e.types.push(Array.from({length:o},r=>a));return e}var Ke,k,Sn,ke,Cn,mn,ks,je={},An=[],Rs=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;function se(e,t){for(var n in t)e[n]=t[n];return e}function xn(e){var t=e.parentNode;t&&t.removeChild(e)}function Dn(e,t,n){var o,a,s,r={};for(s in t)s=="key"?o=t[s]:s=="ref"?a=t[s]:r[s]=t[s];if(arguments.length>2&&(r.children=arguments.length>3?Ke.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(s in e.defaultProps)r[s]===void 0&&(r[s]=e.defaultProps[s]);return ze(e,r,o,a,null)}function ze(e,t,n,o,a){var s={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__d:void 0,__c:null,__h:null,constructor:void 0,__v:a??++Sn};return k.vnode!=null&&k.vnode(s),s}function Ze(e){return e.children}function Ge(e,t){this.props=e,this.context=t}function he(e,t){if(t==null)return e.__?he(e.__,e.__.__k.indexOf(e)+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?he(e):null}function Nn(e){var t,n;if((e=e.__)!=null&&e.__c!=null){for(e.__e=e.__c.base=null,t=0;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null){e.__e=e.__c.base=n.__e;break}return Nn(e)}}function fn(e){(!e.__d&&(e.__d=!0)&&ke.push(e)&&!Ve.__r++||mn!==k.debounceRendering)&&((mn=k.debounceRendering)||Cn)(Ve)}function Ve(){for(var e;Ve.__r=ke.length;)e=ke.sort(function(t,n){return t.__v.__b-n.__v.__b}),ke=[],e.some(function(t){var n,o,a,s,r,i;t.__d&&(r=(s=(n=t).__v).__e,(i=n.__P)&&(o=[],(a=se({},s)).__v=s.__v+1,Ct(i,s,a,n.__n,i.ownerSVGElement!==void 0,s.__h!=null?[r]:null,o,r??he(s),s.__h),Mn(o,s),s.__e!=r&&Nn(s)))})}function Ln(e,t,n,o,a,s,r,i,u,d){var l,m,p,h,f,g,$,b=o&&o.__k||An,_=b.length;for(n.__k=[],l=0;l<t.length;l++)if((h=n.__k[l]=(h=t[l])==null||typeof h=="boolean"?null:typeof h=="string"||typeof h=="number"||typeof h=="bigint"?ze(null,h,null,null,h):Array.isArray(h)?ze(Ze,{children:h},null,null,null):h.__b>0?ze(h.type,h.props,h.key,null,h.__v):h)!=null){if(h.__=n,h.__b=n.__b+1,(p=b[l])===null||p&&h.key==p.key&&h.type===p.type)b[l]=void 0;else for(m=0;m<_;m++){if((p=b[m])&&h.key==p.key&&h.type===p.type){b[m]=void 0;break}p=null}Ct(e,h,p=p||je,a,s,r,i,u,d),f=h.__e,(m=h.ref)&&p.ref!=m&&($||($=[]),p.ref&&$.push(p.ref,null,h),$.push(m,h.__c||f,h)),f!=null?(g==null&&(g=f),typeof h.type=="function"&&h.__k!=null&&h.__k===p.__k?h.__d=u=On(h,u,e):u=Pn(e,h,p,b,f,u),d||n.type!=="option"?typeof n.type=="function"&&(n.__d=u):e.value=""):u&&p.__e==u&&u.parentNode!=e&&(u=he(p))}for(n.__e=g,l=_;l--;)b[l]!=null&&(typeof n.type=="function"&&b[l].__e!=null&&b[l].__e==n.__d&&(n.__d=he(o,l+1)),Un(b[l],b[l]));if($)for(l=0;l<$.length;l++)In($[l],$[++l],$[++l])}function On(e,t,n){var o,a;for(o=0;o<e.__k.length;o++)(a=e.__k[o])&&(a.__=e,t=typeof a.type=="function"?On(a,t,n):Pn(n,a,a,e.__k,a.__e,t));return t}function Pn(e,t,n,o,a,s){var r,i,u;if(t.__d!==void 0)r=t.__d,t.__d=void 0;else if(n==null||a!=s||a.parentNode==null)e:if(s==null||s.parentNode!==e)e.appendChild(a),r=null;else{for(i=s,u=0;(i=i.nextSibling)&&u<o.length;u+=2)if(i==a)break e;e.insertBefore(a,s),r=s}return r!==void 0?r:a.nextSibling}function _n(e,t,n){t[0]==="-"?e.setProperty(t,n):e[t]=n==null?"":typeof n!="number"||Rs.test(t)?n:n+"px"}function qe(e,t,n,o,a){var s;e:if(t==="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||_n(e.style,t,"");if(n)for(t in n)o&&n[t]===o[t]||_n(e.style,t,n[t])}else if(t[0]==="o"&&t[1]==="n")s=t!==(t=t.replace(/Capture$/,"")),t=t.toLowerCase()in e?t.toLowerCase().slice(2):t.slice(2),e.l||(e.l={}),e.l[t+s]=n,n?o||e.addEventListener(t,s?$n:gn,s):e.removeEventListener(t,s?$n:gn,s);else if(t!=="dangerouslySetInnerHTML"){if(a)t=t.replace(/xlink[H:h]/,"h").replace(/sName$/,"s");else if(t!=="href"&&t!=="list"&&t!=="form"&&t!=="tabIndex"&&t!=="download"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n!=null&&(n!==!1||t[0]==="a"&&t[1]==="r")?e.setAttribute(t,n):e.removeAttribute(t))}}function gn(e){this.l[e.type+!1](k.event?k.event(e):e)}function $n(e){this.l[e.type+!0](k.event?k.event(e):e)}function Ct(e,t,n,o,a,s,r,i,u){var d,l,m,p,h,f,g,$,b,_,y,w=t.type;if(t.constructor!==void 0)return null;n.__h!=null&&(u=n.__h,i=t.__e=n.__e,t.__h=null,s=[i]),(d=k.__b)&&d(t);try{e:if(typeof w=="function"){if($=t.props,b=(d=w.contextType)&&o[d.__c],_=d?b?b.props.value:d.__:o,n.__c?g=(l=t.__c=n.__c).__=l.__E:("prototype"in w&&w.prototype.render?t.__c=l=new w($,_):(t.__c=l=new Ge($,_),l.constructor=w,l.render=Cs),b&&b.sub(l),l.props=$,l.state||(l.state={}),l.context=_,l.__n=o,m=l.__d=!0,l.__h=[]),l.__s==null&&(l.__s=l.state),w.getDerivedStateFromProps!=null&&(l.__s==l.state&&(l.__s=se({},l.__s)),se(l.__s,w.getDerivedStateFromProps($,l.__s))),p=l.props,h=l.state,m)w.getDerivedStateFromProps==null&&l.componentWillMount!=null&&l.componentWillMount(),l.componentDidMount!=null&&l.__h.push(l.componentDidMount);else{if(w.getDerivedStateFromProps==null&&$!==p&&l.componentWillReceiveProps!=null&&l.componentWillReceiveProps($,_),!l.__e&&l.shouldComponentUpdate!=null&&l.shouldComponentUpdate($,l.__s,_)===!1||t.__v===n.__v){l.props=$,l.state=l.__s,t.__v!==n.__v&&(l.__d=!1),l.__v=t,t.__e=n.__e,t.__k=n.__k,t.__k.forEach(function(T){T&&(T.__=t)}),l.__h.length&&r.push(l);break e}l.componentWillUpdate!=null&&l.componentWillUpdate($,l.__s,_),l.componentDidUpdate!=null&&l.__h.push(function(){l.componentDidUpdate(p,h,f)})}l.context=_,l.props=$,l.state=l.__s,(d=k.__r)&&d(t),l.__d=!1,l.__v=t,l.__P=e,d=l.render(l.props,l.state,l.context),l.state=l.__s,l.getChildContext!=null&&(o=se(se({},o),l.getChildContext())),m||l.getSnapshotBeforeUpdate==null||(f=l.getSnapshotBeforeUpdate(p,h)),y=d!=null&&d.type===Ze&&d.key==null?d.props.children:d,Ln(e,Array.isArray(y)?y:[y],t,n,o,a,s,r,i,u),l.base=t.__e,t.__h=null,l.__h.length&&r.push(l),g&&(l.__E=l.__=null),l.__e=!1}else s==null&&t.__v===n.__v?(t.__k=n.__k,t.__e=n.__e):t.__e=Ss(n.__e,t,n,o,a,s,r,u);(d=k.diffed)&&d(t)}catch(T){t.__v=null,(u||s!=null)&&(t.__e=i,t.__h=!!u,s[s.indexOf(i)]=null),k.__e(T,t,n)}}function Mn(e,t){k.__c&&k.__c(t,e),e.some(function(n){try{e=n.__h,n.__h=[],e.some(function(o){o.call(n)})}catch(o){k.__e(o,n.__v)}})}function Ss(e,t,n,o,a,s,r,i){var u,d,l,m=n.props,p=t.props,h=t.type,f=0;if(h==="svg"&&(a=!0),s!=null){for(;f<s.length;f++)if((u=s[f])&&(u===e||(h?u.localName==h:u.nodeType==3))){e=u,s[f]=null;break}}if(e==null){if(h===null)return document.createTextNode(p);e=a?document.createElementNS("http://www.w3.org/2000/svg",h):document.createElement(h,p.is&&p),s=null,i=!1}if(h===null)m===p||i&&e.data===p||(e.data=p);else{if(s=s&&Ke.call(e.childNodes),d=(m=n.props||je).dangerouslySetInnerHTML,l=p.dangerouslySetInnerHTML,!i){if(s!=null)for(m={},f=0;f<e.attributes.length;f++)m[e.attributes[f].name]=e.attributes[f].value;(l||d)&&(l&&(d&&l.__html==d.__html||l.__html===e.innerHTML)||(e.innerHTML=l&&l.__html||""))}if((function(g,$,b,_,y){var w;for(w in b)w==="children"||w==="key"||w in $||qe(g,w,null,b[w],_);for(w in $)y&&typeof $[w]!="function"||w==="children"||w==="key"||w==="value"||w==="checked"||b[w]===$[w]||qe(g,w,$[w],b[w],_)})(e,p,m,a,i),l)t.__k=[];else if(f=t.props.children,Ln(e,Array.isArray(f)?f:[f],t,n,o,a&&h!=="foreignObject",s,r,s?s[0]:n.__k&&he(n,0),i),s!=null)for(f=s.length;f--;)s[f]!=null&&xn(s[f]);i||("value"in p&&(f=p.value)!==void 0&&(f!==e.value||h==="progress"&&!f)&&qe(e,"value",f,m.value,!1),"checked"in p&&(f=p.checked)!==void 0&&f!==e.checked&&qe(e,"checked",f,m.checked,!1))}return e}function In(e,t,n){try{typeof e=="function"?e(t):e.current=t}catch(o){k.__e(o,n)}}function Un(e,t,n){var o,a;if(k.unmount&&k.unmount(e),(o=e.ref)&&(o.current&&o.current!==e.__e||In(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(s){k.__e(s,t)}o.base=o.__P=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Un(o[a],t,typeof e.type!="function");n||e.__e==null||xn(e.__e),e.__e=e.__d=void 0}function Cs(e,t,n){return this.constructor(e,n)}function At(e,t,n){var o,a,s;k.__&&k.__(e,t),a=(o=typeof n=="function")?null:n&&n.__k||t.__k,s=[],Ct(t,e=(!o&&n||t).__k=Dn(Ze,null,[e]),a||je,je,t.ownerSVGElement!==void 0,!o&&n?[n]:a?null:t.firstChild?Ke.call(t.childNodes):null,s,!o&&n?n:a?a.__e:t.firstChild,o),Mn(s,e)}Ke=An.slice,k={__e:function(e,t){for(var n,o,a;t=t.__;)if((n=t.__c)&&!n.__)try{if((o=n.constructor)&&o.getDerivedStateFromError!=null&&(n.setState(o.getDerivedStateFromError(e)),a=n.__d),n.componentDidCatch!=null&&(n.componentDidCatch(e),a=n.__d),a)return n.__E=n}catch(s){e=s}throw e}},Sn=0,Ge.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!==this.state?this.__s:this.__s=se({},this.state),typeof e=="function"&&(e=e(se({},n),this.props)),e&&se(n,e),e!=null&&this.__v&&(t&&this.__h.push(t),fn(this))},Ge.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),fn(this))},Ge.prototype.render=Ze,ke=[],Cn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Ve.__r=0,ks=0;var Re,W,bn,Ye=0,Rt=[],wn=k.__b,yn=k.__r,En=k.diffed,vn=k.__c,Tn=k.unmount;function Qe(e,t){k.__h&&k.__h(W,e,Ye||t),Ye=0;var n=W.__H||(W.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function E(e){return Ye=1,As(Hn,e)}function As(e,t,n){var o=Qe(Re++,2);return o.t=e,o.__c||(o.__=[n?n(t):Hn(void 0,t),function(a){var s=o.t(o.__[0],a);o.__[0]!==s&&(o.__=[s,o.__[1]],o.__c.setState({}))}],o.__c=W),o.__}function L(e,t){var n=Qe(Re++,3);!k.__s&&xt(n.__H,t)&&(n.__=e,n.__H=t,W.__H.__h.push(n))}function Bn(e,t){var n=Qe(Re++,4);!k.__s&&xt(n.__H,t)&&(n.__=e,n.__H=t,W.__h.push(n))}function me(e){return Ye=5,j(function(){return{current:e}},[])}function j(e,t){var n=Qe(Re++,7);return xt(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function xs(){Rt.forEach(function(e){if(e.__P)try{e.__H.__h.forEach(Xe),e.__H.__h.forEach(St),e.__H.__h=[]}catch(t){e.__H.__h=[],k.__e(t,e.__v)}}),Rt=[]}k.__b=function(e){W=null,wn&&wn(e)},k.__r=function(e){yn&&yn(e),Re=0;var t=(W=e.__c).__H;t&&(t.__h.forEach(Xe),t.__h.forEach(St),t.__h=[])},k.diffed=function(e){En&&En(e);var t=e.__c;t&&t.__H&&t.__H.__h.length&&(Rt.push(t)!==1&&bn===k.requestAnimationFrame||((bn=k.requestAnimationFrame)||function(n){var o,a=function(){clearTimeout(s),kn&&cancelAnimationFrame(o),setTimeout(n)},s=setTimeout(a,100);kn&&(o=requestAnimationFrame(a))})(xs)),W=void 0},k.__c=function(e,t){t.some(function(n){try{n.__h.forEach(Xe),n.__h=n.__h.filter(function(o){return!o.__||St(o)})}catch(o){t.some(function(a){a.__h&&(a.__h=[])}),t=[],k.__e(o,n.__v)}}),vn&&vn(e,t)},k.unmount=function(e){Tn&&Tn(e);var t=e.__c;if(t&&t.__H)try{t.__H.__.forEach(Xe)}catch(n){k.__e(n,t.__v)}};var kn=typeof requestAnimationFrame=="function";function Xe(e){var t=W;typeof e.__c=="function"&&e.__c(),W=t}function St(e){var t=W;e.__c=e.__(),W=t}function xt(e,t){return!e||e.length!==t.length||t.some(function(n,o){return n!==e[o]})}function Hn(e,t){return typeof t=="function"?t(e):t}var Fn=function(e,t,n,o){var a;t[0]=0;for(var s=1;s<t.length;s++){var r=t[s++],i=t[s]?(t[0]|=r?1:2,n[t[s++]]):t[++s];r===3?o[0]=i:r===4?o[1]=Object.assign(o[1]||{},i):r===5?(o[1]=o[1]||{})[t[++s]]=i:r===6?o[1][t[++s]]+=i+"":r?(a=e.apply(i,Fn(e,i,n,["",null])),o.push(a),i[0]?t[0]|=2:(t[s-2]=0,t[s]=a)):o.push(i)}return o},Rn=new Map,c=function(e){var t=Rn.get(this);return t||(t=new Map,Rn.set(this,t)),(t=Fn(this,t.get(e)||(t.set(e,t=(function(n){for(var o,a,s=1,r="",i="",u=[0],d=function(p){s===1&&(p||(r=r.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?u.push(0,p,r):s===3&&(p||r)?(u.push(3,p,r),s=2):s===2&&r==="..."&&p?u.push(4,p,0):s===2&&r&&!p?u.push(5,0,!0,r):s>=5&&((r||!p&&s===5)&&(u.push(s,0,r,a),s=6),p&&(u.push(s,p,0,a),s=6)),r=""},l=0;l<n.length;l++){l&&(s===1&&d(),d(l));for(var m=0;m<n[l].length;m++)o=n[l][m],s===1?o==="<"?(d(),u=[u],s=3):r+=o:s===4?r==="--"&&o===">"?(s=1,r=""):r=o+r[0]:i?o===i?i="":r+=o:o==='"'||o==="'"?i=o:o===">"?(d(),s=1):s&&(o==="="?(s=5,a=r,r=""):o==="/"&&(s<5||n[l][m+1]===">")?(d(),s===3&&(u=u[0]),s=u,(u=u[0]).push(2,0,s),s=0):o===" "||o==="	"||o===`
`||o==="\r"?(d(),s=2):r+=o),s===3&&r==="!--"&&(s=4,u=u[0])}return d(),u})(e)),t),arguments,[])).length>1?t:t[0]}.bind(Dn);var Ds={search:"M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 20 20",close:"M6 6l12 12M18 6 6 18",plus:"M12 5v14M5 12h14",minus:"M5 12h14",back:"M14.5 5.5 8 12l6.5 6.5",chat:"M4 19.5 5.3 15.6A8 8 0 1 1 8.4 18.7L4 19.5Z",lock:"M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z",check:"M5 12.5 10 17.5 19.5 7",ticket:"M6 3.5h12v17l-2.4-1.7-1.8 1.7-1.8-1.7-1.8 1.7-1.8-1.7L6 20.5zM9.5 8.5h5M9.5 12.5h5",dish:"M4 17h16M5.5 14a6.5 6.5 0 0 1 13 0zM12 7.5V5.5",tag:"M4 4.5h7.5L20 13l-7 7-8.5-8.5zM8.2 8.7h.01",sliders:"M4 8h9M17 8h3M4 16h3M11 16h9M15 5.8v4.4M9 13.8v4.4"},O=({name:e})=>c`
  <svg class="icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${Ds[e]} /></svg>`,ce=({veg:e})=>c`
  <svg class=${e?"diet veg":"diet nonveg"} viewBox="0 0 16 16" width="16" height="16" role="img" aria-label=${e?"Veg":"Non-veg"}>
    <rect x="1" y="1" width="14" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6" />
    ${e?c`<circle cx="8" cy="8" r="3.6" fill="currentColor" />`:c`<path d="M8 4.2 12 11.6H4z" fill="currentColor" />`}
  </svg>`,Dt=({qty:e,label:t,onChange:n})=>c`
  <div class="stepper" role="group" aria-label=${t}>
    <button type="button" aria-label=${`One less ${t}`} onClick=${()=>n(e-1)}><${O} name="minus" /></button>
    <output aria-live="polite">${e}</output>
    <button type="button" aria-label=${`One more ${t}`} disabled=${e>=50} onClick=${()=>n(e+1)}><${O} name="plus" /></button>
  </div>`,Je=({on:e,label:t,onChange:n,disabled:o})=>c`
  <button type="button" class="switch" role="switch" aria-checked=${String(e)} aria-label=${t} disabled=${o}
    onClick=${()=>n(!e)}><span></span></button>`,Ns=0,Ls=()=>j(()=>`f${++Ns}`,[]);function R({label:e,hint:t,error:n,optional:o,as:a="input",class:s="",children:r,onInput:i,...u}){let d=Ls(),[l,m]=E(!1);L(()=>m(!1),[n]);let p=l?void 0:n,h=p??t;return c`
    <div class=${`field ${s} ${p?"wrong":""}`}>
      <label for=${d}>${e}${o&&c`<span class="optional"> (optional)</span>`}</label>
      <${a} id=${d} aria-invalid=${p?"true":void 0} aria-describedby=${h?d+"n":void 0} ...${u} onInput=${f=>{m(!0),i?.(f)}}>${r}<//>
      ${h&&c`<p class="note" id=${d+"n"}>${h}</p>`}
    </div>`}var V=({label:e,options:t,value:n,onChange:o})=>c`
  <div class="segments" role="radiogroup" aria-label=${e}>
    ${t.map(([a,s])=>c`
      <button type="button" role="radio" aria-checked=${String(n===a)} onClick=${()=>o(a)}>${s}</button>`)}
  </div>`;function ae({title:e,onClose:t,class:n="",children:o}){let a=me(),s=me(!1);return Bn(()=>{let r=a.current;return r.open||r.showModal(),()=>{s.current=!0,r.open&&r.close()}},[]),c`
    <dialog ref=${a} class=${`sheet ${n}`} aria-label=${e}
      onClose=${()=>s.current||t()}
      onClick=${r=>r.target===a.current&&t()}>
      <div class="sheet-body">
        <div class="sheet-head">
          <h2>${e}</h2>
          <button type="button" class="round" aria-label="Close" onClick=${t}><${O} name="close" /></button>
        </div>
        ${o}
      </div>
    </dialog>`}function et(){let[e,t]=E(null);L(()=>{if(!e)return;let o=setTimeout(()=>t(null),e.bad?6e3:3200);return()=>clearTimeout(o)},[e]);let n=(o,a=!1)=>t({text:o,bad:a});return[c`<div class="toast-area" role="status">${e&&c`<p class=${e.bad?"toast bad":"toast"}>${e.text}</p>`}</div>`,n]}function q(){let[e,t]=E(!1),[n,o]=E(null),a=me(!1);return{busy:e,error:n,run:async i=>{if(!a.current){a.current=!0,t(!0),o(null);try{return await i()}catch(u){!u.status&&!u.code&&console.error(u),o(u)}finally{a.current=!1,t(!1)}}},on:i=>n?.field===i?n.message:void 0,clear:()=>o(null)}}var z=({error:e,fields:t=[]})=>e&&!t.includes(e.field)?c`<p class="problem" role="alert">${e.message}</p>`:null;function tt(){let[e,t]=E(null);return[e,async(o,a=o)=>{try{await navigator.clipboard.writeText(o),t(a),setTimeout(()=>t(null),2e3)}catch{t(null)}}]}var ot="var(--pot, #9C5A38)",fe="var(--pot-dark, #7E4629)",U="#E0AE5A",Se="#EDCB8E",F="#FFF6E3",X="#8A5326",G="var(--leaf, #3F7D58)",Y="var(--red, #B84A39)",Ce="#CFC7BA",Ae="#A89D8D",Nt=c`<path d="M24 20c-4-5 4-7 0-13M34 20c-4-5 4-7 0-13" fill="none" stroke=${Ae} stroke-width="2.4" stroke-linecap="round" />`,nt=c`<path d="M7 35h50c0 14-9 25-19 25H26C16 60 7 49 7 35Z" fill=${ot} /><rect x="4" y="31" width="56" height="7" rx="3.5" fill=${fe} />`,Lt={skewer:c`
    <path d="M7 58 57 8" stroke=${Ae} stroke-width="3" stroke-linecap="round" />
    <g transform="rotate(-45 32 33)">
      <rect x="4" y="25" width="13" height="16" rx="3.5" fill=${U} /><rect x="6" y="28" width="9" height="3" rx="1.5" fill=${X} />
      <rect x="18.5" y="24" width="7" height="18" rx="3" fill=${G} />
      <rect x="27" y="25" width="13" height="16" rx="3.5" fill=${U} /><rect x="29" y="34" width="9" height="3" rx="1.5" fill=${X} />
      <rect x="41.5" y="24" width="7" height="18" rx="3" fill=${Y} />
      <rect x="50" y="25" width="13" height="16" rx="3.5" fill=${U} /><rect x="52" y="29" width="9" height="3" rx="1.5" fill=${X} />
    </g>`,curry:c`${Nt}
    <path d="M12 32c2-6 9-8 20-8s18 2 20 8Z" fill=${Y} /><path d="M22 28c5-3 12 2 19-1" fill="none" stroke=${F} stroke-width="2.6" stroke-linecap="round" />
    ${nt}<path d="M2 40c0-5 3-6 6-5M62 40c0-5-3-6-6-5" fill="none" stroke=${fe} stroke-width="3.4" stroke-linecap="round" />`,bread:c`
    <path d="M40 5c9 2 22 24 21 38-.6 10-8 15-18 14C31 56 24 47 25 35 26 22 33 4 40 5Z" fill=${U} />
    <path d="M22 5c9-1 22 22 25 36 2 11-6 18-19 19C14 61 4 55 4 43 4 30 13 6 22 5Z" fill=${Se} />
    <g fill="#CB9148"><ellipse cx="20" cy="20" rx="3.6" ry="2.4" transform="rotate(-30 20 20)" /><ellipse cx="28" cy="31" rx="4.6" ry="2.8" transform="rotate(20 28 31)" /><ellipse cx="14" cy="36" rx="4" ry="2.6" transform="rotate(-15 14 36)" /><ellipse cx="35" cy="45" rx="4" ry="2.6" /><ellipse cx="22" cy="51" rx="4.4" ry="2.4" transform="rotate(8 22 51)" /><ellipse cx="50" cy="28" rx="3" ry="2" transform="rotate(30 50 28)" /></g>
    <path d="m20 41 6-2 2 5-6 2Z" fill=${F} />`,rice:c`${Nt}
    <path d="M10 33c1-9 10-14 22-14s21 5 22 14Z" fill=${F} /><g stroke=${U} stroke-width="2.2" stroke-linecap="round"><path d="m19 28 4-1M28 23l4 1M38 27l4-2M44 30l3 1M31 30l4-1" /></g>
    <g fill=${G}><circle cx="25" cy="26" r="2" /><circle cx="40" cy="23" r="2" /></g>${nt}`,sweet:c`
    <rect x="29.5" y="42" width="5" height="19" rx="2.5" fill=${X} />
    <path d="M22 6h20c4 0 6 3 6 7l-4 30c-.4 3-2.6 5-6 5H26c-3.4 0-5.6-2-6-5l-4-30c0-4 2-7 6-7Z" fill=${Se} />
    <path d="M22 6h20c4 0 6 3 6 7l-.7 5c-5 5-8-2-13 2-5 3-8-3-17 0L16 13c0-4 2-7 6-7Z" fill=${F} />
    <g fill=${G}><circle cx="26" cy="27" r="1.9" /><circle cx="36" cy="32" r="1.9" /><circle cx="29" cy="39" r="1.9" /><circle cx="39" cy="24" r="1.9" /></g>`,drink:c`
    <path d="m35 22 8-19 8 2" fill="none" stroke=${Y} stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M14 18h36l-4 38c-.3 2.6-2 4-4.5 4h-19c-2.5 0-4.2-1.4-4.5-4Z" fill=${Se} /><path d="M13 14h38l-1.3 11c-6 4-10-2-17 1-7 2-10-3-18.4-1Z" fill=${F} />
    <path d="M26 13c-6-1-8-5-7-9 5 0 9 3 9 8M27 12c0-5 4-8 9-7 0 4-3 7-8 8" fill=${G} />`,coffee:c`${Nt}
    <path d="M17 24h30l-4 27H21Z" fill=${Ce} /><path d="M14 22h36v4.500H14Z" fill=${Ae} /><path d="M22 30h4l1.6 17H24Z" fill=${F} opacity=".8" />
    <path d="M6 44h52c0 10-6 16-14 16H20C12 60 6 54 6 44Z" fill=${ot} /><rect x="3" y="41" width="58" height="6" rx="3" fill=${fe} />`,dosa:c`
    <path d="M1 50c8-9 20-12 32-11 13 0 24 4 30 11-7 7-18 10-31 10S9 57 1 50Z" fill=${G} /><path d="M1 50c14-2 46-2 62 0" fill="none" stroke="#6FA982" stroke-width="1.6" />
    <g transform="rotate(-13 32 34)"><rect x="1" y="23" width="60" height="21" rx="10.5" fill=${U} /><path d="M11.5 23h39c6 0 10 4 10 8H1c0-4 4-8 10.5-8Z" fill=${Se} />
      <path d="M13 36c4 2 7-1 11 1M31 38c5 1 7-2 11 0M21 29c3-2 6 1 10-1M39 28c3 1 5-1 8 0" fill="none" stroke="#CB9148" stroke-width="2.2" stroke-linecap="round" />
      <ellipse cx="55" cy="33.5" rx="5.5" ry="9.5" fill=${X} /><ellipse cx="55.5" cy="34" rx="2.6" ry="5.5" fill=${U} /></g>
    <circle cx="16" cy="53" r="7" fill=${Ce} /><circle cx="16" cy="53" r="4.8" fill=${F} /><circle cx="33" cy="54" r="7" fill=${Ce} /><circle cx="33" cy="54" r="4.8" fill=${Y} />`,sandwich:c`
    <path d="M5 55 32 14l27 41c1 3-1 5-4 5H9c-3 0-5-2-4-5Z" fill=${X} /><path d="M11 51 32 19l21 32Z" fill=${Se} />
    <path d="M6 53c4-4 6 1 11-1s6 2 11 0 7 2 12 0 6 2 10-1 6 0 8 2l1 3H5Z" fill=${G} /><rect x="9" y="54" width="46" height="3" fill=${Y} />`,burger:c`
    <path d="M7 32c0-13 11-21 25-21s25 8 25 21Z" fill=${U} /><g fill=${F}><ellipse cx="22" cy="21" rx="2.4" ry="1.6" /><ellipse cx="33" cy="17" rx="2.4" ry="1.6" /><ellipse cx="43" cy="22" rx="2.4" ry="1.6" /></g>
    <path d="M4 35c5-4 8 2 14-1s9 3 14 0 9 3 14 0 9-2 14 1c0 4-3 5-6 5H10c-3 0-6-1-6-5Z" fill=${G} /><rect x="6" y="39" width="52" height="9" rx="4.5" fill=${X} />
    <path d="M7 50h50v2c0 5-4 8-9 8H16c-5 0-9-3-9-8Z" fill=${U} />`,bake:c`
    <path d="M13 36h38l-5 21c-.5 2-2 3-4 3H22c-2 0-3.5-1-4-3Z" fill=${ot} /><path d="m24 37 2 22M32 37v22M40 37l-2 22" stroke=${fe} stroke-width="2.6" />
    <path d="M10 37c-4-5-1-12 5-12 0-8 8-12 14-9 5-6 17-2 17 7 8-1 12 9 7 14Z" fill=${F} /><path d="M17 33c8 4 22 4 31-1" fill="none" stroke=${U} stroke-width="2.6" stroke-linecap="round" /><circle cx="33" cy="11" r="5" fill=${Y} />`,pizza:c`
    <path d="M32 61 5 17c16-10 38-10 54 0Z" fill=${U} /><path d="M32 53 11 20c13-7 29-7 42 0Z" fill=${F} /><path d="M5 17c16-10 38-10 54 0 1 4-2 6-5 5-13-7-31-7-44 0-3 1-6-1-5-5Z" fill=${X} />
    <g fill=${Y}><circle cx="25" cy="25" r="4.6" /><circle cx="41" cy="27" r="4.6" /><circle cx="32" cy="38" r="4.6" /></g><path d="M31 29c3-3 5-3 7-1-2 3-4 3-7 1Z" fill=${G} />`,noodles:c`
    <path d="M38 33 56 5M44 33 61 9" stroke=${X} stroke-width="3" stroke-linecap="round" />
    <path d="M10 33c0-7 5-11 11-11 5-4 14-4 18 0 7-1 14 3 15 11Z" fill=${U} /><path d="M14 32c1-7 9-8 11-2M25 30c2-8 11-8 12 0M37 31c2-7 10-6 12 0" fill="none" stroke=${F} stroke-width="2.6" stroke-linecap="round" />
    <circle cx="22" cy="23" r="3" fill=${Y} /><circle cx="34" cy="22" r="2.6" fill=${G} />${nt}`,thali:c`
    <circle cx="32" cy="33" r="28" fill=${Ae} /><circle cx="32" cy="33" r="25" fill=${Ce} />
    <g stroke=${Ae} stroke-width="1.6"><circle cx="22" cy="22" r="8" fill=${Y} /><circle cx="42" cy="22" r="8" fill=${U} /><circle cx="18" cy="41" r="7" fill=${G} /></g>
    <path d="M27 45c1-9 24-10 25-1 0 7-9 10-14 10-6 0-11-3-11-9Z" fill=${F} /><path d="m33 45 4-1M41 42l4 1M38 49l4-1" stroke=${U} stroke-width="2" stroke-linecap="round" />`,fish:c`
    <ellipse cx="32" cy="54" rx="29" ry="6" fill=${Ce} /><path d="M4 26c5 0 9 3 12 7 7-10 18-13 28-10 8 2 14 8 16 13-3 6-9 12-18 13-10 2-20-1-26-9-3 4-7 7-12 7 3-7 3-14 0-21Z" fill=${U} />
    <circle cx="49" cy="33" r="2.4" fill=${X} /><path d="m26 30 5 12M34 28l4 14" stroke=${X} stroke-width="2.6" stroke-linecap="round" /><path d="M40 53c0-6 5-9 12-9 0 6-4 10-12 9Z" fill=${G} />`,salad:c`
    <path d="M12 33C6 24 12 15 20 17c1-9 14-11 18-3 8-5 17 2 13 10 4 2 4 6 1 9Z" fill=${G} /><path d="M20 32c0-6 3-10 7-12M42 31c0-5-1-8-4-11" fill="none" stroke="#A9C9AF" stroke-width="2.4" stroke-linecap="round" />
    <circle cx="33" cy="27" r="5" fill=${Y} /><circle cx="18" cy="28" r="3.6" fill=${F} />${nt}`,plate:c`
    <circle cx="32" cy="15" r="4.5" fill=${fe} /><path d="M7 48c0-16 11-28 25-28s25 12 25 28Z" fill=${ot} /><path d="M15 43c1-9 6-15 13-17" fill="none" stroke=${F} stroke-width="3" stroke-linecap="round" opacity=".75" /><rect x="2" y="50" width="60" height="8" rx="4" fill=${fe} />`},Wn=[["thali",/thali|combo|meal|platter/],["coffee",/coffee|chai|\btea\b|espresso|latte|cappuccino|mocha|americano|hot (drink|beverage)/],["dosa",/dosa|idli|vada|uttapam|south indian|pongal/],["noodles",/noodle|chinese|chow|hakka|ramen|manchurian|momo|asian/],["pizza",/pizza|italian|pasta/],["burger",/burger|slider/],["sandwich",/sandwich|toast|wrap|roll\b|rolls|snack|quick bite|chaat/],["fish",/fish|prawn|seafood|crab/],["skewer",/tikka|kebab|kabab|tandoor|grill|bbq|barbecue|starter|appeti/],["rice",/biryani|pulao|\brice\b/],["bread",/naan|roti|paratha|kulcha|\bbreads?\b/],["bake",/cake|cookie|pastr|bake|muffin|brownie|croissant/],["drink",/drink|beverage|lassi|juice|shake|soda|mocktail|cooler|smoothie|sharbat/],["sweet",/sweet|dessert|kulfi|ice cream|mithai|gulab|halwa|kheer/],["salad",/salad|soup|raita|healthy|side/],["curry",/curry|dal\b|gravy|main|masala|paneer|sabzi|butter chicken|korma|maas/]],qn=e=>Wn.find(([,t])=>t.test(e.toLowerCase()))?.[0],Os=e=>Wn.map(([n,o])=>[n,e.toLowerCase().search(o)]).filter(([,n])=>n>=0).sort((n,o)=>n[1]-o[1])[0]?.[0];function ue(e,t){let n=Os(e);if(n)return n;let o={};for(let a of t){let s=qn(a.name);s&&(o[s]=(o[s]??0)+1)}return Object.entries(o).sort((a,s)=>s[1]-a[1])[0]?.[0]??"plate"}var zn=e=>qn(e)??"plate",K=({kind:e})=>c`<svg class="food" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">${Lt[e]??Lt.plate}</svg>`,Ma=Object.keys(Lt);var Gn="#26221E",Xn="#FFFDF9",_e=4,jn=e=>hn(e,{ecc:"M",border:0}).data;function Ps(e){let t="";return e.forEach((n,o)=>{for(let a=0;a<n.length;a++){if(!n[a])continue;let s=a;for(;n[s+1];)s++;t+=`M${a+_e} ${o+_e}h${s-a+1}v1h-${s-a+1}z`,a=s}}),t}function Ms({text:e}){let[t,n]=j(()=>{let o=jn(e);return[o.length+_e*2,Ps(o)]},[e]);return c`<svg class="qr" viewBox=${`0 0 ${t} ${t}`} shape-rendering="crispEdges" role="img" aria-label=${`QR code for ${e}`}>
    <rect width=${t} height=${t} fill=${Xn} /><path d=${n} fill=${Gn} /></svg>`}function Is(e,t){let n=jn(t),o=32;e.width=e.height=(n.length+_e*2)*o;let a=e.getContext("2d");return a.fillStyle=Xn,a.fillRect(0,0,e.width,e.height),a.fillStyle=Gn,n.forEach((s,r)=>s.forEach((i,u)=>i&&a.fillRect((u+_e)*o,(r+_e)*o,o,o))),e}function Us({restaurant:e,url:t,wifi:n}){let o=e.enable_whatsapp_order?e.enable_dine_in?"Scan, choose, and order on WhatsApp":"Scan to order on WhatsApp":"Scan to see the menu",a=e.name.length>22,s=e.name.length>44?[]:[...new Set((e.categories??[]).map(r=>ue(r,[])))].filter(r=>r!=="plate").slice(0,5);return c`
    <article class="table-card">
      <header><h2 class=${a?"long":""}>${e.name}</h2>${e.city&&c`<p>${e.city}</p>`}
        <div class="shelf" aria-hidden="true">${s.map(r=>c`<${K} kind=${r} />`)}</div></header>
      <${Ms} text=${t} />
      <p class="how">${o}</p>
      <p class="url">${t.replace(/^https?:\/\//,"")}</p>
      ${n&&e.wifi_note&&c`<p class="wifi"><b>Wi-Fi</b> ${e.wifi_note}</p>`}
    </article>`}function Vn({restaurant:e,base:t,canExport:n=!0,onBack:o}){let a=`${t}/r/${e.slug}`,[s,r]=E(1),[i,u]=E(!!e.wifi_note),d=/\/\/(localhost|127\.|192\.168\.|10\.)/.test(t),l=()=>Is(document.createElement("canvas"),a).toBlob(m=>{let p=document.createElement("a");p.href=URL.createObjectURL(m),p.download=`${e.slug}-qr.png`,p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),1e4)});return c`
    <main class="page card-page">
      <div class="no-print">
        <button type="button" class="link back" onClick=${o}><${O} name="back" />All restaurants</button>
        <h1>QR card</h1>
        ${d&&c`<p class="banner">This code points to ${t}, which only works on this computer or network. Open HQ on your live address before you print.</p>`}
        <div class="choices">
          <label><input type="radio" name="copies" checked=${s===1} onChange=${()=>r(1)} /> One card on A6 paper</label>
          <label><input type="radio" name="copies" checked=${s===4} onChange=${()=>r(4)} /> Four cards on A4 paper, to cut</label>
          ${e.wifi_note&&c`<label><input type="checkbox" checked=${i} onChange=${m=>u(m.target.checked)} /> Show the Wi-Fi note</label>`}
        </div>
        ${n?c`<div class="row"><button type="button" class="button" onClick=${()=>window.print()}>Print card</button>
            <button type="button" class="button quiet" onClick=${l}>Download QR as PNG</button></div>`:c`<p class="note">Printing and the PNG download work in the real app, not in this demo.</p>`}
      </div>
      <div class=${s===4?"print-sheet four":"print-sheet"}>
        ${Array.from({length:s},(m,p)=>c`<${Us} key=${p} restaurant=${e} url=${a} wifi=${i} />`)}
      </div>
    </main>`}var Ot=[["paid","Paid"],["pending","Pending"],["overdue","Overdue"]],Yn=[["enable_dine_in","Dine-in ordering","Asks for a table number"],["enable_takeaway","Takeaway","Asks for a name and phone number"],["enable_delivery","Home delivery","Asks for name, phone number and full address"],["enable_whatsapp_order","WhatsApp ordering","Off makes it a view-only menu with no cart"],["enable_coupons_upi","Coupons and UPI details","Coupon box and UPI ID at checkout"],["enable_allergen_filter","Diet and allergen filters","Veg, non-veg, and hide milk, nuts or gluten"],["enable_auto_reset","Daily sold-out reset","Sold-out dishes come back every day"]];function Jn({menuLink:e,canExport:t=!0}){let[n,o]=E(void 0),[a,s]=E(null),[r,i]=E({name:"list"}),[u,d]=et(),l=async()=>{try{o(await B("GET","/api/hq/restaurants")),s(null)}catch(g){g.status===401?o(null):s(g)}};if(L(()=>{l();let g=()=>document.visibilityState==="visible"&&l();return document.addEventListener("visibilitychange",g),()=>document.removeEventListener("visibilitychange",g)},[]),n===void 0)return a?c`<main class="page stopped"><h1>HQ didn't load</h1><p>${a.message}</p><button type="button" class="button" onClick=${l}>Try again</button></main>`:c`<main class="page loading" aria-busy="true"><i></i><i></i><i></i></main>`;if(n===null)return c`<${Bs} onDone=${l} />`;let m=(g,$,b)=>B(g,$,b).catch(_=>{throw _.status===401&&o(null),_}),p=g=>o($=>$&&{...$,restaurants:$.restaurants.some(b=>b.id===g.id)?$.restaurants.map(b=>b.id===g.id?g:b):[...$.restaurants,g].sort((b,_)=>b.name.localeCompare(_.name))}),h=()=>i({name:"list"}),f=n.restaurants.find(g=>g.id===r.id);return r.name==="card"&&f?c`<${Vn} restaurant=${f} base=${n.base_url} canExport=${t} onBack=${h} />`:r.name==="form"?c`
    <${Gs} restaurant=${f} act=${m} onBack=${h}
      onSaved=${(g,$)=>{p(g),f?(h(),d(`${g.name} saved`)):i({name:"welcome",id:g.id,pin:$})}}
      onDeleted=${g=>{o({...n,restaurants:n.restaurants.filter($=>$.id!==g.id)}),h(),d(`${g.name} deleted`)}} />`:r.name==="welcome"&&f?c`<${Xs} restaurant=${f} pin=${r.pin} base=${n.base_url} onBack=${h} onCard=${()=>i({name:"card",id:f.id})} />`:c`<${Ws} data=${n} act=${m} put=${p} say=${d} setView=${i} menuLink=${e}
    signOut=${async()=>{await B("POST","/api/hq/logout",{}).catch(()=>{}),o(null)}} />${u}`}function Bs({onDone:e}){let[t,n]=E(""),{busy:o,error:a,run:s,on:r}=q();return c`
    <header class="cover"><div><h1>Restaurant accounts</h1><p>Plans, payments and QR cards</p></div></header>
    <main class="page login">
      <form noValidate onSubmit=${i=>{i.preventDefault(),s(async()=>{await B("POST","/api/hq/login",{password:t}),await e()})}}>
        <input type="text" name="username" value="hq" autocomplete="username" hidden readOnly />
        <${R} label="HQ password" type="password" autocomplete="current-password" value=${t} error=${r("password")} onInput=${i=>n(i.target.value)} />
        <${z} error=${a} fields=${["password"]} />
        <button class="button big" disabled=${o}>${o?"Signing in":"Sign in"}</button>
      </form>
    </main>`}var Kn=e=>!e.lock_reason&&!!e.plan_expiry&&$t(e.plan_expiry)<=7;function eo(e){if(e.lock_reason==="expired")return`Menu locked. The plan ended on ${Q(e.plan_expiry)}`;if(e.lock_reason)return`Menu locked. Payment is ${e.lock_reason}`;if(!e.plan_expiry)return"Menu live, with no end date";let t=$t(e.plan_expiry);return t===0?"Menu live. The plan ends today":t<=7?`Menu live. The plan ends in ${H(t,"day")}`:`Menu live until ${Q(e.plan_expiry)}`}var Zn=[["To collect",e=>e.lock_reason],["Due this week",Kn],["Paid up",e=>!e.lock_reason&&!Kn(e)]],Hs=(e,t)=>(e.plan_expiry||"9999").localeCompare(t.plan_expiry||"9999")||e.name.localeCompare(t.name),Qn=e=>e.lock_reason==="expired"?"Ended":Ot.find(([t])=>t===e.plan_status)[1];function Fs({date:e}){if(!e)return c`<span class="until"><small>No end</small></span>`;let[t,n,o]=Q(e).split(" ");return c`<time class="until" datetime=${e}>${t} ${n}<small>${o}</small></time>`}function Ws({data:e,act:t,put:n,say:o,setView:a,menuLink:s,signOut:r}){let[i,u]=E(""),[d,l]=E(null),m=e.restaurants,p=m.filter(b=>`${b.name} ${b.city??""} ${b.owner_name??""}`.toLowerCase().includes(i.toLowerCase())),[h,f]=Zn.map(([,b])=>m.filter(b).length),g=m.length?h||f?[h&&`${h} to collect`,f&&`${f} due this week`].concat(`${m.length} in all`).filter(Boolean).join(", "):"Everyone is paid up":"The book is empty",$=async(b,_)=>{n({...b,plan_status:_});try{let{restaurant:y}=await t("PUT",`/api/hq/restaurants/${b.id}`,{plan_status:_});n(y),o(y.lock_reason==="expired"?"Marked paid, but the plan's end date has passed. Renew it to unlock the menu.":y.lock_reason?`Marked ${_}. The menu is locked now.`:"Marked paid. The menu is live.",y.lock_reason==="expired")}catch(y){n(b),o(y.message,!0)}};return c`
    <header class="cover"><div>
      <h1>Restaurants</h1><button type="button" class="link" onClick=${r}>Sign out</button>
      <p>${g}</p>
      <button type="button" class="button small" onClick=${()=>a({name:"form"})}><${O} name="plus" />Add restaurant</button>
    </div></header>
    <main class="folio">
      ${m.length>5&&c`<div class="search"><${O} name="search" /><input type="search" aria-label="Find a restaurant" placeholder="Name, city or owner" value=${i} onInput=${b=>u(b.target.value)} /></div>`}
      ${m.length===0&&c`<p class="empty">No restaurants yet. Add the first one to get its menu link, owner PIN and QR card.</p>`}
      ${m.length>0&&p.length===0&&c`<p class="empty">No restaurant matches "${i}".</p>`}
      ${Zn.map(([b,_])=>[b,p.filter(_).sort(Hs)]).filter(([,b])=>b.length).map(([b,_],y)=>c`
        <section key=${b}>${y===0&&c`<p class="margin-head" aria-hidden="true">Plan ends</p>`}<h2>${b} <b>${_.length}</b></h2>
          ${_.map(w=>c`
            <details key=${w.id} class="account" open=${b!=="Paid up"}>
              <summary>
                <${Fs} date=${w.plan_expiry} />
                <span class="party"><h3>${w.name}</h3><p>${[w.city,w.owner_name].filter(Boolean).join(", ")}</p><p>${H(w.scan_count,"scan")}, ${w.dish_count} of ${H(w.item_limit,"dish","dishes")}</p></span>
                <b class=${`rubber ${Qn(w).toLowerCase()}`}>${Qn(w)}</b>
              </summary>
              <div class="more">
                <p class="muted">${eo(w)}.${He(w.whatsapp_number)?" Its WhatsApp number is a placeholder, so orders reach nobody.":""}</p>
                <${V} label=${`Payment status of ${w.name}`} options=${Ot} value=${w.plan_status} onChange=${T=>T!==w.plan_status&&$(w,T)} />
                <div class="actions">
                  <button type="button" class="button small" onClick=${()=>l(w)}>Renew</button>
                  <button type="button" class="button small quiet" onClick=${()=>a({name:"form",id:w.id})}>Edit</button>
                  <button type="button" class="button small quiet" onClick=${()=>a({name:"card",id:w.id})}>QR card</button>
                  <a class="button small quiet" href=${s(w.slug)} target="_blank" rel="noopener">View menu</a>
                </div>
              </div>
            </details>`)}
        </section>`)}
    </main>
    ${d&&c`<${qs} restaurant=${d} act=${t} onClose=${()=>l(null)}
      onSaved=${b=>{n(b),l(null),o(`${b.name} is paid until ${Q(b.plan_expiry)}`)}} />`}`}function qs({restaurant:e,act:t,onClose:n,onSaved:o}){let a=e.plan_expiry&&e.plan_expiry>oe()?e.plan_expiry:oe(),[s,r]=E(Be(a,1)),{busy:i,error:u,run:d,on:l}=q();return c`
    <${ae} title="Renew plan" onClose=${n}>
      <form noValidate onSubmit=${m=>{m.preventDefault(),d(async()=>o((await t("PUT",`/api/hq/restaurants/${e.id}`,{plan_status:"paid",plan_expiry:s})).restaurant))}}>
        <p class="lead">${e.name}. ${eo(e)}.</p>
        <${V} label="Add" options=${[1,3,12].map(m=>[Be(a,m),m===12?"1 year":H(m,"month")])} value=${s} onChange=${r} />
        <${R} label="Paid until" type="date" min=${oe()} value=${s} error=${l("plan_expiry")} onInput=${m=>r(m.target.value)} />
        <${z} error=${u} fields=${["plan_expiry"]} />
        <button class="button big" disabled=${i||!s}>Mark paid until ${s?Q(s):"this date"}</button>
      </form>
    <//>`}var zs=()=>{for(;;){let e=String(1e5+crypto.getRandomValues(new Uint32Array(1))[0]%9e5);if(new Set(e).size>3)return e}};function Gs({restaurant:e,act:t,onBack:n,onSaved:o,onDeleted:a}){let[s,r]=E(()=>({name:e?.name??"",city:e?.city??"",owner_name:e?.owner_name??"",owner_pin:"",whatsapp_number:e?ve(e.whatsapp_number):"",plan_status:e?.plan_status??"paid",plan_expiry:e?e.plan_expiry??"":Be(oe(),1),item_limit:String(e?.item_limit??50),wifi_note:e?.wifi_note??"",upi_id:e?.upi_id??"",upi_note:e?.upi_note??"",auto_reset_time:e?.auto_reset_time??"06:00",razorpay_subscription_id:e?.razorpay_subscription_id??"",...Object.fromEntries(Yn.map(([$])=>[$,e?e[$]:$!=="enable_delivery"]))})),[i,u]=E(null),{busy:d,error:l,run:m,on:p}=q(),h=($,b)=>r({...s,[$]:b}),f=$=>({value:s[$],error:p($),onInput:b=>h($,b.target.value)}),g=$=>{$.preventDefault(),m(async()=>{let{restaurant:b}=await t(e?"PUT":"POST",`/api/hq/restaurants${e?"/"+e.id:""}`,s);o(b,s.owner_pin)})};return L(()=>{l&&document.querySelector(".wrong, .problem")?.scrollIntoView?.({block:"center",behavior:"smooth"})},[l]),c`
    <main class="page">
      <button type="button" class="link back" onClick=${n}><${O} name="back" />All restaurants</button>
      <h1>${e?"Edit restaurant":"Add a restaurant"}</h1>
      <form onSubmit=${g} noValidate>
        <section><h2>Restaurant</h2><div class="card">
          <${R} label="Name" maxLength="60" ...${f("name")} hint=${e?`Menu link: /r/${e.slug}. It stays the same, because it's on the printed cards.`:"The menu link is made from this name and can't change later."} />
          <${R} label="City" optional maxLength="40" ...${f("city")} />
          <${R} label="Owner's name" optional maxLength="60" ...${f("owner_name")} />
          <${R} label="WhatsApp number for orders" type="tel" placeholder="91 98XXX XXXXX" hint="With the country code. Every order goes here." ...${f("whatsapp_number")} />
          <div class="with-button"><${R} label=${e?"New owner PIN":"Owner PIN"} optional=${!!e} autocomplete="off" maxLength="64" ...${f("owner_pin")}
              hint=${e?"Leave empty to keep the current PIN. A new one signs the owner out everywhere.":"6 characters or more. You'll see it once more after saving."} />
            <button type="button" class="button quiet" onClick=${()=>h("owner_pin",zs())}>Make one</button></div>
        </div></section>

        <section><h2>Plan</h2><div class="card">
          <${V} label="Payment status" options=${Ot} value=${s.plan_status} onChange=${$=>h("plan_status",$)} />
          ${s.plan_status!=="paid"&&c`<p class="note">The menu is locked while this is ${s.plan_status}.</p>`}
          <div class="pair"><${R} label="Plan ends on" type="date" hint="Locks the day after. Empty means no end." ...${f("plan_expiry")} />
            <${R} label="Dish limit" inputMode="numeric" ...${f("item_limit")} /></div>
          <${R} label="Razorpay subscription ID" optional placeholder="sub_" hint="Only for automatic billing. Leave empty to track payments by hand." autocapitalize="none" ...${f("razorpay_subscription_id")} />
        </div></section>

        <section><h2>What this restaurant offers</h2><ul class="rows">
          ${Yn.map(([$,b,_])=>c`
            <li key=${$}><div class="open"><span class="title">${b}</span><span class="muted">${_}</span></div>
              <${Je} on=${s[$]} label=${b} onChange=${y=>h($,y)} /></li>`)}
          </ul>
          ${p("enable_whatsapp_order")&&c`<p class="problem" role="alert">${p("enable_whatsapp_order")}</p>`}
        </section>

        <section><h2>Details the owner can change later</h2><div class="card">
          ${s.enable_auto_reset&&c`<${R} label="Daily reset time" type="time" hint=${s.auto_reset_time?`Sold-out dishes come back at ${Ue(s.auto_reset_time)}, India time.`:void 0} ...${f("auto_reset_time")} />`}
          ${s.enable_coupons_upi&&c`<${R} label="UPI ID" optional autocapitalize="none" placeholder="name@bank" ...${f("upi_id")} />
            <${R} label="Payment note" optional maxLength="120" ...${f("upi_note")} />`}
          <${R} label="Wi-Fi note for the table card" optional maxLength="120" placeholder="Network and password" ...${f("wifi_note")} />
        </div></section>

        <${z} error=${l} fields=${Object.keys(s)} />
        <button class="button big" disabled=${d}>${d?"Saving":e?"Save restaurant":"Add restaurant"}</button>
      </form>
      ${e&&c`<section class="danger-zone">
        ${i===null?c`<button type="button" class="link danger" onClick=${()=>u("")}>Delete this restaurant</button>`:c`
          <p>This removes ${e.name}, its ${H(e.dish_count,"dish","dishes")}, coupons and orders for good, and its printed QR cards stop working. To pause it instead, mark it Pending.</p>
          <${R} label=${`Type ${e.slug} to confirm`} autocapitalize="none" autocomplete="off" value=${i} onInput=${$=>u($.target.value)} />
          <div class="row"><button type="button" class="button danger" disabled=${d||i!==e.slug} onClick=${()=>m(async()=>{await t("DELETE",`/api/hq/restaurants/${e.id}`,{confirm:i}),a(e)})}>Delete for good</button>
            <button type="button" class="button quiet" onClick=${()=>u(null)}>Keep it</button></div>`}
      </section>`}
    </main>`}function Xs({restaurant:e,pin:t,base:n,onBack:o,onCard:a}){let[s,r]=tt(),i=`${e.name}
Menu: ${n}/r/${e.slug}
Owner panel: ${n}/owner?r=${e.slug}
PIN: ${t}`;return c`
    <main class="page">
      <h1>${e.name} is ready</h1>
      <p class="lead">Pass these to the owner now. The PIN isn't shown again, but you can set a new one any time.</p>
      <pre class="message">${i}</pre>
      <div class="stack">
        <button type="button" class="button" onClick=${()=>r(i)}>${s?"Copied":"Copy details for the owner"}</button>
        <button type="button" class="button quiet" onClick=${a}>Open QR card</button>
        <button type="button" class="button quiet" onClick=${o}>All restaurants</button>
      </div>
    </main>`}var js=[["dine_in","Dine-in"],["takeaway","Takeaway"],["delivery","Delivery"]],Vs=["milk","nuts","gluten"],Ys=45e3,Ks=6*36e5,to={read(e){try{let t=JSON.parse(localStorage.getItem(`basket:${e}`));return t&&Date.now()-t.at<Ks?t.items:{}}catch{return{}}},write(e,t){try{localStorage.setItem(`basket:${e}`,JSON.stringify({at:Date.now(),items:t}))}catch{}}};function Zs(e){try{let t=`seen:${e}`;if(sessionStorage.getItem(t))return!1;sessionStorage.setItem(t,"1")}catch{}return!0}function oo({slug:e,openWhatsApp:t,demo:n}){let[o,a]=E(null),[s,r]=E(null),[i,u]=E(()=>to.read(e)),[d,l]=E(!1),[m,p]=E(""),h=async y=>{try{a(await B("GET",`/api/public/menu/${e}`,void 0,y?{"X-Menu-Refresh":"1"}:{})),r(null)}catch(w){(!y||w.code==="not_found")&&r(w)}};if(L(()=>{h(!Zs(e));let y=()=>document.visibilityState!=="hidden"&&h(!0),w=setInterval(y,Ys);return document.addEventListener("visibilitychange",y),()=>{clearInterval(w),document.removeEventListener("visibilitychange",y)}},[e]),L(()=>{if(!o||o.locked)return;let y=new Map(o.dishes.filter(x=>!x.is_sold_out).map(x=>[x.id,x])),w=Object.keys(i).filter(x=>!y.has(x));if(!w.length)return;let T=w.map(x=>o.dishes.find(Z=>Z.id===x)?.name).filter(Boolean);u(Object.fromEntries(Object.entries(i).filter(([x])=>y.has(x)))),T.length&&p(`${T.join(" and ")} just sold out, so we took it off your order.`)},[o]),L(()=>to.write(e,i),[i]),s)return c`<${Qs} title=${s.code==="not_found"?"There's no menu at this link":"The menu didn't load"}
    text=${s.code==="not_found"?"Check the link, or scan the QR code on the table again.":s.message}
    action=${s.code==="not_found"?null:()=>{r(null),h(!1)}} />`;if(!o)return c`<main class="page loading" aria-busy="true"><p class="visually-hidden">Loading the menu</p><i></i><i></i><i></i><i></i></main>`;if(o.locked)return c`<${Js} restaurant=${o.restaurant} />`;let f=(y,w)=>{let{[y]:T,...x}=i;u(w>0?{...x,[y]:w}:x)},g=o.dishes.filter(y=>i[y.id]).map(y=>({dish:y,qty:i[y.id]})),$=g.reduce((y,w)=>y+w.qty*w.dish.price,0),b=g.reduce((y,w)=>y+w.qty,0),_=o.features.whatsapp_order;return c`
    <main class=${`menu ${_&&b?"with-bar":""}`}>
      <${ea} restaurant=${o.restaurant} dishes=${o.dishes} />
      <${ta} menu=${o} cart=${_?i:null} setQty=${f} />
    </main>
    ${m&&!d&&c`<div class="toast-area" role="status"><p class="toast">${m}
      <button type="button" class="link" onClick=${()=>p("")}>OK</button></p></div>`}
    ${_&&b>0&&c`
      <button type="button" class="cart-bar" onClick=${()=>l(!0)}>
        <span>${H(b,"item")}</span><b>${I($)}</b><span class="stub">View order</span>
      </button>`}
    ${d&&c`
      <${sa} menu=${o} lines=${g} subtotal=${$} setQty=${f} openWhatsApp=${t} demo=${n} notice=${m}
        refresh=${()=>h(!0)} onClose=${()=>{l(!1),p("")}} onNew=${()=>{u({}),l(!1),p("")}} />`}`}function Qs({title:e,text:t,action:n}){return c`<main class="page stopped"><h1>${e}</h1><p>${t}</p>
    ${n&&c`<button type="button" class="button" onClick=${n}>Try again</button>`}</main>`}var Js=({restaurant:e})=>c`
  <main class="menu closed">
    <article class="sheet-of-paper">
      <${K} kind="plate" />
      <p class="who">${e.name}</p>
      <h1>Digital menu temporarily paused</h1>
      <p>Please contact restaurant staff. They can take your order at the table.</p>
    </article>
  </main>`,Pt=e=>{let t=new Map;for(let n of e)t.set(n.category,[...t.get(n.category)??[],n]);return[...t]};function ea({restaurant:e,dishes:t}){let n=[...new Set([...Pt(t).map(([o,a])=>ue(o,a)),...t.map(o=>zn(o.name))])].filter(o=>o!=="plate").slice(0,5);return c`
    <header class="sign">
      <h1 class=${e.name.length>26?"long":""}>${e.name}</h1>
      ${e.city&&c`<p>${e.city}</p>`}
      <div class="shelf">${(n.length?n:["plate"]).map(o=>c`<${K} kind=${o} />`)}</div>
    </header>`}function ta({menu:e,cart:t,setQty:n}){let[o,a]=E(""),[s,r]=E(null),[i,u]=E([]),[d,l]=E(null),m=me(),p=e.features.allergen_filter,h=j(()=>{let _=o.toLowerCase().split(/\s+/).filter(Boolean),y=e.dishes.filter(w=>{let T=`${w.name} ${w.category} ${w.description}`.toLowerCase();return _.every(x=>T.includes(x))?p?s&&w.is_veg!==(s==="veg")?!1:!w.allergens.some(x=>i.includes(x)):!0:!1});return Pt(y)},[e,o,s,i]),f=j(()=>new Map(Pt(e.dishes).map(([_,y])=>[_,ue(_,y)])),[e]);L(()=>{if(!("IntersectionObserver"in window))return;let _=new IntersectionObserver(y=>y.forEach(w=>w.isIntersecting&&l(w.target.dataset.category)),{rootMargin:"-20% 0px -70% 0px"});return document.querySelectorAll("section[data-category]").forEach(y=>_.observe(y)),()=>_.disconnect()},[h]),L(()=>{let _=m.current?.querySelector("[aria-current]");_&&m.current.scrollTo?.({left:_.offsetLeft-24,behavior:"smooth"})},[d]);let g=h.some(([_])=>_===d)?d:h[0]?.[0],$=_=>u(i.includes(_)?i.filter(y=>y!==_):[...i,_]),b=o||s||i.length;return e.dishes.length?c`
    ${h.length>0&&c`
      <nav class="index" aria-label="Categories" ref=${m}>
        ${h.map(([_],y)=>c`
          <a href=${`#c${y}`} aria-current=${g===_?"true":void 0}
            onClick=${w=>{w.preventDefault(),l(_),document.getElementById(`c${y}`)?.scrollIntoView?.({behavior:"smooth"})}}>
            <span class="dish-plate"><${K} kind=${f.get(_)} /></span>${_}</a>`)}
      </nav>`}
    <div class="tools">
      <div class="search">
        <${O} name="search" />
        <input type="search" aria-label="Search dishes" placeholder="What are you hungry for?" value=${o} onInput=${_=>a(_.target.value)} />
      </div>
      ${p&&c`
        <div class="filters diets" role="group" aria-label="Filter dishes">
          ${[["veg","Veg"],["nonveg","Non-veg"]].map(([_,y])=>c`
            <button type="button" class="pill" aria-pressed=${String(s===_)} onClick=${()=>r(s===_?null:_)}>
              <${ce} veg=${_==="veg"} />${y}</button>`)}
          ${Vs.map(_=>c`
            <button type="button" class="pill" aria-pressed=${String(i.includes(_))} onClick=${()=>$(_)}>Hide ${_}</button>`)}
        </div>
        ${i.length>0&&c`<p class="care">This goes by what the restaurant has marked. If you have an allergy, please also tell the staff.</p>`}`}
    </div>
    <div class="results">${h.map(([_,y],w)=>c`
      <section id=${`c${w}`} class="sheet-of-paper" data-category=${_} key=${_}>
        <h2><span class="dish-plate"><${K} kind=${f.get(_)} /></span><span>${_}</span></h2>
        ${y.map(T=>c`<${na} key=${T.id} dish=${T} qty=${t?.[T.id]??0} setQty=${t?n:null} />`)}
      </section>`)}
    ${h.length===0&&c`<div class="empty"><p>No dishes match.</p>
      ${b&&c`<button type="button" class="button quiet" onClick=${()=>{a(""),r(null),u([])}}>Clear search and filters</button>`}</div>`}</div>`:c`<p class="empty">The restaurant is still adding its dishes. Please ask the staff for the menu.</p>`}function no(e){let t=e.allergens.length?`Contains ${e.allergens.join(", ").replace(/, ([^,]*)$/," and $1")}`:"";return[e.calories>0&&`${e.calories} kcal`,t].filter(Boolean)}function na({dish:e,qty:t,setQty:n}){return c`
    <article class=${e.is_sold_out?"dish sold-out":"dish"}>
      <div class="entry"><h3><${ce} veg=${e.is_veg} /><span>${e.name}</span></h3>${e.promo_tag&&!e.is_sold_out&&c`<b class="stamp">${e.promo_tag}</b>`}<i class="dots"></i><p class="price">${I(e.price)}</p></div>
      <div class="about">
        ${e.description&&c`<p class="words">${e.description}</p>`}
        ${no(e).length>0&&c`<p class="facts">${no(e).map(o=>c`<span>${o}</span>`)}</p>`}
      </div>
      <div class="act">
        ${e.is_sold_out?c`<span class="gone">Sold out</span>`:n?t?c`<${Dt} qty=${t} label=${e.name} onChange=${o=>n(e.id,o)} />`:c`<button type="button" class="add" aria-label=${`Add ${e.name}`} onClick=${()=>n(e.id,1)}>Add</button>`:null}
      </div>
    </article>`}var oa=({text:e})=>c`
  <div class="chat"><pre class="bubble">${e.split(`
`).map((t,n)=>{let o=/^\*(.*)\*$/.exec(t);return c`${n>0&&`
`}${o?c`<b><i class="visually-hidden">*</i>${o[1]}<i class="visually-hidden">*</i></b>`:t}`})}</pre></div>`;function sa({menu:e,lines:t,subtotal:n,setQty:o,openWhatsApp:a,demo:s,notice:r,refresh:i,onClose:u,onNew:d}){let{features:l,restaurant:m,upi:p}=e,h=js.filter(([D])=>l[D]),[f,g]=E(h[0]?.[0]),[$,b]=E({table:"",name:"",phone:"",address:"",note:""}),[_,y]=E(""),[w,T]=E(null),[x,Z]=E(null),[Oe,es]=E(null),[ts,ns]=tt(),de=q(),Pe=q(),Me=t.map(D=>({id:D.dish.id,qty:D.qty})),os=JSON.stringify(Me),ye=D=>({value:$[D],error:de.on(D),onInput:P=>b({...$,[D]:P.target.value})}),_t=D=>Pe.run(async()=>{let P=await B("POST","/api/public/quote",{slug:m.slug,items:Me,coupon:D});T(P.coupon?{code:P.coupon,discount:P.discount}:null),Z(P.coupon_problem)});L(()=>{w&&Me.length&&_t(w.code)},[os]),L(()=>{!t.length&&!Oe&&!r&&u()},[t.length]);let gt=w?.discount??0,Kt=n-gt,ss=D=>{D.preventDefault(),de.run(async()=>{try{let P=await B("POST","/api/public/orders",{slug:m.slug,items:Me,order_type:f,coupon:w?.code??"",expected_total:Kt,...$});es(P),a(P)}catch(P){throw["unavailable","price_changed","locked","ordering_off"].includes(P.code)&&i(),P.code==="coupon"&&(T(null),Z(P.message)),P}})};return Oe?c`
    <${ae} title="One more step" class="slip" onClose=${d}>
      <p class="lead">${s??`Press send in WhatsApp. ${m.name} gets your order only when you do.`}</p>
      <${oa} text=${Oe.message} />
      <div class="stack">
        ${!s&&c`<button type="button" class="button" onClick=${()=>a(Oe)}><${O} name="chat" />Open WhatsApp again</button>`}
        <button type="button" class="button quiet" onClick=${d}>Start a new order</button>
      </div>
    <//>`:t.length?c`
    <${ae} title="Your order" class="slip" onClose=${u}>
      <form onSubmit=${ss} noValidate>
        <p class="ticket-top"><span>${m.name}</span><span>${Ee(Date.now())}</span></p>
        ${r&&c`<p class="banner" role="status">${r}</p>`}
        <ul class="lines">
          ${t.map(({dish:D,qty:P})=>c`
            <li key=${D.id}>
              <span class="what">${D.name}</span>
              <${Dt} qty=${P} label=${D.name} onChange=${as=>o(D.id,as)} />
              <span class="sum">${I(P*D.price)}</span>
            </li>`)}
        </ul>

        <div class="tear"></div>
        ${h.length>1&&c`<${V} label="How would you like it?" options=${h} value=${f} onChange=${D=>{g(D),de.clear()}} />`}
        ${f==="dine_in"&&c`<${R} label="Table number" inputMode="numeric" maxLength="12" autocomplete="off" ...${ye("table")} />`}
        ${f!=="dine_in"&&c`
          <${R} label="Your name" autocomplete="name" maxLength="60" ...${ye("name")} />
          <${R} label="Phone number" type="tel" autocomplete="tel" maxLength="20" ...${ye("phone")} />`}
        ${f==="delivery"&&c`<${R} label="Full address" as="textarea" rows="2" autocomplete="street-address" maxLength="240" ...${ye("address")} />`}
        <${R} label="Note for the kitchen" optional maxLength="200" placeholder="Less spicy, no onion" ...${ye("note")} />

        ${l.coupons_upi&&(w?c`<p class="applied"><${O} name="check" /><span><b>${w.code}</b> applied</span>
              <button type="button" class="link" onClick=${()=>{T(null),y("")}}>Remove</button></p>`:c`<div class="coupon">
              <${R} label="Coupon code" optional autocapitalize="characters" autocomplete="off" maxLength="24" value=${_}
                error=${x??Pe.error?.message} onInput=${D=>{y(D.target.value),Z(null)}}
                onKeyDown=${D=>{D.key==="Enter"&&(D.preventDefault(),_.trim()&&_t(_))}} />
              <button type="button" class="button quiet" disabled=${!_.trim()||Pe.busy} onClick=${()=>_t(_)}>Apply</button>
            </div>`)}

        <div class="tear"></div>
        <dl class="bill">
          ${gt>0&&c`<div><dt>Subtotal</dt><dd>${I(n)}</dd></div>
            <div class="off"><dt>Coupon ${w.code}</dt><dd>-${I(gt)}</dd></div>`}
          <div class="total"><dt>Total payable</dt><dd>${I(Kt)}</dd></div>
        </dl>

        ${p&&c`
          <div class="upi">
            ${p.id&&c`<p><span>Pay by UPI to <b>${p.id}</b></span>
              <button type="button" class="link" onClick=${()=>ns(p.id)}>${ts?"Copied":"Copy"}</button></p>`}
            ${p.note&&c`<p>${p.note}</p>`}
          </div>`}

        <${z} error=${de.error} fields=${["table","name","phone","address","note"]} />
        <button class="button big" disabled=${de.busy||Pe.busy}><${O} name="chat" />${de.busy?"Preparing your order":"Send order on WhatsApp"}</button>
      </form>
    <//>`:c`
    <${ae} title="Your order" class="slip" onClose=${u}>
      <p class="lead">${r} There's nothing left on it now.</p>
      <button type="button" class="button big" onClick=${u}>Back to the menu</button>
    <//>`}var aa={dine_in:"Dine-in",takeaway:"Takeaway",delivery:"Delivery"};function so({slug:e="",menuLink:t}){let[n,o]=E(void 0),[a,s]=E(null),[r,i]=E(null),[u,d]=E(0),[l,m]=et(),p=async()=>{try{o(await B("GET","/api/owner/me")),s(null)}catch(T){T.status===401?o(null):s(T)}};if(L(()=>{p();let T=()=>document.visibilityState==="visible"&&p();return document.addEventListener("visibilitychange",T),()=>document.removeEventListener("visibilitychange",T)},[]),n===void 0)return a?c`<main class="page stopped"><h1>The panel didn't load</h1><p>${a.message}</p><button type="button" class="button" onClick=${p}>Try again</button></main>`:c`<main class="page loading" aria-busy="true"><i></i><i></i><i></i></main>`;if(n===null)return c`<${ra} given=${e} onDone=${p} />`;let{restaurant:h,features:f}=n,g=[...f.whatsapp_order?[["orders","Orders","ticket"]]:[],["dishes","Dishes","dish"],["prices",f.coupons_upi?"Prices and coupons":"Prices","tag"],["settings","Settings","sliders"]],$=g.some(([T])=>T===r)?r:g[0][0],b=async()=>{await B("POST","/api/owner/logout",{}).catch(()=>{}),i(null),o(null)},_=T=>{throw T?.status===401&&o(null),T},y=(T,x,Z)=>B(T,x,Z).catch(_),w={data:n,setData:o,act:y,say:m,reload:p};return c`
    <div class="counter">
      <header class="topbar"><div>
        <b>${h.name}</b>
        <a class="link" href=${t(h.slug)} target="_blank" rel="noopener">View menu</a>
      </div></header>
      ${h.lock_reason&&c`<p class="banner"><${O} name="lock" /><span>Customers see a pause screen instead of your menu, because
        ${h.lock_reason==="expired"?` your plan ended on ${Q(h.plan_expiry)}`:" your plan payment is due"}.
        Your dishes are safe. The menu opens again once the plan is renewed.</span></p>`}
      ${f.whatsapp_order&&c`<${pa} act=${y} shown=${$==="orders"} onWaiting=${d} />`}
      <main class=${$==="orders"?"hidden":"page panel"}>
        ${$==="dishes"&&c`<${la} ...${w} />`}
        ${$==="prices"&&c`<${da} ...${w} />`}
        ${$==="settings"&&c`<${ma} ...${w} signOut=${b} />`}
      </main>
      <nav class="thumb-bar" aria-label="Owner panel"><div>
        ${g.map(([T,x,Z])=>c`
          <button type="button" aria-label=${T==="orders"&&u?`${x}, ${u} waiting`:x} aria-current=${$===T?"true":void 0} onClick=${()=>{i(T),window.scrollTo?.(0,0)}}>
            <${O} name=${Z} />${x.split(" ")[0]}${T==="orders"&&u>0&&c`<i class="count">${u}</i>`}</button>`)}
      </div></nav>
    </div>
    ${l}`}function ra({given:e,onDone:t}){let[n,o]=E(e),[a,s]=E(""),{busy:r,error:i,run:u,on:d}=q();return c`
    <main class="page login">
      <${K} kind="curry" />
      <h1>Open your counter</h1>
      <p class="lead">Sign in to see orders, mark dishes sold out and change your menu.</p>
      <form noValidate onSubmit=${l=>{l.preventDefault(),u(async()=>{await B("POST","/api/owner/login",{slug:n.trim().replace(/^.*\/r\//,""),pin:a}),await t()})}}>
        <${R} label="Restaurant ID" hint="The last part of your menu link, like marigold-kitchen" autocapitalize="none" autocomplete="username" spellcheck=${!1}
          value=${n} error=${d("slug")} onInput=${l=>o(l.target.value)} />
        <${R} label="PIN" type="password" autocomplete="current-password" value=${a} error=${d("pin")} onInput=${l=>s(l.target.value)} />
        <${z} error=${i} fields=${["slug","pin"]} />
        <button class="button big" disabled=${r}>${r?"Signing in":"Sign in"}</button>
      </form>
    </main>`}var ia={name:"",category:"",price:"",description:"",calories:"",is_veg:!0,allergens:[],promo_tag:""};function la({data:e,setData:t,act:n,say:o}){let[a,s]=E(""),[r,i]=E(null),{dishes:u,restaurant:d}=e,l=g=>t({...e,dishes:g}),m=j(()=>{let g=new Map;for(let $ of u)a&&!`${$.name} ${$.category}`.toLowerCase().includes(a.toLowerCase())||g.set($.category,[...g.get($.category)??[],$]);return[...g]},[u,a]),p=async(g,$)=>{let b=_=>t(y=>y&&{...y,dishes:y.dishes.map(w=>w.id===g.id?{...w,is_sold_out:_}:w)});b($);try{await n("PUT",`/api/owner/dishes/${g.id}`,{is_sold_out:$}),o($?`${g.name} is marked sold out`:`${g.name} is back on the menu`)}catch(_){b(!$),o(_.message,!0)}},h=u.length>=d.item_limit,f=u.filter(g=>g.is_sold_out).length;return c`
    <div><h1>${f?`${H(f,"dish","dishes")} sold out`:u.length?"Everything is available":"Your dishes"}</h1>
      <p class="muted">${u.length} of ${H(d.item_limit,"dish","dishes")} used${h?". Remove a dish, or ask for a bigger plan.":""}</p></div>
    <div class="finder">
      ${u.length>8&&c`<div class="search"><${O} name="search" />
        <input type="search" aria-label="Find a dish" placeholder="Find a dish" value=${a} onInput=${g=>s(g.target.value)} /></div>`}
      <button type="button" class="button" disabled=${h} onClick=${()=>i(ia)}><${O} name="plus" />Add dish</button>
    </div>
    ${m.length>0&&c`<div class="board">
      ${m.map(([g,$])=>c`
        <section key=${g}>
          <h2><${K} kind=${ue(g,$)} />${g}</h2>
          <ul>
            ${$.map(b=>c`
              <li key=${b.id} class=${b.is_sold_out?"sold-out":""}>
                <button type="button" class="open" aria-label=${`Edit ${b.name}`} onClick=${()=>i(b)}>
                  <${ce} veg=${b.is_veg} /><span class="title">${b.name}</span><span class="price">${I(b.price)}</span>
                </button>
                <button type="button" class="chalk" role="switch" aria-checked=${String(!b.is_sold_out)} aria-label=${`${b.name} is available`} onClick=${()=>p(b,!b.is_sold_out)}>${b.is_sold_out?"Sold out":"Available"}</button>
              </li>`)}
          </ul>
        </section>`)}
      <p class="muted">Tap Available to strike a dish off. Tap its name to edit it.</p>
    </div>`}
    ${u.length===0&&c`<div class="empty"><p>Your menu is empty. Add your first dish and it appears on the QR menu straight away.</p></div>`}
    ${u.length>0&&m.length===0&&c`<p class="empty">No dish matches "${a}".</p>`}
    ${r&&c`<${ca} dish=${r} categories=${[...new Set(u.map(g=>g.category))]} act=${n} onClose=${()=>i(null)}
      onSaved=${(g,$)=>{l($?[...u,g]:u.map(b=>b.id===g.id?g:b)),i(null),o($?`${g.name} added`:`${g.name} saved`)}}
      onDeleted=${g=>{l(u.filter($=>$.id!==g.id)),i(null),o(`${g.name} deleted`)}} />`}`}function ca({dish:e,categories:t,act:n,onClose:o,onSaved:a,onDeleted:s}){let r=!e.id,[i,u]=E({...e,price:String(e.price),calories:e.calories?String(e.calories):""}),[d,l]=E(!1),{busy:m,error:p,run:h,on:f}=q(),g=_=>({value:i[_],error:f(_),onInput:y=>u({...i,[_]:y.target.value})}),$=_=>u({...i,allergens:i.allergens.includes(_)?i.allergens.filter(y=>y!==_):[...i.allergens,_]});return c`
    <${ae} title=${r?"Add a dish":"Edit dish"} onClose=${o}>
      <form onSubmit=${_=>{_.preventDefault();let{id:y,is_sold_out:w,...T}=i;h(async()=>a((await n(r?"POST":"PUT",r?"/api/owner/dishes":`/api/owner/dishes/${e.id}`,T)).dish,r))}} noValidate>
        <${R} label="Name" maxLength="80" ...${g("name")} />
        <div class="pair">
          <${R} label="Price in ₹" inputMode="numeric" ...${g("price")} />
          <${R} label="Calories" optional inputMode="numeric" ...${g("calories")} />
        </div>
        <${R} label="Category" maxLength="40" list="categories" autocomplete="off" hint=${t.length?void 0:"For example Starters, Mains or Drinks"} ...${g("category")} />
        <datalist id="categories">${t.map(_=>c`<option value=${_}></option>`)}</datalist>
        <${V} label="Veg or non-veg" options=${[[!0,c`<${ce} veg=${!0} />Veg`],[!1,c`<${ce} veg=${!1} />Non-veg`]]}
          value=${i.is_veg} onChange=${_=>u({...i,is_veg:_})} />
        <${R} label="Short description" optional as="textarea" rows="2" maxLength="160" ...${g("description")} />
        <fieldset class="checks"><legend>Contains</legend>
          ${["milk","nuts","gluten"].map(_=>c`<button type="button" class="pill" aria-pressed=${String(i.allergens.includes(_))} onClick=${()=>$(_)}>${_[0].toUpperCase()+_.slice(1)}</button>`)}
        </fieldset>
        <${R} label="Label on the menu" optional maxLength="20" placeholder="Bestseller, New, Spicy" ...${g("promo_tag")} />
        <${z} error=${p} fields=${["name","price","calories","category","description","promo_tag"]} />
        <button class="button big" disabled=${m}>${r?"Add dish":"Save dish"}</button>
        ${!r&&(d?c`<div class="confirm"><p>Delete ${e.name} for good? To hide it for today, mark it sold out instead.</p>
              <button type="button" class="button danger" disabled=${m} onClick=${()=>h(async()=>{await n("DELETE",`/api/owner/dishes/${e.id}`,{}),s(e)})}>Delete dish</button>
              <button type="button" class="button quiet" onClick=${()=>l(!1)}>Keep it</button></div>`:c`<button type="button" class="link danger center" onClick=${()=>l(!0)}>Delete dish</button>`)}
      </form>
    <//>`}var ua=(e,t)=>e.created_at-t.created_at;function pa({act:e,shown:t,onWaiting:n}){let[o,a]=E(null),[s,r]=E(null),i=()=>e("GET","/api/owner/orders").then(p=>{a(p.orders),r(null)},p=>p.status!==401&&r(p));L(()=>{i();let p=()=>document.visibilityState!=="hidden"&&i(),h=setInterval(p,15e3);return document.addEventListener("visibilitychange",p),()=>{clearInterval(h),document.removeEventListener("visibilitychange",p)}},[]);let u=(o??[]).filter(p=>p.status==="new").sort(ua),d=(o??[]).filter(p=>p.status==="done");L(()=>n(u.length),[u.length]);let l=async(p,h)=>{a(o.map(f=>f.id===p.id?{...f,status:h}:f)),await e("PUT",`/api/owner/orders/${p.id}`,{status:h}).catch(i)};if(!t)return null;if(s&&!o)return c`<main class="page"><div class="empty"><p>${s.message}</p><button type="button" class="button quiet" onClick=${i}>Try again</button></div></main>`;if(!o)return c`<main class="page loading"><i></i><i></i></main>`;let m=p=>p.order_type==="dine_in"?`Table ${p.table_no}`:aa[p.order_type];return c`
    <main class="orders">
      <div class="rail"><h1>${u.length?`${H(u.length,"order")} to make`:"No orders waiting"}</h1></div>
      ${u.map(p=>c`
        <article key=${p.id} class="ticket">
          <header><h2>${m(p)}</h2><p>${tn(p.created_at)}<span>${bt(p.created_at)===oe()?"":Q(bt(p.created_at))+", "}${Ee(p.created_at)}</span></p></header>
          <ul>${p.lines.map(h=>c`<li><b>${h.qty}</b>${h.name}</li>`)}</ul>
          ${p.note&&c`<p class="said">${p.note}</p>`}
          ${p.customer_name&&c`<p>${p.customer_name}, <a href=${`tel:${p.customer_phone}`}>${p.customer_phone}</a></p>`}
          ${p.customer_address&&c`<p>${p.customer_address}</p>`}
          <p class="foot"><span>Ref ${p.ref}</span>${p.discount>0&&c`<span>${p.coupon_code} -${I(p.discount)}</span>`}<b>${I(p.total)}</b></p>
          <button type="button" class="button big" onClick=${()=>l(p,"done")}>Mark done</button>
        </article>`)}
      <p class="muted intro">${u.length?"Cook an order once its WhatsApp message has arrived too, and check that the total and ref match.":"A ticket hangs here when a customer taps Send order. Cook it once its WhatsApp message has arrived too."}</p>
      ${d.length>0&&c`
        <section class="spike"><h2>Done</h2><ul>
          ${d.map(p=>c`<li key=${p.id}><span><b>${m(p)}</b> ${I(p.total)}, ${Ee(p.created_at)}</span>
            <button type="button" class="link" onClick=${()=>l(p,"new")}>Reopen</button></li>`)}
        </ul></section>`}
    </main>`}function da({data:e,act:t,say:n,reload:o}){let[a,s]=E(""),[r,i]=E(5),[u,d]=E(null),{busy:l,error:m,run:p,on:h}=q(),f={percent:a.replace("+","").replace("%","").trim(),round_to:r},g=_=>{_(),d(null)},$=_=>{_.preventDefault(),p(async()=>d((await t("POST","/api/owner/dishes/bulk-price",{...f,preview:!0})).changes))},b=()=>p(async()=>{let{updated:_}=await t("POST","/api/owner/dishes/bulk-price",f);d(null),s(""),await o(),n(`${H(_,"price")} changed`)});return c`
    <section>
      <h1>Change all prices</h1>
      <form class="card" onSubmit=${$} noValidate>
        <${R} label="Change by (%)" hint="10 raises prices by 10%. -5 lowers them by 5%." inputMode="text" value=${a} error=${h("percent")} onInput=${_=>g(()=>s(_.target.value))} />
        <${V} label="Round to" options=${[[5,"Nearest \u20B95"],[10,"Nearest \u20B910"]]} value=${r} onChange=${_=>g(()=>i(_))} />
        <${z} error=${m} fields=${["percent"]} />
        ${!u&&c`<button class="button" disabled=${l||!a.trim()||!e.dishes.length}>See new prices</button>`}
        ${u&&c`
          <table class="prices"><thead><tr><th>Dish</th><th>Now</th><th>New</th></tr></thead>
            <tbody>${u.map(_=>c`<tr key=${_.id}><td>${_.name}</td><td><s>${I(_.old_price)}</s></td><td><b>${I(_.new_price)}</b></td></tr>`)}</tbody></table>
          <p class="note">Rounding means this can't be undone exactly by reversing the percentage.</p>
          <div class="stack"><button type="button" class="button" disabled=${l} onClick=${b}>Change ${H(u.length,"price")}</button>
            <button type="button" class="button quiet" onClick=${()=>d(null)}>Cancel</button></div>`}
      </form>
    </section>
    ${e.features.coupons_upi&&c`<${ha} coupons=${e.coupons} act=${t} say=${n} reload=${o} />`}`}function ha({coupons:e,act:t,say:n,reload:o}){let a={code:"",discount_type:"flat",discount_value:"",min_order:""},[s,r]=E(null),{busy:i,error:u,run:d,on:l}=q(),m=h=>({value:s[h],error:l(h),onInput:f=>r({...s,[h]:f.target.value})}),p=async(h,f,g,$)=>{try{await t(h,`/api/owner/coupons/${f.id}`,g),await o(),n($)}catch(b){n(b.message,!0)}};return c`
    <section>
      <div class="row between"><h2>Coupons</h2>
        ${!s&&c`<button type="button" class="button small" onClick=${()=>r(a)}><${O} name="plus" />Add coupon</button>`}</div>
      ${s&&c`
        <form class="card" noValidate onSubmit=${h=>{h.preventDefault(),d(async()=>{let{coupon:f}=await t("POST","/api/owner/coupons",s);r(null),await o(),n(`${f.code} added`)})}}>
          <${R} label="Code" maxLength="20" autocapitalize="characters" autocomplete="off" placeholder="WELCOME50" ...${m("code")} />
          <${V} label="Kind of discount" options=${[["flat","\u20B9 off"],["percent","% off"]]} value=${s.discount_type} onChange=${h=>r({...s,discount_type:h})} />
          <div class="pair"><${R} label=${s.discount_type==="flat"?"Amount off in \u20B9":"Percent off"} inputMode="numeric" ...${m("discount_value")} />
            <${R} label="Minimum order in ₹" hint="Empty means any order" inputMode="numeric" ...${m("min_order")} /></div>
          <${z} error=${u} fields=${["code","discount_value","min_order"]} />
          <div class="stack"><button class="button" disabled=${i}>Add coupon</button><button type="button" class="button quiet" onClick=${()=>r(null)}>Cancel</button></div>
        </form>`}
      ${e.length>0?c`<ul class="rows">${e.map(h=>c`
          <li key=${h.id} class=${h.is_active?"":"sold-out"}>
            <div class="open"><span class="title">${h.code}</span>
              <span class="muted"><span>${h.discount_type==="flat"?I(h.discount_value):h.discount_value+"%"} off${h.min_order?` orders of ${I(h.min_order)} or more`:""}</span></span>
              <button type="button" class="link danger" onClick=${()=>p("DELETE",h,{},`${h.code} deleted`)}>Delete</button></div>
            <div class="stock"><span aria-hidden="true">${h.is_active?"On":"Off"}</span>
              <${Je} on=${h.is_active} label=${`${h.code} is on`} onChange=${f=>p("PUT",h,{is_active:f},`${h.code} is ${f?"on":"off"}`)} /></div>
          </li>`)}</ul>`:!s&&c`<p class="empty">No coupons yet. Customers only see the discount after they type a code.</p>`}
    </section>`}function ma({data:e,setData:t,act:n,say:o,signOut:a}){let{restaurant:s,features:r}=e,i={whatsapp_number:ve(s.whatsapp_number),wifi_note:s.wifi_note,auto_reset_time:s.auto_reset_time,upi_id:s.upi_id,upi_note:s.upi_note},[u,d]=E(i),{busy:l,error:m,run:p,on:h}=q(),f=Object.fromEntries(Object.entries(u).filter(([b,_])=>_!==i[b])),g=b=>({value:u[b],error:h(b),onInput:_=>d({...u,[b]:_.target.value})});return c`
    <form onSubmit=${b=>{b.preventDefault(),p(async()=>{let _=await n("PUT","/api/owner/settings",f);t(_),d({...u,whatsapp_number:ve(_.restaurant.whatsapp_number)}),o("Settings saved")})}} noValidate>
      <section><h2>Orders</h2><div class="card">
        <${R} label="WhatsApp number for orders" type="tel" ...${g("whatsapp_number")}
          hint=${He(s.whatsapp_number)?"This is a placeholder number, so orders reach nobody.":"Every order opens a chat with this number. Send yourself a test order after changing it."} />
        ${r.coupons_upi&&c`
          <${R} label="UPI ID" optional autocapitalize="none" placeholder="name@bank" hint="Shown at checkout. The app doesn't check whether a payment arrived." ...${g("upi_id")} />
          <${R} label="Payment note" optional maxLength="120" placeholder="Or scan the QR at the counter" ...${g("upi_note")} />`}
      </div></section>
      <section><h2>Every day</h2><div class="card">
        ${r.auto_reset&&c`<${R} label="Bring sold-out dishes back at" type="time" hint=${`Every sold-out dish is available again from ${Ue(u.auto_reset_time||s.auto_reset_time)}.`} ...${g("auto_reset_time")} />`}
        <${R} label="Wi-Fi note for the table card" optional maxLength="120" placeholder="Network and password" hint="Printed on the QR card only. It isn't on the online menu." ...${g("wifi_note")} />
      </div></section>
      <${z} error=${m} fields=${Object.keys(i)} />
      <div class="stack"><button class="button" disabled=${l||!Object.keys(f).length}>Save settings</button>
        <button type="button" class="button quiet" onClick=${a}>Sign out</button></div>
    </form>`}var N=(e,t,n,o,a,s,r,i="",u=!1)=>({category:e,name:t,price:n,is_veg:o,calories:a,allergens:s,description:r,promo_tag:i,is_sold_out:u});var fa=[{restaurant:{name:"Marigold Kitchen (Sample)",city:"Jaipur",owner_name:"Sample Owner One",whatsapp_number:"910000000001",wifi_note:"Network: Marigold-Guest, password: not-a-real-one",upi_id:"not-a-real-id@example",upi_note:"Sample only. Pay at the counter if the app is slow.",plan_status:"paid",expiresInDays:60,item_limit:50,auto_reset_time:"06:00",enable_dine_in:!0,enable_takeaway:!0,enable_delivery:!0,enable_whatsapp_order:!0,enable_coupons_upi:!0,enable_allergen_filter:!0,enable_auto_reset:!0},dishes:[N("Starters","Paneer tikka",279,!0,320,["milk"],"Cottage cheese, capsicum and onion charred in the tandoor","Bestseller"),N("Starters","Hara bhara kebab",219,!0,240,[],"Spinach and green pea patties with mint chutney"),N("Starters","Chicken malai tikka",329,!1,380,["milk","nuts"],"Boneless chicken in cream and cashew, finished with cardamom"),N("Starters","Amritsari fish",349,!1,410,["gluten"],"Crisp gram flour batter, carom seeds and lemon","",!0),N("Mains","Dal makhani",249,!0,420,["milk"],"Black lentils cooked overnight with butter","Bestseller"),N("Mains","Shahi paneer",299,!0,510,["milk","nuts"],"Paneer in a cashew and tomato gravy"),N("Mains","Laal maas",429,!1,560,[],"Rajasthani mutton curry with Mathania chillies","Spicy"),N("Mains","Butter chicken",389,!1,590,["milk","nuts"],"Tandoori chicken in a buttery tomato gravy"),N("Breads and rice","Butter naan",90,!0,260,["milk","gluten"],"Leavened bread from the tandoor"),N("Breads and rice","Missi roti",60,!0,180,["gluten"],"Gram flour, onion and carom seeds"),N("Breads and rice","Jeera rice",159,!0,310,[],"Basmati tossed with cumin"),N("Sweets and drinks","Kesar kulfi",129,!0,230,["milk","nuts"],"Saffron kulfi with pistachio","New"),N("Sweets and drinks","Sweet lassi",99,!0,210,["milk"],"Thick curd, churned to order"),N("Sweets and drinks","Fresh lime soda",79,!0,60,[],"Sweet, salted or mixed")],coupons:[{code:"WELCOME50",discount_type:"flat",discount_value:50,min_order:500},{code:"FEAST10",discount_type:"percent",discount_value:10,min_order:1e3}]},{restaurant:{name:"Banyan Street Cafe (Sample)",city:"Bengaluru",owner_name:"Sample Owner Two",whatsapp_number:"910000000002",wifi_note:"",plan_status:"paid",expiresInDays:5,item_limit:20,auto_reset_time:"06:00",enable_dine_in:!0,enable_takeaway:!1,enable_delivery:!1,enable_whatsapp_order:!1,enable_coupons_upi:!1,enable_allergen_filter:!1,enable_auto_reset:!1},dishes:[N("Coffee","Filter coffee",60,!0,90,["milk"],"Decoction and hot milk in a steel tumbler","House pick"),N("Coffee","Iced americano",140,!0,10,[],"Double shot over ice"),N("Coffee","Almond mocha",210,!0,240,["nuts"],"Dark chocolate with almond milk"),N("Plates","Benne dosa",130,!0,390,["milk"],"Butter dosa with coconut chutney and potato palya"),N("Plates","Chilli cheese toast",160,!0,340,["milk","gluten"],"Sourdough, green chilli and cheddar"),N("Plates","Ghee roast chicken roll",220,!1,460,["milk","gluten"],"Mangalorean spices in a flaky paratha"),N("Bakes","Banana walnut bread",120,!0,310,["milk","nuts","gluten"],"Baked every morning","",!0),N("Bakes","Ragi cookies",80,!0,190,["milk"],"Finger millet and jaggery, two to a plate")],coupons:[]},{restaurant:{name:"Copper Pot Dhaba (Sample)",city:"Amritsar",owner_name:"Sample Owner Three",whatsapp_number:"910000000003",wifi_note:"",plan_status:"pending",expiresInDays:-3,item_limit:30,auto_reset_time:"05:30",enable_dine_in:!0,enable_takeaway:!0,enable_delivery:!1,enable_whatsapp_order:!0,enable_coupons_upi:!1,enable_allergen_filter:!0,enable_auto_reset:!0},dishes:[N("Thalis","Dhaba thali",220,!0,780,["milk","gluten"],"Dal, sabzi, raita, three rotis and rice","Bestseller"),N("Thalis","Chicken curry thali",290,!1,860,["milk","gluten"],"Home-style curry with rotis and rice"),N("Sides","Masala papad",50,!0,110,[],"Onion, tomato and lemon")],coupons:[]}],_a=e=>new Date(Date.now()+330*6e4+e*864e5).toISOString().slice(0,10);async function ao(e,t){let n=[];for(let{restaurant:o,dishes:a,coupons:s}of fa){let{expiresInDays:r,...i}=o,u=t(n.length),{restaurant:d}=await e("hq","POST","/api/hq/restaurants",{...i,owner_pin:u,plan_expiry:_a(r)});await e("owner","POST","/api/owner/login",{slug:d.slug,pin:u});for(let l of a)await e("owner","POST","/api/owner/dishes",l);for(let l of s)await e("owner","POST","/api/owner/coupons",l);await e("owner","POST","/api/owner/logout",{}),n.push({id:d.id,name:d.name,slug:d.slug,pin:u})}return n}var Mt={customer:new Map,staff:new Map},st="customer",ro=e=>st=e,It=(e,t)=>Mt[st].get(t)??null;function Ut(e,t,n,o){return o>0?Mt[st].set(t,n):Mt[st].delete(t),new Headers}var v=class extends Error{constructor(n,o,a,s={}){super(a);this.status=n;this.code=o;this.extra=s}status;code;extra},S=(e,t)=>new v(400,"invalid",e,t?{field:t}:{});function C(e,t={}){let n=t.headers??new Headers;return n.set("Content-Type","application/json; charset=utf-8"),n.set("Cache-Control","no-store"),n.set("X-Content-Type-Options","nosniff"),new Response(JSON.stringify(e),{status:t.status??200,headers:n})}async function M(e){if(!(e.headers.get("Content-Type")??"").includes("application/json"))throw new v(415,"not_json","Send JSON.");let t=await e.text();if(t.length>64e3)throw new v(413,"too_large","That request is too large.");try{let n=JSON.parse(t);if(n&&typeof n=="object"&&!Array.isArray(n))return n}catch{}throw S("That request could not be read.")}function A(e,t,n,o,a=!1){let s=e[t],r=(typeof s=="string"||typeof s=="number"?String(s):"").replace(/[\s\u0000-\u001f\u007f\u2028\u2029]+/g," ").trim();if(a&&!r)throw S(`${n} is missing.`,t);if(r.length>o)throw S(`${n} can be up to ${o} characters.`,t);return r}function te(e,t,n,o,a){let s=e[t],r=typeof s=="string"&&s.trim()!==""?Number(s):s;if(typeof r!="number"||!Number.isInteger(r)||r<o||r>a)throw S(`${n} must be a whole number from ${o} to ${a.toLocaleString("en-IN")}.`,t);return r}var ge=(e,t)=>e[t]===!0||e[t]===1||e[t]==="1"?1:0;var Bt=new TextEncoder,it=e=>[...new Uint8Array(e)].map(t=>t.toString(16).padStart(2,"0")).join(""),ga=e=>new Uint8Array((e.match(/../g)??[]).map(t=>parseInt(t,16)));async function re(e,t){let n=await crypto.subtle.importKey("raw",Bt.encode(e),{name:"HMAC",hash:"SHA-256"},!1,["sign"]);return it(await crypto.subtle.sign("HMAC",n,Bt.encode(t)))}function lt(e,t){if(e.length!==t.length)return!1;let n=0;for(let o=0;o<e.length;o++)n|=e.charCodeAt(o)^t.charCodeAt(o);return n===0}function ct(e){if(!e.APP_SECRET||e.APP_SECRET.length<16)throw new v(503,"not_configured","APP_SECRET is not set on the server. See the README.");return e.APP_SECRET}var io=1e4;async function co(e,t,n,o){let a=await re(ct(e),"pin:"+t),s=await crypto.subtle.importKey("raw",Bt.encode(a),"PBKDF2",!1,["deriveBits"]);return it(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:n,iterations:o},s,256))}async function ut(e,t){let n=crypto.getRandomValues(new Uint8Array(16));return`v1:${io}:${it(n)}:${await co(e,t,n,io)}`}async function uo(e,t,n){let[o,a,s,r]=n.split(":");return o!=="v1"||!s||!r?!1:lt(await co(e,t,ga(s),Number(a)),r)}async function po(e,t){if(!e.HQ_PASSWORD||e.HQ_PASSWORD.length<12)throw new v(503,"not_configured","HQ login isn't set up yet. Set HQ_PASSWORD (12 characters or more) on the server. See the README.");let n=ct(e);return lt(await re(n,t),await re(n,e.HQ_PASSWORD))}var at={owner:"owner_session",hq:"hq_session"},lo={owner:30*86400,hq:12*3600},Ht=(e,t,n)=>re(ct(e),`session:${t}:${n}:${t==="hq"?e.HQ_PASSWORD:""}`);async function pt(e,t,n,o){let a=it(crypto.getRandomValues(new Uint8Array(32)));return await t.DB.prepare("INSERT INTO sessions (token_hash, role, restaurant_id, expires_at) VALUES (?, ?, ?, ?)").bind(await Ht(t,n,a),n,o,Date.now()+lo[n]*1e3).run(),Ut(e,at[n],a,lo[n])}async function dt(e,t,n){let o=It(e,at[n]);return o&&await t.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await Ht(t,n,o)).run(),Ut(e,at[n],"",0)}async function rt(e,t,n){let o=It(e,at[n]);return o?t.DB.prepare("SELECT role, restaurant_id FROM sessions WHERE token_hash = ? AND role = ? AND expires_at > ?").bind(await Ht(t,n,o),n,Date.now()).first():null}async function $e(e,t){let n=await rt(e,t,"owner");if(!n?.restaurant_id)throw new v(401,"signed_out","Please sign in.");return n.restaurant_id}async function xe(e,t){if(!await rt(e,t,"hq"))throw new v(401,"signed_out","Please sign in.")}async function ho(e,t){return!!(await rt(e,t,"owner")??await rt(e,t,"hq"))}var mo=async(e,t,n,o)=>{let a=o?t.headers.get("CF-Connecting-IP")??"local":"*";return re(ct(e),`limit:${n}:${a}`)};async function ne(e,t,n,o){let a=Date.now(),s=await t.DB.prepare(`INSERT INTO rate_limits (key, count, reset_at) VALUES (?1, 1, ?2)
     ON CONFLICT (key) DO UPDATE SET
       count = CASE WHEN reset_at <= ?3 THEN 1 ELSE count + 1 END,
       reset_at = CASE WHEN reset_at <= ?3 THEN ?2 ELSE reset_at END
     RETURNING count, reset_at`).bind(await mo(t,e,n,o.perIp!==!1),a+o.windowMin*6e4,a).first();if(s&&s.count>o.max){let r=Math.max(1,Math.ceil((s.reset_at-a)/6e4));throw new v(429,"too_many",`${o.message} Try again in ${r} minute${r===1?"":"s"}.`)}}async function ht(e,t,n){await t.DB.prepare("DELETE FROM rate_limits WHERE key = ?").bind(await mo(t,e,n,!0)).run()}var Ft=["enable_dine_in","enable_takeaway","enable_delivery","enable_whatsapp_order","enable_coupons_upi","enable_allergen_filter","enable_auto_reset"],Wt=["milk","nuts","gluten"];function ie(e){let t=new Date(e+198e5).toISOString();return{date:t.slice(0,10),time:t.slice(11,16)}}function pe(e,t){return e.plan_status==="pending"||e.plan_status==="overdue"?e.plan_status:e.plan_expiry&&e.plan_expiry<ie(t).date?"expired":null}function we(e,t){let n=ie(t);return e<=n.time?n.date:ie(t-864e5).date}function _o(e,t){if(t<e.min_order)return 0;let n=e.discount_type==="percent"?Math.round(t*e.discount_value/100):e.discount_value;return Math.min(n,t)}function be(e){return"\u20B9"+e.toLocaleString("en-IN")}var fo="-".repeat(32);function go(e){let t=e.type==="dine_in"?`Dine-In (Table ${e.table})`:e.type==="takeaway"?"Takeaway":"Delivery";return[`*NEW ORDER \u2014 ${e.restaurantName.toUpperCase()}*`,`Order Type: ${t}`,...e.name?[`Name: ${e.name}`]:[],...e.phone?[`Phone: ${e.phone}`]:[],...e.address?[`Address: ${e.address}`]:[],fo,...e.lines.map(n=>`${n.qty}x ${n.name} \u2014 ${be(n.qty*n.price)}`),fo,`Subtotal: ${be(e.subtotal)}`,...e.discount>0?[`Coupon (${e.couponCode}): -${be(e.discount)}`]:[],`*Total Payable: ${be(e.total)}*`,...e.note?[`Note: ${e.note}`]:[],`Order Ref: ${e.ref}`].join(`
`)}function $o(e){return e.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/&/g," and ").replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48).replace(/-+$/,"")||"restaurant"}function mt(e){let t=e.replace(/\D/g,"").replace(/^00/,"");return t.length===11&&t.startsWith("0")&&(t=t.slice(1)),t.length===10&&(t="91"+t),t.startsWith("91")&&t.length!==12?null:t.length>=10&&t.length<=15?t:null}function bo(e){return e.length<6||e.length>64?"Use a PIN or password of 6 to 64 characters.":/^(.)\1*$/.test(e)||"01234567890123456789 09876543210987654321".includes(e)||/^(..)\1+$/.test(e)||/^(...)\1$/.test(e)?"That PIN is too easy to guess. Avoid repeats and runs like 123456.":null}var $a=864e5;async function De(e,t){t.enable_auto_reset===1&&(t.last_reset_date??"")<we(t.auto_reset_time,Date.now())&&await ba(e,t.id)}async function ba(e,t){let n=Date.now(),o=ie(n),a=ie(n-$a).date,s="CASE WHEN auto_reset_time <= ?1 THEN ?2 ELSE ?3 END",r=`enable_auto_reset = 1 AND COALESCE(last_reset_date, '') < ${s}`,i=t?" AND id = ?4":"",u=t?[o.time,o.date,a,t]:[o.time,o.date,a];await e.DB.batch([e.DB.prepare(`UPDATE dishes SET is_sold_out = 0
       WHERE is_sold_out = 1 AND restaurant_id IN (SELECT id FROM restaurants WHERE ${r}${i})`).bind(...u),e.DB.prepare(`UPDATE restaurants SET last_reset_date = ${s} WHERE ${r}${i}`).bind(...u)])}var Ne=e=>({id:e.id,category:e.category,name:e.name,description:e.description??"",price:e.price,calories:e.calories,is_veg:e.is_veg===1,allergens:e.allergens?e.allergens.split(","):[],promo_tag:e.promo_tag??"",is_sold_out:e.is_sold_out===1});async function wo(e,t){let n=await M(e),o=A(n,"slug","Restaurant ID",60,!0).toLowerCase(),a=typeof n.pin=="string"?n.pin.trim():"";if(!a)throw S("Enter your PIN.","pin");let s="Too many wrong tries.";await ne(e,t,`owner:${o}`,{max:5,windowMin:15,message:s}),await ne(e,t,`owner-all:${o}`,{max:50,windowMin:60,perIp:!1,message:s});let r=await t.DB.prepare("SELECT id, owner_pin_hash FROM restaurants WHERE slug = ?").bind(o).first(),i=r?await uo(t,a,r.owner_pin_hash):(await ut(t,a),!1);if(!r||!i)throw new v(401,"wrong_login","That restaurant ID and PIN don't match.");return await ht(e,t,`owner:${o}`),C({ok:!0},{headers:await pt(e,t,"owner",r.id)})}var yo=async(e,t)=>C({ok:!0},{headers:await dt(e,t,"owner")});async function Le(e,t){let n=await $e(e,t),o=await t.DB.prepare("SELECT * FROM restaurants WHERE id = ?").bind(n).first();if(!o)throw new v(401,"signed_out","Please sign in.");return await De(t,o),o}var Eo=e=>({id:e.id,code:e.code,discount_type:e.discount_type,discount_value:e.discount_value,min_order:e.min_order,is_active:e.is_active===1});async function qt(e,t){let n=await Le(e,t),[o,a]=await t.DB.batch([t.DB.prepare("SELECT * FROM dishes WHERE restaurant_id = ? ORDER BY sort_order, rowid").bind(n.id),t.DB.prepare("SELECT * FROM coupons WHERE restaurant_id = ? ORDER BY code").bind(n.id)]);return C({restaurant:{name:n.name,slug:n.slug,whatsapp_number:n.whatsapp_number,wifi_note:n.wifi_note??"",auto_reset_time:n.auto_reset_time,upi_id:n.upi_id??"",upi_note:n.upi_note??"",item_limit:n.item_limit,plan_expiry:n.plan_expiry,lock_reason:pe(n,Date.now())},features:{whatsapp_order:n.enable_whatsapp_order===1,coupons_upi:n.enable_coupons_upi===1,auto_reset:n.enable_auto_reset===1},dishes:o.results.map(Ne),coupons:a.results.map(Eo)})}function vo(e){let t=o=>Object.hasOwn(e,o),n=[];if(t("name")&&n.push(["name",A(e,"name","Dish name",80,!0)]),t("category")&&n.push(["category",A(e,"category","Category",40,!0)]),t("price")&&n.push(["price",te(e,"price","Price",0,1e5)]),t("description")&&n.push(["description",A(e,"description","Description",160)||null]),t("calories")&&n.push(["calories",e.calories===""?0:te(e,"calories","Calories",0,5e3)]),t("is_veg")&&n.push(["is_veg",ge(e,"is_veg")]),t("is_sold_out")&&n.push(["is_sold_out",ge(e,"is_sold_out")]),t("promo_tag")&&n.push(["promo_tag",A(e,"promo_tag","Label",20)||null]),t("allergens")){let o=Array.isArray(e.allergens)?e.allergens:[];if(o.some(a=>!Wt.includes(a)))throw S("Unknown allergen.","allergens");n.push(["allergens",Wt.filter(a=>o.includes(a)).join(",")])}return n}var To=async(e,t,n)=>{let o=await e.DB.prepare("SELECT * FROM dishes WHERE id = ? AND restaurant_id = ?").bind(n,t).first();if(!o)throw new v(404,"not_found","That dish isn't on your menu any more.");return Ne(o)};async function ko(e,t){let n=await Le(e,t),o=await M(e),a=vo({name:"",category:"",price:null,is_veg:!0,...o}),s=crypto.randomUUID();if(!(await t.DB.prepare(`INSERT INTO dishes (id, restaurant_id, sort_order, ${a.map(([i])=>i).join(", ")})
     SELECT ?, ?, (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM dishes WHERE restaurant_id = ?),
       ${a.map(()=>"?").join(", ")}
     WHERE (SELECT COUNT(*) FROM dishes WHERE restaurant_id = ?) < ?`).bind(s,n.id,n.id,...a.map(([,i])=>i),n.id,n.item_limit).run()).meta.changes)throw new v(409,"item_limit",`Your plan allows ${n.item_limit} dishes. Remove one, or ask for a bigger plan.`);return C({dish:await To(t,n.id,s)},{status:201})}async function Ro(e,t,n){let o=await Le(e,t),a=vo(await M(e));if(!a.length)throw S("Nothing to change.");return await t.DB.prepare(`UPDATE dishes SET ${a.map(([s])=>`${s} = ?`).join(", ")} WHERE id = ? AND restaurant_id = ?`).bind(...a.map(([,s])=>s),n,o.id).run(),C({dish:await To(t,o.id,n)})}async function So(e,t,n){let o=await $e(e,t);if(!(await t.DB.prepare("DELETE FROM dishes WHERE id = ? AND restaurant_id = ?").bind(n,o).run()).meta.changes)throw new v(404,"not_found","That dish isn't on your menu any more.");return C({ok:!0})}async function Co(e,t){let n=await $e(e,t),o=await M(e),a=te(o,"percent","Percentage",-90,200);if(a===0)throw S("Enter a percentage other than 0.","percent");let s=te(o,"round_to","Rounding",5,10);if(s!==5&&s!==10)throw S("Round to \u20B95 or \u20B910.","round_to");let r="CAST(?1 AS INTEGER)",u=`MAX(${r}, ((price * (100 + CAST(?2 AS INTEGER)) * 2 + 100 * ${r}) / (200 * ${r})) * ${r})`,d="restaurant_id = ?3 AND price > 0";if(o.preview){let m=await t.DB.prepare(`SELECT id, name, price AS old_price, ${u} AS new_price FROM dishes WHERE ${d} ORDER BY sort_order, rowid`).bind(s,a,n).all();return C({changes:m.results})}let l=await t.DB.prepare(`UPDATE dishes SET price = ${u} WHERE ${d}`).bind(s,a,n).run();return C({updated:l.meta.changes})}async function Ao(e,t){let n=await Le(e,t),o=await M(e),a=[],s=r=>Object.hasOwn(o,r);if(s("whatsapp_number")){let r=mt(A(o,"whatsapp_number","WhatsApp number",24,!0));if(!r)throw S("Enter the number with its country code, like 91 98XXX XXXXX.","whatsapp_number");a.push(["whatsapp_number",r])}if(s("wifi_note")&&a.push(["wifi_note",A(o,"wifi_note","Wi-Fi note",120)||null]),s("auto_reset_time")){if(!n.enable_auto_reset)throw new v(403,"switched_off","The daily reset isn't part of your plan.");let r=zt(o);a.push(["auto_reset_time",r],["last_reset_date",we(r,Date.now())])}if(s("upi_id")||s("upi_note")){if(!n.enable_coupons_upi)throw new v(403,"switched_off","UPI details aren't part of your plan.");s("upi_id")&&a.push(["upi_id",Gt(o)]),s("upi_note")&&a.push(["upi_note",A(o,"upi_note","UPI note",120)||null])}if(!a.length)throw S("Nothing to change.");return await t.DB.prepare(`UPDATE restaurants SET ${a.map(([r])=>`${r} = ?`).join(", ")} WHERE id = ?`).bind(...a.map(([,r])=>r),n.id).run(),qt(e,t)}function zt(e){let t=A(e,"auto_reset_time","Reset time",5,!0);if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(t))throw S("Enter a time like 06:00.","auto_reset_time");return t}function Gt(e){let t=A(e,"upi_id","UPI ID",100);if(t&&!/^[\w.-]{2,}@[a-z][a-z0-9.-]+$/i.test(t))throw S("A UPI ID looks like name@bank.","upi_id");return t||null}async function Xt(e,t){let n=await Le(e,t);if(!n.enable_coupons_upi)throw new v(403,"switched_off","Coupons aren't part of your plan.");return n.id}async function xo(e,t){let n=await Xt(e,t),o=await M(e),a=A(o,"code","Coupon code",20,!0).toUpperCase();if(!/^[A-Z0-9]{3,20}$/.test(a))throw S("Use 3 to 20 letters and numbers, with no spaces.","code");let s=o.discount_type==="percent"?"percent":"flat",r=te(o,"discount_value","Discount",1,s==="percent"?100:1e5),i=o.min_order===void 0||o.min_order===""?0:te(o,"min_order","Minimum order",0,1e5),u={id:crypto.randomUUID(),restaurant_id:n,code:a,discount_type:s,discount_value:r,min_order:i,is_active:1};if(!(await t.DB.prepare(`INSERT INTO coupons (id, restaurant_id, code, discount_type, discount_value, min_order)
     VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT (restaurant_id, code) DO NOTHING`).bind(u.id,n,a,s,r,i).run()).meta.changes)throw new v(409,"exists",`You already have a coupon called ${a}.`,{field:"code"});return C({coupon:Eo(u)},{status:201})}async function Do(e,t,n){let o=await Xt(e,t),a=await M(e);if(!(await t.DB.prepare("UPDATE coupons SET is_active = ? WHERE id = ? AND restaurant_id = ?").bind(ge(a,"is_active"),n,o).run()).meta.changes)throw new v(404,"not_found","That coupon no longer exists.");return C({ok:!0})}async function No(e,t,n){let o=await Xt(e,t);if(!(await t.DB.prepare("DELETE FROM coupons WHERE id = ? AND restaurant_id = ?").bind(n,o).run()).meta.changes)throw new v(404,"not_found","That coupon no longer exists.");return C({ok:!0})}async function Lo(e,t){let n=await $e(e,t),o=await t.DB.prepare("SELECT * FROM orders WHERE restaurant_id = ? AND created_at > ? ORDER BY created_at DESC LIMIT 100").bind(n,Date.now()-2*864e5).all();return C({orders:o.results.map(({items_json:a,restaurant_id:s,...r})=>({...r,lines:JSON.parse(a)}))})}async function Oo(e,t,n){let o=await $e(e,t),a=(await M(e)).status==="done"?"done":"new";if(!(await t.DB.prepare("UPDATE orders SET status = ? WHERE id = ? AND restaurant_id = ?").bind(a,n,o).run()).meta.changes)throw new v(404,"not_found","That order no longer exists.");return C({ok:!0})}async function Po(e,t){let n=await M(e),o=typeof n.password=="string"?n.password:"";if(!o)throw S("Enter the HQ password.","password");let a="Too many wrong tries.";if(await ne(e,t,"hq",{max:5,windowMin:15,message:a}),await ne(e,t,"hq-all",{max:100,windowMin:60,perIp:!1,message:a}),!await po(t,o))throw new v(401,"wrong_login","That password isn't right.");return await ht(e,t,"hq"),C({ok:!0},{headers:await pt(e,t,"hq",null)})}var Mo=async(e,t)=>C({ok:!0},{headers:await dt(e,t,"hq")});function Io(e){let{owner_pin_hash:t,billing_event_at:n,last_reset_date:o,...a}=e,s=Object.fromEntries(Ft.map(r=>[r,e[r]===1]));return{...a,...s,categories:e.categories?.split("")??[],lock_reason:pe(e,Date.now())}}var Uo=`SELECT r.*, (SELECT COUNT(*) FROM dishes d WHERE d.restaurant_id = r.id) AS dish_count,
  (SELECT GROUP_CONCAT(category, char(31)) FROM (SELECT DISTINCT category FROM dishes d WHERE d.restaurant_id = r.id)) AS categories
  FROM restaurants r`;async function jt(e,t){let n=await e.DB.prepare(`${Uo} WHERE r.id = ?`).bind(t).first();if(!n)throw new v(404,"not_found","That restaurant no longer exists.");return Io(n)}async function Bo(e,t){await xe(e,t);let n=await t.DB.prepare(`${Uo} ORDER BY r.name COLLATE NOCASE`).all();return C({base_url:(t.PUBLIC_BASE_URL||new URL(e.url).origin).replace(/\/+$/,""),restaurants:n.results.map(Io)})}async function Ho(e,t,n){let o={},a=d=>Object.hasOwn(t,d);if((!n||a("name"))&&(o.name=A(t,"name","Restaurant name",60,!0)),a("city")&&(o.city=A(t,"city","City",40)||null),a("owner_name")&&(o.owner_name=A(t,"owner_name","Owner name",60)||null),!n||a("whatsapp_number")){let d=A(t,"whatsapp_number","WhatsApp number",24,!0),l=mt(d);if(!l)throw S("Enter the number with its country code, like 91 98XXX XXXXX.","whatsapp_number");o.whatsapp_number=l}let s=typeof t.owner_pin=="string"?t.owner_pin.trim():"";if(!n||s){let d=bo(s);if(d)throw S(d,"owner_pin");o.owner_pin_hash=await ut(e,s)}if(a("plan_status")){if(!["paid","pending","overdue"].includes(String(t.plan_status)))throw S("Choose Paid, Pending or Overdue.","plan_status");o.plan_status=String(t.plan_status)}if(a("plan_expiry")){let d=A(t,"plan_expiry","Plan expiry date",10),l=new Date(d+"T00:00:00Z");if(d&&(!/^\d{4}-\d\d-\d\d$/.test(d)||isNaN(+l)||l.toISOString().slice(0,10)!==d))throw S("Enter a real date.","plan_expiry");o.plan_expiry=d||null}if(a("item_limit")&&(o.item_limit=te(t,"item_limit","Item limit",1,500)),a("wifi_note")&&(o.wifi_note=A(t,"wifi_note","Wi-Fi note",120)||null),a("upi_id")&&(o.upi_id=Gt(t)),a("upi_note")&&(o.upi_note=A(t,"upi_note","UPI note",120)||null),a("razorpay_subscription_id")){let d=A(t,"razorpay_subscription_id","Razorpay subscription ID",40);if(d&&!/^sub_\w+$/.test(d))throw S("A Razorpay subscription ID starts with sub_.","razorpay_subscription_id");o.razorpay_subscription_id=d||null}for(let d of Ft)a(d)&&(o[d]=ge(t,d));let r=(d,l)=>Number(o[d]??n?.[d]??l),i=r("enable_dine_in",1)||r("enable_takeaway",1)||r("enable_delivery",0);if(r("enable_whatsapp_order",1)&&!i)throw S("WhatsApp ordering needs at least one of Dine-in, Takeaway or Delivery switched on.","enable_whatsapp_order");let u=o.enable_auto_reset===1&&n?.enable_auto_reset!==1;if(!n||a("auto_reset_time")||u){let d=a("auto_reset_time")?zt(t):n?.auto_reset_time??"06:00";(d!==n?.auto_reset_time||u)&&(o.auto_reset_time=d,o.last_reset_date=we(d,Date.now()))}return o}var Vt=(e,t)=>e instanceof Error&&/UNIQUE/i.test(e.message)&&e.message.includes(t);async function Fo(e,t){await xe(e,t);let n=await Ho(t,await M(e),null),o=crypto.randomUUID(),a=$o(String(n.name));for(let s=1;s<=50;s++){let r={id:o,slug:s===1?a:`${a}-${s}`,...n};try{return await t.DB.prepare(`INSERT INTO restaurants (${Object.keys(r).join(", ")}) VALUES (${Object.keys(r).map(()=>"?").join(", ")})`).bind(...Object.values(r)).run(),C({restaurant:await jt(t,o)},{status:201})}catch(i){if(Vt(i,"razorpay"))throw S("Another restaurant already uses that subscription ID.","razorpay_subscription_id");if(!Vt(i,"slug"))throw i}}throw S("Too many restaurants share that name. Add the area to the name.","name")}async function Wo(e,t,n){await xe(e,t);let o=await t.DB.prepare("SELECT * FROM restaurants WHERE id = ?").bind(n).first();if(!o)throw new v(404,"not_found","That restaurant no longer exists.");let a=await Ho(t,await M(e),o);if(!Object.keys(a).length)return C({restaurant:await jt(t,n)});let s=[t.DB.prepare(`UPDATE restaurants SET ${Object.keys(a).map(r=>`${r} = ?`).join(", ")} WHERE id = ?`).bind(...Object.values(a),n)];a.owner_pin_hash&&s.push(t.DB.prepare("DELETE FROM sessions WHERE restaurant_id = ?").bind(n));try{await t.DB.batch(s)}catch(r){throw Vt(r,"razorpay")?S("Another restaurant already uses that subscription ID.","razorpay_subscription_id"):r}return C({restaurant:await jt(t,n)})}async function qo(e,t,n){await xe(e,t);let o=await M(e);if(!(await t.DB.prepare("DELETE FROM restaurants WHERE id = ? AND slug = ?").bind(n,String(o.confirm??"")).run()).meta.changes)throw S("Type the restaurant's link name exactly to delete it.","confirm");return C({ok:!0})}var Go=async(e,t)=>(await e.DB.prepare("SELECT * FROM dishes WHERE restaurant_id = ? ORDER BY sort_order, rowid").bind(t).all()).results;async function Xo(e,t){let n=await e.DB.prepare("SELECT * FROM restaurants WHERE slug = ?").bind(t).first();if(!n)throw new v(404,"not_found","There's no menu at this link.");return n}async function jo(e,t,n){let o=await Xo(t,n);!(e.headers.has("X-Menu-Refresh")||e.headers.has("X-Menu-Preview"))&&!await ho(e,t)&&await t.DB.prepare("UPDATE restaurants SET scan_count = scan_count + 1 WHERE id = ?").bind(o.id).run();let s={name:o.name,slug:o.slug,city:o.city??""};if(pe(o,Date.now()))return C({locked:!0,restaurant:s});await De(t,o);let r=o.enable_coupons_upi&&(o.upi_id||o.upi_note);return C({locked:!1,restaurant:s,features:{dine_in:o.enable_dine_in===1,takeaway:o.enable_takeaway===1,delivery:o.enable_delivery===1,whatsapp_order:o.enable_whatsapp_order===1,coupons_upi:o.enable_coupons_upi===1,allergen_filter:o.enable_allergen_filter===1},upi:r?{id:o.upi_id??"",note:o.upi_note??""}:null,dishes:(await Go(t,o.id)).map(Ne)})}async function Vo(e,t,n){let o=await Xo(t,A(n,"slug","Restaurant",60,!0));if(pe(o,Date.now()))throw new v(423,"locked","This menu is paused. Please contact restaurant staff.");if(!o.enable_whatsapp_order)throw new v(403,"ordering_off","This restaurant takes orders at the table, not from the menu.");await De(t,o);let a=Array.isArray(n.items)?n.items:[];if(a.length===0)throw S("Your order is empty.","items");if(a.length>60)throw S("That's too many different dishes for one order.","items");let s=new Map((await Go(t,o.id)).map(f=>[f.id,f])),r=new Set,i=[],u=[];for(let f of a){let g=String(f?.id??""),$=f?.qty;if(r.has(g))throw S("A dish is listed twice.","items");if(r.add(g),typeof $!="number"||!Number.isInteger($)||$<1||$>50)throw S("Order between 1 and 50 of each dish.","items");let b=s.get(g);if(!b||b.is_sold_out){i.push(g);continue}u.push({name:b.name,qty:$,price:b.price})}if(i.length)throw new v(409,"unavailable","Something in your order just sold out. We've updated the menu.",{unavailable:i});let d=u.reduce((f,g)=>f+g.qty*g.price,0),l=0,m=null,p=null,h=A(n,"coupon","Coupon code",24).toUpperCase();if(h&&o.enable_coupons_upi){await ne(e,t,`coupon:${o.id}`,{max:120,windowMin:10,message:"Too many coupon tries from this connection."});let f=await t.DB.prepare("SELECT * FROM coupons WHERE restaurant_id = ? AND code = ? AND is_active = 1").bind(o.id,h).first();f?d<f.min_order?p=`${h} works on orders of ${be(f.min_order)} or more.`:(l=_o(f,d),m=h):p="That code isn't valid here."}return{restaurant:o,lines:u,subtotal:d,discount:l,couponCode:m,couponProblem:p}}async function Yo(e,t){let n=await Vo(e,t,await M(e));return C({subtotal:n.subtotal,discount:n.discount,total:n.subtotal-n.discount,coupon:n.couponCode,coupon_problem:n.couponProblem})}var zo="ABCDEFGHJKMNPQRSTUVWXYZ23456789",Ea=()=>[...crypto.getRandomValues(new Uint8Array(4))].map(e=>zo[e%zo.length]).join("");async function Ko(e,t){let n=await M(e),o=await Vo(e,t,n),a=o.restaurant,s=String(n.order_type??""),r={dine_in:a.enable_dine_in,takeaway:a.enable_takeaway,delivery:a.enable_delivery};if(!Object.hasOwn(r,s)||!r[s])throw S("Choose how you'd like your order.","order_type");let i=s!=="dine_in",u=i?"":A(n,"table","Table number",12,!0),d=i?A(n,"name","Your name",60,!0):"",l=i?A(n,"phone","Your phone number",20,!0):"",m=l.replace(/\D/g,"").length;if(i&&(m<10||m>13||!/^\+?[\d\s()-]+$/.test(l)))throw S("Enter a phone number with at least 10 digits.","phone");let p=s==="delivery"?A(n,"address","Delivery address",240,!0):"";if(s==="delivery"&&p.length<10)throw S("Enter the full address, with house number and area.","address");let h=A(n,"note","Note",200);if(n.coupon&&o.couponProblem)throw new v(409,"coupon",o.couponProblem,{field:"coupon"});let f=o.subtotal-o.discount;if(n.expected_total!==f)throw new v(409,"price_changed","Prices changed while you were ordering. Please check the new total.");await ne(e,t,`order:${a.id}`,{max:60,windowMin:10,message:"Too many orders from this connection."});let g=Ea();await t.DB.prepare(`INSERT INTO orders (id, restaurant_id, ref, order_type, table_no, customer_name, customer_phone,
       customer_address, note, items_json, subtotal, discount, coupon_code, total, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(crypto.randomUUID(),a.id,g,s,u||null,d||null,l||null,p||null,h||null,JSON.stringify(o.lines),o.subtotal,o.discount,o.couponCode,f,Date.now()).run();let $=go({restaurantName:a.name,type:s,table:u,name:d,phone:l,address:p,note:h,ref:g,total:f,lines:o.lines,subtotal:o.subtotal,discount:o.discount,couponCode:o.couponCode});return C({ref:g,total:f,message:$,whatsapp_url:`https://wa.me/${a.whatsapp_number}?text=${encodeURIComponent($)}`},{status:201})}async function Zo(e,t){if(!t.RAZORPAY_WEBHOOK_SECRET)throw new v(503,"not_configured","RAZORPAY_WEBHOOK_SECRET is not set.");let n=await e.text(),o=e.headers.get("X-Razorpay-Signature")??"";if(!lt(await re(t.RAZORPAY_WEBHOOK_SECRET,n),o))throw new v(401,"bad_signature","The signature doesn't match.");let a;try{a=JSON.parse(n)}catch{throw new v(400,"invalid","The body isn't JSON.")}let s=a.payload?.subscription?.entity,r={"subscription.charged":"paid","subscription.pending":"pending","subscription.halted":"overdue"}[a.event??""];if(!s?.id||!r)return C({ok:!0,ignored:!0});let i=e.headers.get("X-Razorpay-Event-Id")??await re("event",n);if(await t.DB.prepare("SELECT 1 FROM webhook_events WHERE id = ?").bind(i).first())return C({ok:!0,duplicate:!0});let u=a.created_at??Math.floor(Date.now()/1e3),d=r==="paid"&&s.current_end?ie(s.current_end*1e3).date:null,[l]=await t.DB.batch([t.DB.prepare(`UPDATE restaurants SET
         plan_status = CASE WHEN COALESCE(billing_event_at, 0) <= ?1 THEN ?2 ELSE plan_status END,
         plan_expiry = CASE WHEN ?3 IS NOT NULL AND ?3 > COALESCE(plan_expiry, '') THEN ?3 ELSE plan_expiry END,
         billing_event_at = MAX(COALESCE(billing_event_at, 0), ?1)
       WHERE razorpay_subscription_id = ?4`).bind(u,r,d,s.id),t.DB.prepare("INSERT OR IGNORE INTO webhook_events (id, received_at) VALUES (?, ?)").bind(i,Date.now())]);return C({ok:!0,matched:l.meta.changes>0})}var Ta=[["GET",/^\/api\/public\/menu\/([a-z0-9-]+)$/,jo],["POST",/^\/api\/public\/quote$/,Yo],["POST",/^\/api\/public\/orders$/,Ko],["POST",/^\/api\/owner\/login$/,wo],["POST",/^\/api\/owner\/logout$/,yo],["GET",/^\/api\/owner\/me$/,qt],["PUT",/^\/api\/owner\/settings$/,Ao],["POST",/^\/api\/owner\/dishes$/,ko],["POST",/^\/api\/owner\/dishes\/bulk-price$/,Co],["PUT",/^\/api\/owner\/dishes\/([\w-]+)$/,Ro],["DELETE",/^\/api\/owner\/dishes\/([\w-]+)$/,So],["POST",/^\/api\/owner\/coupons$/,xo],["PUT",/^\/api\/owner\/coupons\/([\w-]+)$/,Do],["DELETE",/^\/api\/owner\/coupons\/([\w-]+)$/,No],["GET",/^\/api\/owner\/orders$/,Lo],["PUT",/^\/api\/owner\/orders\/([\w-]+)$/,Oo],["POST",/^\/api\/hq\/login$/,Po],["POST",/^\/api\/hq\/logout$/,Mo],["GET",/^\/api\/hq\/restaurants$/,Bo],["POST",/^\/api\/hq\/restaurants$/,Fo],["PUT",/^\/api\/hq\/restaurants\/([\w-]+)$/,Wo],["DELETE",/^\/api\/hq\/restaurants\/([\w-]+)$/,qo],["POST",/^\/api\/webhooks\/razorpay$/,Zo]];function ka(e){let t=e.headers.get("Origin");if(e.method!=="GET"&&t&&t!==new URL(e.url).origin)throw new v(403,"cross_site","That request came from another site.")}async function Qo(e,t){try{ka(e);let n=new URL(e.url).pathname,o=Ta.filter(([,s])=>s.test(n)),a=o.find(([s])=>s===e.method);if(a)return await a[2](e,t,a[1].exec(n)?.[1]??"");throw o.length?new v(405,"method","That method isn't allowed here."):new v(404,"not_found","There's nothing at this address.")}catch(n){return n instanceof v?C({error:{code:n.code,message:n.message,...n.extra}},{status:n.status}):(console.error(n),C({error:{code:"server",message:"Something went wrong on our side. Please try again."}},{status:500}))}}function Jo(e){let t=(o,a)=>{let s=e.prepare(o);try{s.bind(a);let r=[];for(;s.step();)r.push(s.getAsObject());return{results:r,meta:{changes:e.getRowsModified()}}}finally{s.free()}},n=(o,a=[])=>({bind:(...s)=>n(o,s),run:async()=>t(o,a),all:async()=>t(o,a),first:async()=>t(o,a).results[0]??null,now:()=>t(o,a)});return{prepare:o=>n(o),async batch(o){e.run("BEGIN");try{let a=o.map(s=>s.now());return e.run("COMMIT"),a}catch(a){throw e.run("ROLLBACK"),a}}}}var ft="demo-hq-password",Yt="482915";async function Ra(){let e=await globalThis.initSqlJs(),t=new e.Database;t.run("PRAGMA foreign_keys = ON"),t.run(Zt);let n={DB:Jo(t),APP_SECRET:[...crypto.getRandomValues(new Uint8Array(24))].join("-"),HQ_PASSWORD:ft,PUBLIC_BASE_URL:"https://menu.example.com"},o=h=>(f,g)=>(ro(h),Qo(new Request("https://menu.example.com"+f,g),n)),a=Promise.resolve(),s=h=>(f,g)=>a=a.catch(()=>{}).then(()=>o(h)(f,g)),r=s("staff"),i=async(h,f,g,$)=>{let b=await r(g,{method:f,headers:{"Content-Type":"application/json"},body:$&&JSON.stringify($)}),_=await b.json();if(!b.ok)throw new Error(_.error.message);return _};await i("hq","POST","/api/hq/login",{password:ft});let u=await ao(i,()=>Yt),{slug:d}=u[0],{dishes:l}=await i("","GET",`/api/public/menu/${d}`),m=(h,f)=>({id:l.find(g=>g.name===h).id,qty:f}),p=async(h,f)=>{let g=await i("","POST","/api/public/quote",{slug:d,items:f.items,coupon:f.coupon}),{ref:$}=await i("","POST","/api/public/orders",{slug:d,expected_total:g.total,...f});t.run("UPDATE orders SET created_at = created_at - ? WHERE ref = ?",[h*6e4,$])};return await p(31,{order_type:"dine_in",table:"2",items:[m("Dal makhani",1),m("Jeera rice",1)]}),t.run("UPDATE orders SET status = 'done'"),await p(9,{order_type:"dine_in",table:"7",items:[m("Paneer tikka",2),m("Butter chicken",1),m("Butter naan",4)],coupon:"WELCOME50",note:"One naan without butter"}),await p(3,{order_type:"takeaway",name:"Asha (sample)",phone:"55000 00001",items:[m("Laal maas",1),m("Missi roti",3)]}),await i("hq","POST","/api/hq/logout",{}),{inTurn:s,samples:u}}function Sa({inTurn:e,samples:t}){let[n,o]=E({role:"customer",slug:t[0].slug}),[a,s]=E(null);L(()=>{let m=p=>{let h=p.target.closest?.("a[href^='#menu-']")?.getAttribute("href").slice(6);h&&(p.preventDefault(),s({slug:h,from:n.role}),scrollTo(0,0))};return document.addEventListener("click",m),()=>document.removeEventListener("click",m)},[n]);let r=(m,p)=>e("staff")(m,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)}),i=async()=>{let[m,p]=n.role==="owner"?["/api/owner/login",{slug:n.slug,pin:Yt}]:["/api/hq/login",{password:ft}];await r(m,p),u({turn:(n.turn??0)+1})},u=m=>{m.slug&&m.slug!==n.slug&&r("/api/owner/logout",{}),s(null),o({...n,...m}),scrollTo(0,0)},d=a?.slug??n.slug;Jt(e(a||n.role!=="customer"?"staff":"customer"));let l=m=>`#menu-${m}`;return c`
    <div class="demo-bar no-print"><div>
      <div class="segments" role="radiogroup" aria-label="See the app as">
        ${[["customer","Customer"],["owner","Owner"],["hq","HQ admin"]].map(([m,p])=>c`
          <button type="button" role="radio" aria-checked=${String(!a&&n.role===m)} onClick=${()=>u({role:m})}>${p}</button>`)}
      </div>
      ${a?c`<p>This is how staff see the menu, so the visit isn't counted as a scan. <button type="button" class="link" onClick=${()=>s(null)}>Go back</button></p>`:n.role==="customer"?c`<div class="demo-pick">
            ${t.map(m=>c`<button type="button" class="pill" aria-pressed=${String(n.slug===m.slug)} onClick=${()=>u({slug:m.slug})}>${m.name.replace(" (Sample)","")}</button>`)}</div>`:n.role==="owner"?c`<p>The PIN is <b>${Yt}</b>. <button type="button" class="link" onClick=${i}>Sign in for me</button></p>`:c`<p>The password is <b>${ft}</b>. <button type="button" class="link" onClick=${i}>Sign in for me</button></p>`}
      <p class="small">Demo with made-up restaurants. Changes last until you reload, and no order goes to WhatsApp.</p>
    </div></div>
    ${a||n.role==="customer"?c`<${oo} key=${"m"+d+!!a} slug=${d} openWhatsApp=${()=>{}} demo="In the real app, WhatsApp now opens with this message ready to send. This demo stops here." />`:n.role==="owner"?c`<${so} key=${"owner"+n.slug+n.turn} slug=${n.slug} menuLink=${l} />`:c`<${Jn} key=${"hq"+n.turn} menuLink=${l} canExport=${!1} />`}`}Ra().then(e=>{document.getElementById("app").textContent="",At(c`<${Sa} ...${e} />`,document.getElementById("app"))},e=>{console.error(e),document.getElementById("app").innerHTML="<main class='page stopped'><h1>The demo didn't start</h1><p>Reload the page, or open it in another browser.</p></main>"});})();
