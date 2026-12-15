(function install(document,window,fetch,FormData,AbortController,setTimeout,clearTimeout){
  "use strict";
  const form=document.querySelector("#contact-form");
  if(!form||typeof fetch!=="function"||typeof FormData!=="function"||typeof AbortController!=="function")return;
  const button=form.querySelector("button[type=submit]"),status=form.querySelector(".form-status");
  if(!button||!status)return;
  const label=button.textContent;
  let busy=false;
  const reset=()=>{busy=false;button.disabled=false;button.textContent=label;form.removeAttribute("aria-busy")};
  form.addEventListener("submit",async event=>{
    event.preventDefault();
    if(busy||!form.reportValidity())return;
    busy=true;button.disabled=true;button.textContent="Sending…";status.textContent="Submitting your message…";form.setAttribute("aria-busy","true");
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
    let navigating=false;
    try{
      // Construct the request from the intended correspondence fields only.
      const body=new FormData();
      for(const name of ["first","last","email","message"])body.append(name,form.elements.namedItem(name).value);
      body.append("subject","New website inquiry");
      const response=await fetch(form.action,{method:"POST",body,headers:{Accept:"application/json"},signal:controller.signal});
      const result=await response.json();
      if(!response.ok||result?.ok===false||result?.error||(Array.isArray(result?.errors)&&result.errors.length)||result?.success===false){
        status.textContent=response.status===429?"Too many submissions. Please try again later.":"Your message could not be confirmed. Please check your details or use the direct email link.";
        return;
      }
      status.textContent="Message submitted. Opening confirmation…";
      window.location.assign("/connect/thanks/");navigating=true;
    }catch(error){
      status.textContent="We couldn't confirm that your message was sent. Your details are still here. Please use the direct email link or try again later.";
    }finally{clearTimeout(timer);if(!navigating)reset()}
  });
  window.addEventListener("pageshow",event=>{if(event.persisted){reset();status.textContent=""}});
})(document,window,window.fetch?.bind(window),window.FormData,window.AbortController,window.setTimeout.bind(window),window.clearTimeout.bind(window));
