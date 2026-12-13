lucide.createIcons()
const el=id=>document.getElementById(id)
let service=0,copies=1,files=[]
const SHOP_UPI='kumargowhar5@oksbi'
const SHOP_NAME='PrintPop'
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
 pay.disabled=!files.length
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
 formats.innerText='Selected on this device only · not sent to the shop'
 tools.hidden=false
 preview.href=download.href='#'
 note.innerText='Demo only: this page does not upload your file or notify the shop. Verify payment with the shop before printing.'
 render()
}
drop.ondragover=e=>e.preventDefault()
drop.ondrop=e=>{e.preventDefault();if(e.dataTransfer.files.length){file.files=e.dataTransfer.files;file.dispatchEvent(new Event('change'))}}
function configureUPI(){alert('Shop UPI is configured for station payments.')}
function showQR(){
 const upi=SHOP_UPI
 heading.innerText='Station 01'
 if(!upi){message.innerText='Shop owner: set the shop UPI ID on this device first.';actions.replaceChildren();modal.showModal();return}
 message.innerHTML='Scan this station code to open the ordering page.';const box=document.createElement('div');box.id='stationqr';box.style.cssText='display:flex;justify-content:center;background:white;padding:12px';message.append(box);actions.replaceChildren();const q=()=>{if(window.QRCode)new QRCode(box,{text:location.href.split('?')[0],width:220,height:220})};setTimeout(q,80);modal.showModal()
}
function checkout(){
 if(!files.length){heading.innerText='Add a file first';message.innerText='Select the document or photo you want printed.';actions.replaceChildren();modal.showModal();return}
 const upi=SHOP_UPI
 if(!upi){heading.innerText='UPI not set up';message.innerText='Ask the shop owner to set their UPI ID on the kiosk.';actions.replaceChildren();modal.showModal();return}
 const amount=(Number(price.innerText.replace(/[^0-9.]/g,''))||0).toFixed(2),name=SHOP_NAME,txn='PP'+Date.now().toString(36).toUpperCase()
 const uri='upi://pay?pa='+encodeURIComponent(upi)+'&pn='+encodeURIComponent(name)+'&am='+amount+'&cu=INR&tn='+encodeURIComponent('PrintPop '+txn)
 heading.innerText='Pay ₹'+amount+' with UPI'
 message.innerHTML='<p>Scan to pay with a second device, or open your UPI app on this phone. This demo does not upload files or notify the shop. The owner must verify payment manually.</p><div id="upiqr" style="display:flex;justify-content:center;background:white;padding:12px"></div><p>Order reference '+txn+'</p>'
 actions.replaceChildren();const pay=document.createElement('a');pay.href=uri;pay.className='pay';pay.textContent='Open UPI app';actions.append(pay)
 const sent=document.createElement('button');sent.className='pay';sent.textContent='I paid — submit order';sent.style.marginTop='10px';sent.onclick=()=>{heading.innerText='Payment needs shop approval';message.innerText='Demo only. No order or file was sent to the shop. Reference '+txn+' · ₹'+amount+'. Show the payment confirmation and file to the shop owner, who must verify the transfer manually.';actions.replaceChildren();const copy=document.createElement('button');copy.textContent='Copy order reference';copy.onclick=()=>navigator.clipboard?.writeText(txn);actions.append(copy)};actions.append(sent);modal.showModal()
 const make=()=>{if(window.QRCode)new QRCode(document.getElementById('upiqr'),{text:uri,width:220,height:220})};setTimeout(make,50)
}
