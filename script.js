const projects = [
  {
    title: "RS TELECOME (Mobile Shop) – Sales Analysis Dashboard (2021–2024)",
    desc: "Developed an interactive Power BI dashboard analysing 4 years (2021–2024) of business sales data, covering ₹769M sales, 19K units sold, 4K transactions, with KPI cards and dynamic filters for year-wise, city-wise, payment method, and day-wise performance analysis.",
    tech: ["Power BI", "Power Query"]
  },
  {
    title: "Dropper's Coffee Shop – Sales & Footfall Analysis Dashboard",
    desc: "Developed an interactive Excel dashboard analysing key KPIs, including Total Sales, Footfall, Average Bill and Orders per Person, using Pivot Tables, Pivot Charts, Power Query and dynamic slicers to visualize hourly trends, product-wise sales, category distribution, and store, day-wise and month-wise performance.",
    tech: ["Excel", "Pivot Tables", "Pivot Charts","Power Query"]
  },
  {
    title: "Library Management System",
    desc: "A management application for books and students with registration/login, CRUD operations, book issue/return functionality, database management and reporting.",
    tech: ["PHP", "MySQL", "HTML", "CSS"]
  }
];

const grid = document.getElementById("projectGrid");
grid.innerHTML = projects.map((p,i)=>`
  <article class="project reveal">
    <span class="project-num">0${i+1} / PROJECT</span>
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <div class="tags">${p.tech.map(t=>`<i>${t}</i>`).join("")}</div>
    <a class="project-link" href="#contact">Discuss project ↗</a>
  </article>
`).join("");

const roles = ["data dashboards.", "web applications.", "technical solutions."];
let role=0, char=0, deleting=false;
const typing=document.getElementById("typing");
function type(){
  const word=roles[role];
  typing.textContent=deleting ? word.substring(0,char--) : word.substring(0,char++);
  if(!deleting && char===word.length+1){deleting=true;setTimeout(type,1200);return}
  if(deleting && char<0){deleting=false;role=(role+1)%roles.length;char=0}
  setTimeout(type,deleting?45:75);
}
type();

const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

const navLinks=document.querySelectorAll("nav a");
const sections=document.querySelectorAll("section[id]");
const navObserver=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      navLinks.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id));
    }
  })
},{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(s=>navObserver.observe(s));

window.addEventListener("scroll",()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  document.querySelector(".progress-bar").style.width=(window.scrollY/max*100)+"%";
  document.getElementById("topBtn").classList.toggle("show",window.scrollY>500);
});

document.getElementById("topBtn").onclick=()=>window.scrollTo({top:0,behavior:"smooth"});

document.getElementById("themeBtn").onclick=()=>{
  document.body.classList.toggle("light");
  document.getElementById("themeBtn").textContent=document.body.classList.contains("light")?"☀":"☾";
  localStorage.setItem("theme",document.body.classList.contains("light")?"light":"dark");
};
if(localStorage.getItem("theme")==="light"){
  document.body.classList.add("light");
  document.getElementById("themeBtn").textContent="☀";
}

document.getElementById("menuBtn").onclick=()=>document.getElementById("nav").classList.toggle("open");
navLinks.forEach(a=>a.onclick=()=>document.getElementById("nav").classList.remove("open"));

const glow=document.querySelector(".cursor-glow");
window.addEventListener("mousemove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px"});
