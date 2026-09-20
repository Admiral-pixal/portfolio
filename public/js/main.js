gsap.registerPlugin(ScrollTrigger);

const introBar = document.getElementById('intro-bar');
const introNum = document.getElementById('intro-num');
const introRipple = document.getElementById('intro-ripple');

gsap.timeline()
  .to('.intro-tag',{opacity:1,duration:0.5,delay:0.2})
  .from('.iw',{y:'100%',duration:0.7,stagger:0.15,ease:'power4.out'},'-=0.2')
  .to('.intro-sub',{opacity:1,duration:0.4},'-=0.1')
  .to('.intro-pct',{opacity:1,duration:0.3},'-=0.1')
  .to(introBar,{
    width:'100%',duration:1.8,ease:'power1.inOut',
    onUpdate:function(){introNum.textContent=Math.round(this.progress()*100);}
  },'-=0.1')
  .to(introRipple,{
    clipPath:'circle(150% at 50% 50%)',duration:0.9,ease:'power4.in',
    onStart:()=>gsap.to('.intro-inner',{opacity:0,scale:0.95,duration:0.3}),
    onComplete:()=>{
      document.getElementById('intro').style.display='none';
      document.body.classList.add('ready');
      boot();
    }
  });

function boot(){

  const roles=['Full Stack Developer','Startup Founder','Systems Builder','Fintech Engineer','Language Designer'];
  let ri=0,ci=0,del=false;
  const el=document.getElementById('sb-typed');
  function type(){
    const cur=roles[ri];
    if(!del){el.textContent=cur.slice(0,++ci);if(ci===cur.length){del=true;setTimeout(type,2000);return;}}
    else{el.textContent=cur.slice(0,--ci);if(ci===0){del=false;ri=(ri+1)%roles.length;}}
    setTimeout(type,del?40:78);
  }
  setTimeout(type,600);

  document.getElementById('mh-toggle').addEventListener('click',()=>{
    document.getElementById('sidebar').classList.toggle('open');
  });

  const sections=document.querySelectorAll('.section');
  const links=document.querySelectorAll('.sb-link');

  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        links.forEach(l=>l.classList.remove('active'));
        const a=document.querySelector(`.sb-link[data-section="${e.target.id}"]`);
        if(a) a.classList.add('active');
      }
    });
  },{threshold:0.35,rootMargin:'-10% 0px -10% 0px'});
  sections.forEach(s=>obs.observe(s));

  links.forEach(link=>{
    link.addEventListener('click',e=>{
      e.preventDefault();
      document.querySelector(link.getAttribute('href'))?.scrollIntoView({behavior:'smooth'});
      document.getElementById('sidebar').classList.remove('open');
    });
  });

  gsap.timeline({delay:0.3})
    .to('.home-tag',{opacity:1,duration:0.5})
    .to('.home-title',{opacity:1,duration:0.7,ease:'power4.out'},'-=0.2')
    .to('.home-sub',{opacity:1,duration:0.5},'-=0.2')
    .to('.home-btns',{opacity:1,duration:0.5},'-=0.2')
    .to('.home-stats',{opacity:1,duration:0.5},'-=0.2');

  document.querySelectorAll('.hs-num').forEach(el=>{
    ScrollTrigger.create({
      trigger:el,start:'top 90%',once:true,
      onEnter:()=>gsap.to({val:0},{val:parseInt(el.dataset.target),duration:1.5,ease:'power2.out',
        onUpdate:function(){el.textContent=Math.floor(this.targets()[0].val);}})
    });
  });

  function animateOnScroll(targets,props,triggerEl){
    gsap.set(targets,{opacity:0,y:props.y||0,x:props.x||0});
    ScrollTrigger.create({
      trigger:triggerEl||targets,
      start:'top 85%',
      once:true,
      onEnter:()=>{
        gsap.to(targets,{
          opacity:1,y:0,x:0,
          duration:props.duration||0.7,
          stagger:props.stagger||0.1,
          ease:props.ease||'power3.out'
        });
      }
    });
  }

  animateOnScroll('#about .section-header, #about .bio-text, #about .bio-info',{y:35,stagger:0.1},'#about');
  animateOnScroll('#about .skills-title, #about .skill-bar-item',{y:25,stagger:0.1},'#about .about-skills');

  document.querySelectorAll('.sb-fill').forEach(bar=>{
    gsap.set(bar,{width:0});
    ScrollTrigger.create({
      trigger:bar,start:'top 90%',once:true,
      onEnter:()=>{bar.style.width=bar.dataset.width+'%';}
    });
  });

  animateOnScroll('#resume .tl-item',{x:-30,y:0,stagger:0.15,duration:0.6},'#resume');

  gsap.set('#services .service-card',{opacity:0,y:40});
  ScrollTrigger.create({
    trigger:'#services',
    start:'top 80%',
    once:true,
    onEnter:()=>{
      gsap.to('#services .service-card',{
        opacity:1,y:0,duration:0.6,stagger:0.1,ease:'power3.out'
      });
    }
  });

  animateOnScroll('#projects .section-header, .filter-tabs',{y:30,stagger:0.1},'#projects');
  animateOnScroll('#contact .contact-info, #contact .contact-form-wrap',{y:35,stagger:0.15},'#contact');

  ScrollTrigger.refresh();

  async function loadProjects(){
    try{
      const res=await fetch('/api/projects');
      const projects=await res.json();
      renderProjects(projects,'all');
      document.querySelectorAll('.filter-btn').forEach(btn=>{
        btn.addEventListener('click',()=>{
          document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
          btn.classList.add('active');
          renderProjects(projects,btn.dataset.filter);
        });
      });
    }catch{
      document.getElementById('projects-grid').innerHTML='<p style="color:var(--muted)">Could not load projects. Make sure the server is running.</p>';
    }
  }

  function renderProjects(projects,filter){
    const grid=document.getElementById('projects-grid');
    const list=filter==='all'?projects:projects.filter(p=>p.category===filter);
    grid.innerHTML='';
    list.forEach((p,i)=>{
      const techs=p.tech.split(',').map(t=>`<span>${t.trim()}</span>`).join('');
      const links=[
        p.live_url?`<a href="${p.live_url}" class="tile-link" target="_blank">↗ Live</a>`:'',
        p.github_url?`<a href="${p.github_url}" class="tile-link" target="_blank">GitHub</a>`:''
      ].filter(Boolean).join('');

      const tile=document.createElement('div');
      tile.className='project-tile'+(p.featured?' featured':'');
      tile.innerHTML=`
        <div class="tile-top">
          <span class="tile-cat">${p.category}</span>
          ${p.featured?'<span class="tile-badge">Featured</span>':`<span class="tile-num">${String(i+1).padStart(2,'0')}</span>`}
        </div>
        <div class="tile-title">${p.title}</div>
        <div class="tile-desc">${p.description}</div>
        <div class="tile-tech">${techs}</div>
        ${links?`<div class="tile-links">${links}</div>`:''}
        <div class="tile-bg-num">${String(i+1).padStart(2,'0')}</div>
      `;
      grid.appendChild(tile);

      gsap.set(tile,{opacity:0,y:35});
      ScrollTrigger.create({
        trigger:tile,start:'top 95%',once:true,
        onEnter:()=>gsap.to(tile,{opacity:1,y:0,duration:0.55,delay:i*0.05,ease:'power3.out'})
      });

      tile.addEventListener('mousemove',e=>{
        const r=tile.getBoundingClientRect();
        gsap.to(tile,{rotateY:(e.clientX-r.left)/r.width*8-4,rotateX:-(e.clientY-r.top)/r.height*8+4,duration:0.4,ease:'power2.out',transformPerspective:900});
      });
      tile.addEventListener('mouseleave',()=>gsap.to(tile,{rotateY:0,rotateX:0,duration:0.5,ease:'power2.out'}));

      const target=p.live_url||p.github_url;
      if(target){
        tile.style.cursor='pointer';
        tile.addEventListener('click',e=>{
          if(e.target.closest('a')) return;
          window.open(target,'_blank','noopener');
        });
      }
    });

    ScrollTrigger.refresh();
  }

  loadProjects();

  document.getElementById('send-btn').addEventListener('click',async()=>{
    const name=document.getElementById('f-name').value.trim();
    const email=document.getElementById('f-email').value.trim();
    const subject=document.getElementById('f-subject').value.trim();
    const message=document.getElementById('f-message').value.trim();
    const status=document.getElementById('form-status');
    const btn=document.getElementById('send-btn');

    if(!name||!email||!subject||!message){
      status.textContent='Please fill in all fields.';
      status.className='form-status error';
      return;
    }
    btn.textContent='Sending...';btn.disabled=true;
    try{
      const res=await fetch('/api/contact',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({name,email,subject,message})
      });
      const data=await res.json();
      if(data.success){
        status.textContent="Message sent! I'll get back to you soon.";
        status.className='form-status success';
        ['f-name','f-email','f-subject','f-message'].forEach(id=>document.getElementById(id).value='');
      }else throw new Error();
    }catch{
      status.textContent='Something went wrong. Please try again.';
      status.className='form-status error';
    }
    btn.textContent='Send Message';btn.disabled=false;
  });

}
