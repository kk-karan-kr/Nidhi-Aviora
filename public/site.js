'use strict';
const menuToggle=document.querySelector('.av-menu-toggle');
const navigation=document.querySelector('#av-navigation');
function closeMenu(){navigation.classList.remove('is-open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Open menu');}
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';navigation.classList.toggle('is-open',open);menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close menu':'Open menu');});
navigation.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('click',event=>{if(!event.target.closest('.av-header'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true'){closeMenu();menuToggle.focus();}});
window.matchMedia('(min-width:1001px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{document.querySelector('#client-service').value=link.dataset.service;}));
document.querySelector('.av-enquiry').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;const status=form.querySelector('.av-form-status');status.textContent='Your enquiry is ready. Live delivery is not connected yet, so nothing has been sent or stored. Keep your message until booking contact details are available.';status.hidden=false;status.focus();});
document.querySelector('#client-year').textContent=new Date().getFullYear();
const aboutCopy=document.querySelector('.av-about-copy');
const aboutImage=document.querySelector('.av-about-image');
const aboutMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(aboutCopy&&aboutImage){
  document.documentElement.classList.add('av-about-motion');
  if(aboutMotion||!('IntersectionObserver' in window)){
    aboutCopy.classList.add('is-visible');
    aboutImage.classList.add('is-visible');
  }else{
    const aboutObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          aboutObserver.unobserve(entry.target);
        }
      });
    },{threshold:.18});
    aboutObserver.observe(aboutCopy);
    aboutObserver.observe(aboutImage);
  }
}
const exploreTargets=document.querySelectorAll('.av-expertise-section .av-centered,.av-expertise-section .av-expertise-intro,.av-expertise-section .av-concerns-grid article,.av-expertise-section .av-expertise-close');
if(exploreTargets.length){
  document.documentElement.classList.add('av-explore-motion');
  if(aboutMotion||!('IntersectionObserver' in window)){
    exploreTargets.forEach(target=>target.classList.add('is-visible'));
  }else{
    const exploreObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.target.matches('.av-concerns-grid article')){
          const mobileView=window.matchMedia('(max-width:767px)').matches;
          if(entry.isIntersecting){
            const cards=[...document.querySelectorAll('.av-expertise-section .av-concerns-grid article')];
            entry.target.style.setProperty('--explore-delay',String(cards.indexOf(entry.target)*80)+'ms');
            entry.target.classList.add('is-visible');
            if(!mobileView)exploreObserver.unobserve(entry.target);
          }else if(mobileView){
            entry.target.classList.remove('is-visible');
          }
          return;
        }
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          exploreObserver.unobserve(entry.target);
        }
      });
    },{threshold:.16});
    exploreTargets.forEach(target=>exploreObserver.observe(target));
  }
}
