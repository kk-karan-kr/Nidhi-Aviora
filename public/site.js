'use strict';
const menuToggle=document.querySelector('.av-menu-toggle');
const navigation=document.querySelector('#av-navigation');
function closeMenu(){
  if(!navigation||!menuToggle)return;
  navigation.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded','false');
  menuToggle.setAttribute('aria-label','Open menu');
}
if(menuToggle&&navigation){
  menuToggle.addEventListener('click',()=>{
    const open=menuToggle.getAttribute('aria-expanded')!=='true';
    navigation.classList.toggle('is-open',open);
    menuToggle.setAttribute('aria-expanded',String(open));
    menuToggle.setAttribute('aria-label',open?'Close menu':'Open menu');
  });
  navigation.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
  document.addEventListener('click',event=>{if(!event.target.closest('.av-header'))closeMenu();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true'){closeMenu();menuToggle.focus();}});
  window.matchMedia('(min-width:1001px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
}

const serviceSelect=document.querySelector('#client-service');
if(serviceSelect){
  const requestedService=new URLSearchParams(window.location.search).get('service');
  if(requestedService&&[...serviceSelect.options].some(option=>option.value===requestedService||option.textContent===requestedService)){
    serviceSelect.value=requestedService;
  }
}
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{
  if(serviceSelect)serviceSelect.value=link.dataset.service;
}));
const enquiryForm=document.querySelector('.av-enquiry');
if(enquiryForm){
  enquiryForm.addEventListener('submit',event=>{
    event.preventDefault();
    if(!enquiryForm.reportValidity())return;
    const status=enquiryForm.querySelector('.av-form-status');
    if(!status)return;
    status.textContent='Your enquiry is ready. Live delivery is not connected yet, so nothing has been sent or stored. Keep your message until booking contact details are available.';
    status.hidden=false;
    status.focus();
  });
}
const year=document.querySelector('#client-year');
if(year)year.textContent=new Date().getFullYear();

const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets=[...document.querySelectorAll('.av-reveal')];
const aboutCopy=document.querySelector('.av-about-copy');
const aboutImage=document.querySelector('.av-about-image');
const exploreTargets=document.querySelectorAll('.av-expertise-section .av-centered,.av-expertise-section .av-expertise-intro,.av-expertise-section .av-concerns-grid article,.av-expertise-section .av-expertise-close');
if(aboutCopy&&aboutImage)document.documentElement.classList.add('av-about-motion');
if(exploreTargets.length)document.documentElement.classList.add('av-explore-motion');
if(revealTargets.length){
  if(reduceMotion||!('IntersectionObserver' in window)){
    revealTargets.forEach(target=>target.classList.add('is-visible'));
  }else{
    document.documentElement.classList.add('av-motion-ready');
    const revealObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting)return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
    revealTargets.forEach(target=>revealObserver.observe(target));
  }
}
if(aboutCopy&&aboutImage&&(!revealTargets.length||reduceMotion||!('IntersectionObserver' in window))){
  aboutCopy.classList.add('is-visible');
  aboutImage.classList.add('is-visible');
}
if(exploreTargets.length&&(!revealTargets.length||reduceMotion||!('IntersectionObserver' in window))){
  exploreTargets.forEach(target=>target.classList.add('is-visible'));
}
