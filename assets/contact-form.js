(function install(document,window,fetch,FormData,AbortController,setTimeout,clearTimeout){
"use strict";
document.querySelectorAll("form#contact-form").forEach(form=>{
const button=form.querySelector("button[type=submit]"),status=form.querySelector(".form-status");
if(!button||!status||typeof fetch!=="function"||typeof FormData!=="function"||typeof AbortController!=="function")return;
let sending=false;const label=button.textContent;
const reset=()=>{sending=false;button.disabled=false;button.textContent=label;form.removeAttribute("aria-busy")};
form.addEventListener("submit",async event=>{
event.preventDefault();if(sending||!form.reportValidity())return;
sending=true;button.disabled=true;button.textContent="Sending…";status.textContent="Submitting your message…";form.setAttribute("aria-busy","true");
const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000);let navigating=false,diagnostic="Unexpected error";
try{
const payload=Object.fromEntries(new FormData(form).entries());
const endpoint=form.action.replace(/^https:\/\/formsubmit\.co\//,"https://formsubmit.co/ajax/");
delete payload._next;
payload._captcha="false";payload._url=window.location.origin+window.location.pathname;
diagnostic="Network or browser blocked request";
const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(payload),signal:controller.signal,credentials:"omit"});
diagnostic="Non-JSON response (HTTP "+response.status+")";
const data=await response.json();const msg=String(data?.message||"");
const accepted=response.ok&&(data?.success===true||data?.success==="true")&&!/\b(?:needs activation|not activated|activate your form|captcha required|captcha failed)\b/i.test(msg);
if(!accepted){const reason=/activat/i.test(msg)?"Activation required":/captcha/i.test(msg)?"CAPTCHA rejected":/spam/i.test(msg)?"Spam check rejected":/refer|origin|web server|domain/i.test(msg)?"Origin rejected":"Provider did not confirm";diagnostic=reason+" (HTTP "+response.status+")";throw Error("Rejected")}
status.textContent="Message submitted. Opening confirmation…";window.location.assign("/connect/thanks/");navigating=true;
}catch(error){if(error?.name==="AbortError")diagnostic="Request timed out";status.textContent="We couldn't confirm that your message was sent. Your details are still here. Please use the direct email link or try again later. ("+diagnostic+".)"}finally{clearTimeout(timer);if(!navigating)reset()}
});
window.addEventListener("pageshow",()=>{reset();status.textContent=""});
});
})(document,window,window.fetch?.bind(window),window.FormData,window.AbortController,window.setTimeout.bind(window),window.clearTimeout.bind(window));
