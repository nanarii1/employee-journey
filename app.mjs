import {profiles,resources,assigned,validCompleted,toggleTask,progress,visibleTasks,resetProgress} from "./model.mjs";
const $=id=>document.getElementById(id), select=$("profile"), filter=$("filter");
const key="employee-journey-v1";
let saved={};
try{saved=JSON.parse(localStorage.getItem(key)||"{}");if(!saved||typeof saved!=="object")saved={}}catch{}
let profileId=profiles[0].id;
function persist(){try{localStorage.setItem(key,JSON.stringify(saved))}catch{}}
for(const profile of profiles){const option=document.createElement("option");option.value=profile.id;option.textContent=profile.name+" · "+profile.role;select.append(option)}
function render(){
  const p=profiles.find(x=>x.id===profileId), complete=validCompleted(profileId,saved[profileId]), stats=progress(profileId,complete);
  $("greeting").textContent="Welcome, "+p.name.split(" ")[0]+".";
  $("role").textContent=p.role+" · "+p.team+" · Started "+p.start;
  $("buddy").textContent=p.buddy;
  $("avatar").textContent=p.buddy.split(" ").map(s=>s[0]).join("");
  $("percent").textContent=stats.percent+"%";$("progress").value=stats.percent;
  $("progress").setAttribute("aria-label","Onboarding progress");
  $("progress-label").textContent=stats.done+" of "+stats.total+" tasks completed";
  $("checklist-note").textContent="Tailored to your role · "+(stats.total-stats.done)+" remaining";
  const target=$("tasks"), items=visibleTasks(profileId,complete,filter.value);target.replaceChildren();$("empty").hidden=items.length!==0;
  for(const phase of ["Day 1","Week 1","Month 1"]){
    const group=items.filter(t=>t.phase===phase);
    if(!group.length)continue;
    const heading=document.createElement("h3");heading.className="phase";heading.textContent=phase;target.append(heading);
    for(const task of group){
      const article=document.createElement("article");article.className="task"+(complete.includes(task.id)?" done":"");
      const checkbox=document.createElement("input");checkbox.type="checkbox";checkbox.id="task-"+task.id;checkbox.checked=complete.includes(task.id);
      const label=document.createElement("label");label.htmlFor=checkbox.id;
      const title=document.createElement("strong");title.textContent=task.title;const desc=document.createElement("span");desc.textContent=task.description;label.append(title,desc);
      const kind=document.createElement("span");kind.className="kind";kind.textContent=task.kind;
      checkbox.addEventListener("change",()=>{saved[profileId]=toggleTask(profileId,saved[profileId],task.id);persist();render();const next=document.getElementById("task-"+task.id);(next||filter).focus()});
      article.append(checkbox,label,kind);target.append(article);
    }
  }
}
for(const resource of resources){
  const button=document.createElement("button");button.className="resource";button.type="button";
  const title=document.createElement("strong");title.textContent=resource.title;
  const detail=document.createElement("span");detail.textContent=resource.description;
  button.append(title,detail);button.addEventListener("click",()=>{$("resource-title").textContent=resource.title;$("resource-body").textContent=resource.details;$("resource").showModal()});$("resources").append(button);
}
$("reset-progress").addEventListener("click",()=>{
    $("reset-description").textContent="This clears completed tasks for "+profiles.find(p=>p.id===profileId).name+" only.";
    $("reset-dialog").showModal();
});
$("cancel-reset").addEventListener("click",()=>$("reset-dialog").close());
$("confirm-reset").addEventListener("click",()=>{saved=resetProgress(saved,profileId);persist();render();$("reset-dialog").close()});
$("reset-dialog").addEventListener("close",()=>$("reset-progress").focus());
select.addEventListener("change",()=>{profileId=select.value;filter.value="all";render()});filter.addEventListener("change",render);render();
