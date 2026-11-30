const themeBtn=document.getElementById("themeBtn"),menuBtn=document.getElementById("menuBtn"),nav=document.getElementById("navMenu");

themeBtn.addEventListener("click",()=>{
  document.body.classList.toggle("dark");
  themeBtn.textContent=document.body.classList.contains("dark")?"☀":"☾";
  localStorage.setItem("hs-theme",document.body.classList.contains("dark")?"dark":"light")
});

if(localStorage.getItem("hs-theme")==="dark"){
  document.body.classList.add("dark");
  themeBtn.textContent="☀"
}

menuBtn.addEventListener("click",()=>nav.classList.toggle("open"));

nav.querySelectorAll("a").forEach(a=>
  a.addEventListener("click",()=>nav.classList.remove("open"))
);

const observer=new IntersectionObserver(
  entries=>entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add("visible");
      observer.unobserve(e.target)
    }
  }),
  {threshold:.12}
);

document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));


/* COUNTER ANIMATION */

const countObserver=new IntersectionObserver(
  entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){

        entry.target.querySelectorAll("[data-count]").forEach(counter=>{

          const target=Number(counter.dataset.count);
          const duration=900;
          const startTime=performance.now();

          function updateCounter(currentTime){

            const progress=Math.min(
              (currentTime-startTime)/duration,
              1
            );

            counter.textContent=
              Math.floor(progress*target) +
              (target===100 ? "+" : "");

            if(progress<1){
              requestAnimationFrame(updateCounter);
            }
          }

          requestAnimationFrame(updateCounter);
        });

        countObserver.unobserve(entry.target);
      }
    });
  },
  {threshold:0.5}
);

const stats=document.querySelector(".mini-stats");

if(stats){
  countObserver.observe(stats);
}


/* CERTIFICATE MODAL */

const modal=document.getElementById("certModal"),
modalTitle=document.getElementById("modalTitle"),
modalOrg=document.getElementById("modalOrg"),
modalDetail=document.getElementById("modalDetail"),
modalImage=document.getElementById("modalImage");

document.querySelectorAll(".cert-card").forEach(card=>
  card.addEventListener("click",()=>{
    modalTitle.textContent=card.dataset.title;
    modalOrg.textContent=card.dataset.org;
    modalDetail.textContent=card.dataset.detail;
    modalImage.src=card.dataset.img;
    modalImage.alt=card.dataset.title+" certificate";
    modal.classList.add("active");
    modal.setAttribute("aria-hidden","false");
    document.body.style.overflow="hidden"
  })
);

document.querySelectorAll("[data-close]").forEach(el=>
  el.addEventListener("click",()=>{
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden","true");
    document.body.style.overflow=""
  })
);

document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    modal.classList.remove("active");
    document.body.style.overflow=""
  }
});


/* COPY EMAIL */

const copyBtn=document.getElementById("copyEmail"),
toast=document.getElementById("toast");

copyBtn.addEventListener("click",async()=>{
  try{
    await navigator.clipboard.writeText(copyBtn.dataset.email);
    toast.textContent="Email copied to clipboard."
  }catch{
    toast.textContent=copyBtn.dataset.email
  }

  toast.classList.add("show");

  setTimeout(
    ()=>toast.classList.remove("show"),
    2200
  )
});
