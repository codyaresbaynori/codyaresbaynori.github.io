(function installContactForms(document,window,fetch,FormData,AbortController,setTimeout,clearTimeout){
  "use strict";
  document.querySelectorAll("form#contact-form").forEach(form=>{
    const button=form.querySelector("button[type=submit]");
    const status=form.querySelector(".form-status");
    if(!button||!status||typeof fetch!=="function"||typeof FormData!=="function")return;
    let sending=false;
    const originalText=button.textContent;
    const reset=()=>{sending=false;button.disabled=false;button.textContent=originalText;form.removeAttribute("aria-busy")};
    form.addEventListener("submit",async event=>{
      event.preventDefault();
      if(sending||!form.reportValidity())return;
      sending=true;button.disabled=true;button.textContent="Sending…";status.textContent="Submitting your message…";form.setAttribute("aria-busy","true");
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort(),25000);
      let navigating=false;
      try{
        const payload=Object.fromEntries(new FormData(form).entries());
        const endpoint=form.action.replace(/^https:\/\/formsubmit\.co\//,"https://formsubmit.co/ajax/");
        delete payload._next;
        payload._url=window.location.origin+window.location.pathname;
        const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(payload),signal:controller.signal,credentials:"omit"});
        const data=await response.json();
        const accepted=response.ok&&(data.success===true||data.success==="true")&&!/\b(?:activat(?:e|ion)|captcha|not activated)\b/i.test(String(data.message||""));
        if(!accepted)throw new Error("Submission not confirmed");
        status.textContent="Message submitted. Opening confirmation…";
        window.location.assign("/connect/thanks/");
        navigating=true;
      }catch(error){
        status.textContent="We couldn't confirm that your message was sent. Your details are still here. Please try again or use the direct email link.";
      }finally{
        clearTimeout(timer);
        if(!navigating)reset();
      }
    });
    window.addEventListener("pageshow",()=>{reset();status.textContent=""});
  });
})(document,window,window.fetch?.bind(window),window.FormData,window.AbortController,window.setTimeout.bind(window),window.clearTimeout.bind(window));
