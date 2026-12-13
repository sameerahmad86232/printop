lucide.createIcons()
const el=id=>document.getElementById(id)
let service=0,copies=1,files=[]
const names=['Documents','Photos','Photocopy']
function choose(n){
 service=n;files=[];window.printpopJob=null;tools.hidden=true
 file.value=''
 photoLabel.hidden=n!==1
 photo.selectedIndex=0
 paper.innerHTML=n===1?'<option value="4x6">4 × 6 in</option>':'<option>A4</option><option>A3</option><option>Letter</option>'
 file.accept=n?'image/jpeg,image/png':'application/pdf,image/jpeg,image/png'
 if(n===2)file.setAttribute('capture','environment');else file.removeAttribute('capture')
 uploadTitle.innerText=['Upload your file','Upload your photo','Capture your page'][n]
 prompt.innerHTML=n===2?'<u>Take a photo</u> of your page':'<u>Choose files</u> or drag and drop'
 formats.innerText=(n?'':'PDF, ')+'JPG, PNG · Up to 10 files · 20 MB total'
 document.querySelectorAll('.services button').forEach((b,i)=>b.classList.toggle('active',i===n))
 color.disabled=sides.disabled=n===1;color.selectedIndex=+(n===1);sides.selectedIndex=0
 copies=1;render()
}
function change(d){copies=Math.min(50,Math.max(1,copies+d));render()}
function render(){
 count.value=copies
 const rate=service===1?15:color.selectedIndex?10:2
 details.innerHTML=Object.entries({Service:names[service],'Paper size':service===1?'4 × 6 in':paper.value,'Color mode':color.value,'Print sides':sides.value,Copies:copies}).map(([k,v])=>'<div class="row">'+k+'<span>'+v+'</span></div>').join('')
 price.innerText='₹'+rate*copies*(paper.value==='A3'?2:1)
}
range.oninput=paper.onchange=color.onchange=sides.onchange=render
choose(0)
file.onchange=()=>{
 const selected=[...file.files];file.value=''
 if(!selected.length)return
 const total=selected.reduce((n,f)=>n+f.size,0)
 if(selected.length>10||total>20*1024*1024){prompt.innerText='Choose up to 10 files under 20 MB total.';return}
 prompt.innerText=selected.map(f=>f.name).join(', ')
 files=selected
 formats.innerText='Files selected · Preview is local demo only'
 tools.hidden=false
 preview.href=download.href='#'
 note.innerText='UPI payment opens your payment app. The shop owner must verify payment before printing.'
}
drop.ondragover=e=>e.preventDefault()
drop.ondrop=e=>{e.preventDefault();if(e.dataTransfer.files.length){file.files=e.dataTransfer.files;file.dispatchEvent(new Event('change'))}}
function configureUPI(){
 const current=localStorage.getItem('printpop_upi')||''
 const upi=prompt('Shop UPI ID (VPA), for example shop@upi',current)
 if(upi===null)return
 if(!/^[\\w.-]{2,256}@[\\w.-]{2,64}$/.test(upi.trim())){alert('Enter a valid UPI ID such as shop@upi');return}
 localStorage.setItem('printpop_upi',upi.trim())
 const name=prompt('Shop name shown in UPI app',localStorage.getItem('printpop_name')||'Print shop')
 if(name!==null)localStorage.setItem('printpop_name',name.trim().slice(0,50))
}
function showQR(){
 const upi=localStorage.getItem('printpop_upi')
 heading.innerText='Station 01'
 if(!upi){message.innerText='Shop owner: set the shop UPI ID on this device first.';actions.replaceChildren();modal.showModal();return}
 message.innerHTML='Scan this code to open PrintPop on your phone.'
 actions.replaceChildren();const link=document.createElement('a');link.href=location.href;link.textContent='Open print order page';actions.append(link);modal.showModal()
}
function checkout(){
 if(!files.length){heading.innerText='Add a file first';message.innerText='Select the document or photo you want printed.';actions.replaceChildren();modal.showModal();return}
 const upi=localStorage.getItem('printpop_upi')
 if(!upi){heading.innerText='UPI not set up';message.innerText='Ask the shop owner to set their UPI ID on the kiosk.';actions.replaceChildren();modal.showModal();return}
 const amount=(Number(price.innerText.replace(/[^0-9.]/g,''))||0).toFixed(2),name=localStorage.getItem('printpop_name')||'Print shop',txn='PP'+Date.now().toString(36).toUpperCase()
 const uri='upi://pay?pa='+encodeURIComponent(upi)+'&pn='+encodeURIComponent(name)+'&am='+amount+'&cu=INR&tn='+encodeURIComponent('PrintPop '+txn)
 heading.innerText='Pay ₹'+amount+' with UPI'
 message.innerHTML='<p>Open a UPI app and complete the payment. Then return here and submit the order. The shop owner must verify the payment manually.</p><div id="upiqr"></div><p>Order reference '+txn+'</p>'
 actions.replaceChildren();const pay=document.createElement('a');pay.href=uri;pay.className='pay';pay.textContent='Open UPI app';actions.append(pay)
 const sent=document.createElement('button');sent.className='pay';sent.textContent='I paid — submit order';sent.style.marginTop='10px';sent.onclick=()=>{heading.innerText='Payment needs shop approval';message.innerText='Order '+txn+' · ₹'+amount+'. Show this order reference and payment confirmation to the shop owner. This website cannot verify the transfer automatically.';actions.replaceChildren();const copy=document.createElement('button');copy.textContent='Copy order reference';copy.onclick=()=>navigator.clipboard?.writeText(txn);actions.append(copy)};actions.append(sent);modal.showModal()
 const make=()=>{if(window.QRCode)new QRCode(document.getElementById('upiqr'),{text:uri,width:220,height:220})};setTimeout(make,50)
}
