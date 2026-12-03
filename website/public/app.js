import './pointer-effects.js';
import { validateRequest } from './validation.mjs';
const form = document.querySelector('#request-form');
const submit = document.querySelector('#preview-submit');
const feedback = document.querySelector('#form-feedback');
const formState = document.querySelector('#form-state');
const summaryDialog = document.querySelector('#summary-dialog');
const fields = {name: document.querySelector('#client-name'), email: document.querySelector('#client-email'), otherService: document.querySelector('#other-service'), scope: document.querySelector('#project-scope')};
const otherOption = document.querySelector('#choose-other');
function updateOtherService() {
 const active = otherOption.checked;
 document.querySelector('#other-service-field').hidden = !active;
 fields.otherService.disabled = !active;
 if (!active) {
   fields.otherService.removeAttribute('aria-invalid');
   document.querySelector('#otherService-error').textContent = '';
 }
}
otherOption.addEventListener('change', updateOtherService);
window.addEventListener('pageshow', updateOtherService);
updateOtherService();

let dialogTrigger = null;
function openDialog(dialog, trigger) { dialogTrigger = trigger; dialog.showModal(); }
document.querySelectorAll('dialog').forEach(dialog => {
 dialog.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const controls = [...dialog.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),textarea:not(:disabled),[tabindex="0"]')].filter(el => el.getClientRects().length);
  const first = controls[0], last = controls.at(-1);
  if (!first) {event.preventDefault();return;}
  if (event.shiftKey && document.activeElement === first) {event.preventDefault();last.focus();}
  else if (!event.shiftKey && document.activeElement === last) {event.preventDefault();first.focus();}
 });
 dialog.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => dialog.close()));
 dialog.addEventListener('close', () => { dialogTrigger?.focus({preventScroll:true}); });
 dialog.addEventListener('click', event => { if (event.target === dialog) {const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();} });
});
form.addEventListener('submit', event => {
 event.preventDefault();
 const raw = new FormData(form);
 const result = validateRequest({name:raw.get('name'),email:raw.get('email'),scope:raw.get('scope'),otherService:raw.get('otherService'),services:raw.getAll('services')});
 for (const [key,field] of Object.entries(fields)) {const error = result.errors[key]; document.querySelector('#'+key+'-error').textContent = error ?? ''; field.setAttribute('aria-invalid', error ? 'true':'false');}
 if (!result.valid) {feedback.textContent = '請修正標示的欄位後，再預覽需求。'; formState.textContent='CHECK INPUT'; fields[Object.keys(result.errors)[0]].focus();return;}
 const summary = document.querySelector('#summary-content'); summary.replaceChildren();
 const rows = [['稱呼 / NAME',result.data.name],['電子郵件 / EMAIL',result.data.email],['服務項目 / SERVICES',result.data.services.join('、') || '尚未選擇'],['專案簡述 / SCOPE',result.data.scope || '尚未填寫']];
 for (const [label,value] of rows) {const dt=document.createElement('dt');dt.textContent=label;const dd=document.createElement('dd');dd.textContent=value;summary.append(dt,dd);}
 const body = rows.map(([label, value]) => label + '：' + value).join('\n\n').replace(/\r?\n/g, '\r\n');
 const contact = document.querySelector('#contact-email');
 document.querySelector('#compose-mail').href = contact.href + '&body=' + encodeURIComponent(body);
 feedback.textContent='信稿已備妥，請在郵件程式中寄出。';
 formState.textContent='DRAFT READY';
 openDialog(summaryDialog,submit);
});
form.addEventListener('input', event => {
 const key = Object.keys(fields).find(k=>fields[k]===event.target);
 if(key){fields[key].removeAttribute('aria-invalid');document.querySelector('#'+key+'-error').textContent='';}
 feedback.textContent='';formState.textContent='EDITING DRAFT';
});
submit.disabled=false;
const navLinks=[...document.querySelectorAll('[data-nav]')];
const sections=[...document.querySelectorAll('main>section')];
function updateNav(){const top=window.scrollY+window.innerHeight*.25;let active=sections[0].id;for(const section of sections)if(section.offsetTop<=top)active=section.id;if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-12)active='contact';for(const link of navLinks){if(link.dataset.nav===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}}
let queued=false;
window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(()=>{updateNav();queued=false;});}},{passive:true});
window.addEventListener('resize',updateNav);updateNav();
