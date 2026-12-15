(function configureContactForm(document,window){
  "use strict";
  const form=document.querySelector("#contact-form");
  if(!form)return;
  const button=form.querySelector("button[type=submit]"),status=form.querySelector(".form-status");
  if(!button||!status)return;
  const label=button.textContent;
  let succeeded=false;
  const errorText="Your message could not be confirmed. Your details are still here. Please use the direct email link or try again later.";
  const reset=()=>{button.disabled=false;button.textContent=label;form.removeAttribute("aria-busy")};
  window.formspree=window.formspree||function(){(window.formspree.q=window.formspree.q||[]).push(arguments)};
  window.formspree("initForm",{
    formElement:"#contact-form",formId:"xgayygen",
    disable:()=>{button.disabled=true;button.textContent="Sending…";form.setAttribute("aria-busy","true");status.textContent="Submitting your message…"},
    enable:()=>{if(!succeeded)reset()},
    renderSuccess:()=>{succeeded=true;button.disabled=true;status.textContent="Message submitted. Opening confirmation…";window.location.assign("/connect/thanks/")},
    renderFormError:()=>{status.textContent=errorText},
    renderFieldErrors:()=>{status.textContent="Please check the information you entered and try again."},
    onFailure:()=>{status.textContent=errorText;reset()}
  });
  window.addEventListener("pageshow",event=>{if(event.persisted){succeeded=false;reset();status.textContent=""}});
})(document,window);
