lucide.createIcons()
const el=id=>document.getElementById(id)
let service=0,copies=1
const names=['Documents','Photos','Photocopy']
function choose(n){
 service=n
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
 formats.innerText='Demo only · Files are not uploaded or printed'
 tools.hidden=false
 preview.href=download.href='#'
 note.innerText='Demo preview only. Online orders and printing are not connected yet.'
}
drop.ondragover=e=>e.preventDefault()
drop.ondrop=e=>{e.preventDefault();if(e.dataTransfer.files.length){file.files=e.dataTransfer.files;file.dispatchEvent(new Event('change'))}}
function showQR(){
 const canvas=document.createElement('canvas');canvas.width=220;canvas.height=220
 const ctx=canvas.getContext('2d');ctx.fillStyle='#6741e9';ctx.fillRect(0,0,220,220);ctx.fillStyle='white';ctx.font='bold 18px Arial';ctx.textAlign='center';ctx.fillText('PrintPop',110,112);ctx.font='13px Arial';ctx.fillText('QR setup after deployment',110,138)
 heading.innerText='Station 01';message.replaceChildren(document.createTextNode('Deploy this site to create your station QR code.'));actions.replaceChildren()
 modal.showModal()
}
function checkout(){heading.innerText='Demo mode';message.innerText='Online checkout and printer service have not been connected yet.';actions.replaceChildren();modal.showModal()}
