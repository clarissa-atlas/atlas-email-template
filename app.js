'use strict';
const form = document.getElementById('form');
const signature = document.getElementById('signature');
const status = document.getElementById('status');
const copy = document.getElementById('copy');
const fields = ['name','title','email','phone'];
const embeddedLogo = 'data:image/png;base64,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';
// Use a permanent, public image URL on HTTPS hosts (including GitHub Pages).
// The embedded source is retained for local testing and offline previews.
const logo = window.location.protocol === 'https:'
  ? new URL('atlas-logo.png', document.baseURI).href
  : embeddedLogo;
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read = () => Object.fromEntries(fields.map(id => [id, document.getElementById(id).value.trim()]));
function getSignature(values) {
 const name = values.name || 'Your Name';
 const title = values.title || 'Your Title';
 const email = values.email || 'name@atlasmotion.com';
 const phone = values.phone;
 const link = 'font-family:Arial,Helvetica,sans-serif;color:#000000;text-decoration:none;font-size:12px;line-height:15px;';
 const emailHref = 'mailto:' + encodeURIComponent(email).replace(/%40/g,'@');
 const tel = phone.replace(/[^+0-9]/g,'');
 return '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;color:#000000;font-size:12px;line-height:15px;"><tbody><tr>' +
 '<td valign="middle" style="vertical-align:middle;padding:0 18px 0 0;border-right:1px solid #A0A0A0;"><img src="'+logo+'" alt="Atlas" width="171" height="60" style="display:block;width:171px;height:60px;border:0;outline:none;text-decoration:none;"></td>' +
 '<td valign="middle" style="vertical-align:middle;padding:0 0 0 18px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:15px;color:#000000;">' +
 '<div style="font-weight:700;line-height:15px;font-size:12px;">'+esc(name)+'</div>' +
 '<div style="line-height:15px;">'+esc(title)+'</div>' +
 '<div style="line-height:15px;"><a href="'+esc(emailHref)+'" style="'+link+'">'+esc(email)+'</a>' +
 (phone ? '<span style="white-space:nowrap;">&nbsp;|&nbsp;'+(tel?'<a href="tel:'+esc(tel)+'" style="'+link+'">'+esc(phone)+'</a>':esc(phone))+'</span>' : '') + '</div>' +
 '<div style="line-height:15px;"><a href="https://atlasmotion.com" style="'+link+'text-decoration:underline;">www.atlasmotion.com</a></div>' +
 '</td></tr></tbody></table>';
}
function textSignature(v) {return [v.name,v.title,[v.email,v.phone].filter(Boolean).join(' | '),'www.atlasmotion.com'].filter(Boolean).join('\n')}
function render(){signature.innerHTML = getSignature(read());}
function feedback(msg,error=false){status.textContent=msg;status.classList.toggle('error',error);}
function selectSignature(){
 const selection = window.getSelection();
 const range = document.createRange();
 range.selectNodeContents(signature);
 selection.removeAllRanges();
 selection.addRange(range);
}
function legacyCopy(){
 selectSignature();
 let ok=false;
 try{ok=document.execCommand('copy');}catch(e){}
 if(ok)window.getSelection().removeAllRanges();
 return ok;
}
form.addEventListener('input',()=>{render();feedback('');});
form.addEventListener('reset',()=>setTimeout(()=>{render();feedback('');},0));
form.addEventListener('submit',async event=>{
 event.preventDefault();
 const v = read();
 if(!v.name || !v.title || !v.email){feedback('Please enter your name, title and email.',true);return;}
 const html = getSignature(v);
 const plain = textSignature(v);
 copy.disabled=true;
 try {
  if(!navigator.clipboard || !window.ClipboardItem) throw new Error('Clipboard unavailable');
  await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([html],{type:'text/html'}),'text/plain':new Blob([plain],{type:'text/plain'})})]);
  feedback('Signature copied. Paste it into Gmail.');
 } catch(e){
  if(legacyCopy())feedback('Signature copied. Paste it into Gmail.');
  else{selectSignature();feedback('The preview is selected. Press ⌘C or Ctrl+C to copy it.',true);}
 } finally {copy.disabled=false;}
});
render();
