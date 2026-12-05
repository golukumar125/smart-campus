const $ = (id) => document.getElementById(id);
const defaultAssignments = [
  {id:1,title:"Database Management System",subject:"DBMS",due:"12 Dec 2026",done:false},
  {id:2,title:"Computer Networks — Unit 4",subject:"Computer Networks",due:"15 Dec 2026",done:false},
  {id:3,title:"Software Engineering case study",subject:"Software Engineering",due:"18 Dec 2026",done:false},
  {id:4,title:"Python mini project report",subject:"Python Programming",due:"05 Dec 2026",done:true},
  {id:5,title:"Operating Systems worksheet",subject:"Operating Systems",due:"02 Dec 2026",done:true},
  {id:6,title:"Web Technology practical file",subject:"Web Technology",due:"28 Nov 2026",done:true},
  {id:7,title:"Data Structures quiz",subject:"Data Structures",due:"20 Nov 2026",done:true},
  {id:8,title:"Mathematics assignment",subject:"Mathematics",due:"15 Nov 2026",done:true}
];
const notices = [
  {title:"Final Year Project Presentation",date:"05 December 2026",body:"Students are requested to keep their project demonstration, presentation slides and documentation ready for the upcoming review."},
  {title:"Library Timings Updated",date:"03 December 2026",body:"The central library will remain open from 9:00 AM to 5:00 PM on working days. Please carry your student ID."},
  {title:"Placement Preparation Session",date:"01 December 2026",body:"A career guidance and interview preparation session is planned for final-year students. Contact your department for details."},
  {title:"Semester Notice",date:"28 November 2026",body:"Check the department notice board for the latest academic schedule and examination-related updates."}
];
const subjects = [
  ["Database Management",24,28],["Computer Networks",22,26],["Software Engineering",25,28],["Operating Systems",20,25],["Python Programming",26,28]
];
const schedule = [
 ["09:00 - 10:00","DBMS","Networks","Python","OS","DBMS"],
 ["10:00 - 11:00","Python","DBMS","Networks","Web Tech","Networks"],
 ["11:00 - 12:00","Web Tech","OS","DBMS","Python","Project"],
 ["12:00 - 01:00","Lunch","Lunch","Lunch","Lunch","Lunch"],
 ["01:00 - 02:00","Project","Web Tech","OS","Networks","Library"]
];
let assignments = JSON.parse(localStorage.getItem("sc_assignments") || "null") || defaultAssignments;
let profile = JSON.parse(localStorage.getItem("sc_profile") || "null") || {name:"Student Name",email:"student@demo.com",course:"B.Tech",semester:"8th Semester",roll:"BTECH-2026"};
function save(){localStorage.setItem("sc_assignments",JSON.stringify(assignments));localStorage.setItem("sc_profile",JSON.stringify(profile))}
function initials(name){return (name||"ST").trim().split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase()}
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300)}
function showPage(page){
 document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));
 document.querySelectorAll(".nav-link[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
 const labels={dashboard:"Dashboard",attendance:"Attendance",assignments:"Assignments",timetable:"Timetable",notices:"Notice Board",profile:"My Profile"};
 $("pageTitle").textContent=labels[page]||"Dashboard";$("sidebar").classList.remove("open");window.scrollTo(0,0);
}
function assignmentHTML(a,withButton=false){
 return `<div class="assignment-item"><div class="task-icon">▤</div><div class="task-info"><strong>${a.title}</strong><small>${a.subject} · Due ${a.due}</small></div><span class="pill ${a.done?"done":""}">${a.done?"Completed":"Pending"}</span>${withButton?`<button class="complete-btn" data-task="${a.id}" ${a.done?"disabled":""}>${a.done?"Done":"Complete"}</button>`:""}</div>`;
}
function renderAssignments(){
 $("dashboardAssignments").innerHTML=assignments.filter(a=>!a.done).slice(0,3).map(a=>assignmentHTML(a)).join("")||'<p class="muted">All caught up. Great work!</p>';
 const filter=$("assignmentFilter").value;
 const shown=assignments.filter(a=>filter==="all"||(filter==="pending"&&!a.done)||(filter==="completed"&&a.done));
 $("allAssignments").innerHTML=shown.map(a=>assignmentHTML(a,true)).join("")||'<p class="muted">No assignments in this category.</p>';
 $("assignmentCount").textContent=`${shown.length} assignments shown`;
 $("assignmentStat").textContent=assignments.filter(a=>!a.done).length;
 $("completedStat").textContent=assignments.filter(a=>a.done).length;
}
function renderNotices(){
 const short=notices.slice(0,2);
 $("dashboardNotices").innerHTML=short.map(n=>`<div class="notice-item"><strong>${n.title}</strong><p>${n.body}</p><small>${n.date}</small></div>`).join("");
 $("allNotices").innerHTML=notices.map(n=>`<article class="notice-card"><div class="notice-symbol">◉</div><h3>${n.title}</h3><p>${n.body}</p><small>${n.date}</small></article>`).join("");
 $("noticeStat").textContent=notices.length;
}
function renderAttendance(){
 $("attendanceRows").innerHTML=subjects.map(s=>{let pct=Math.round(s[1]/s[2]*100);return `<tr><td>${s[0]}</td><td>${s[1]}</td><td>${s[2]}</td><td>${pct}%</td><td class="${pct>=75?"status-good":"status-low"}">${pct>=75?"On track":"Below target"}</td></tr>`}).join("");
}
function renderTimetable(){
 $("timetableRows").innerHTML=schedule.map(row=>`<tr>${row.map((cell,i)=>`<td>${i===0?cell:cell==="Lunch"?'<span class="muted">Lunch break</span>':`<span class="class-chip">${cell}</span>`}</td>`).join("")}</tr>`).join("");
}
function renderProfile(){
 const name=profile.name||"Student";$("sideName").textContent=name;$("welcomeName").textContent=name.split(" ")[0];$("profileHeading").textContent=name;
 ["sideAvatar","topAvatar","profileAvatar"].forEach(id=>$(id).textContent=initials(name));
 $("fullName").value=profile.name;$("email").value=profile.email;$("course").value=profile.course;$("semester").value=profile.semester;$("roll").value=profile.roll;
}
function render(){renderProfile();renderAssignments();renderNotices();renderAttendance();renderTimetable()}
document.querySelectorAll(".nav-link[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.goto)));
$("menuToggle").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("assignmentFilter").addEventListener("change",renderAssignments);
$("allAssignments").addEventListener("click",e=>{const btn=e.target.closest("[data-task]");if(!btn)return;const item=assignments.find(a=>a.id===Number(btn.dataset.task));if(item){item.done=true;save();renderAssignments();toast("Assignment marked as completed");}});
$("profileForm").addEventListener("submit",e=>{e.preventDefault();profile={name:$("fullName").value.trim(),email:$("email").value.trim(),course:$("course").value.trim(),semester:$("semester").value.trim(),roll:$("roll").value.trim()};save();renderProfile();toast("Profile saved on this device");});
$("loginForm").addEventListener("submit",e=>{e.preventDefault();const email=$("loginEmail").value.trim();const pass=$("loginPassword").value;if(email==="student@demo.com"&&pass==="student123"){profile.email=email;save();$("loginOverlay").classList.add("hidden");render();toast("Welcome to Smart Campus");}else{toast("Demo login: student@demo.com / student123");}});
$("logoutBtn").addEventListener("click",()=>{$("loginOverlay").classList.remove("hidden");});
$("todayLabel").textContent=new Date().toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
render();
