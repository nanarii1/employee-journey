export const profiles = [
  {id:"alex", name:"Alex Morgan", role:"Software Engineer", team:"Engineering", initials:"AM", start:"Jan 12, 2026", buddy:"Taylor Reed"},
  {id:"jules", name:"Jules Silva", role:"Data Analyst", team:"Data & Analytics", initials:"JS", start:"Jan 12, 2026", buddy:"Sam Lee"}
];
export const tasks = [
  {id:"welcome",phase:"Day 1",title:"Meet your onboarding buddy",description:"Book a welcome conversation and review the first-week plan.",kind:"People",roles:["all"]},
  {id:"access",phase:"Day 1",title:"Set up your workspace",description:"Check your equipment, account access and multi-factor authentication.",kind:"IT",roles:["all"]},
  {id:"benefits",phase:"Week 1",title:"Review employee benefits",description:"Read the fictional benefits guide and prepare any questions for People Ops.",kind:"People",roles:["all"]},
  {id:"security",phase:"Week 1",title:"Complete security awareness",description:"Review password hygiene, reporting and data handling.",kind:"IT",roles:["all"]},
  {id:"code",phase:"Week 1",title:"Explore the engineering repository",description:"Read the team’s development workflow and run the sample application.",kind:"Engineering",roles:["Software Engineer"]},
  {id:"data",phase:"Week 1",title:"Explore the analytics catalog",description:"Review metric definitions, example data sources and dashboard ownership.",kind:"Analytics",roles:["Data Analyst"]},
  {id:"goals",phase:"Month 1",title:"Align your first-month goals",description:"Meet your manager to agree on milestones and success criteria.",kind:"People",roles:["all"]},
  {id:"feedback",phase:"Month 1",title:"Share onboarding feedback",description:"Reflect on what helped you and what could be clearer.",kind:"People",roles:["all"]}
];
export const resources=[
  {title:"People & benefits",tag:"People Ops",description:"Review health benefits, learning allowance and time-off guidance.",details:"This fictional organization activates the health plan during the first month. Request learning support before enrolling in a course. Ask People Ops about time-off procedures."},
  {title:"IT & security",tag:"IT Support",description:"Get help with equipment, credentials and account security.",details:"Enable multi-factor authentication, keep software updated and use the approved support channel to report suspicious messages. Never share passwords."},
  {title:"Team directory",tag:"Ways of working",description:"Find your onboarding buddy and learn how teams collaborate.",details:"Engineering maintains the applications, Data & Analytics defines reporting metrics, and People Ops supports employee onboarding. Your assigned buddy can help you find the right team."}
];
export function assigned(profileId) {
  const profile=profiles.find(p=>p.id===profileId);
  if(!profile) return [];
  return tasks.filter(t=>t.roles.includes("all")||t.roles.includes(profile.role));
}
export function validCompleted(profileId,completed) {
  const valid=new Set(assigned(profileId).map(t=>t.id));
  return [...new Set(Array.isArray(completed)?completed:[])].filter(id=>valid.has(id));
}
export function toggleTask(profileId,completed,id){
  const prior=validCompleted(profileId,completed);
  if(!assigned(profileId).some(t=>t.id===id))return prior;
  return prior.includes(id)?prior.filter(x=>x!==id):[...prior,id];
}
export function progress(profileId,completed){
  const total=assigned(profileId).length, done=validCompleted(profileId,completed).length;
  return {done,total,percent:total?Math.round(done*100/total):0};
}
export function visibleTasks(profileId,completed,filter){
  const done=new Set(validCompleted(profileId,completed));
  return assigned(profileId).filter(t=>filter==="remaining"?!done.has(t.id):filter==="complete"?done.has(t.id):true);
}

export function resetProgress(data,profileId){
  if(!profiles.some(p=>p.id===profileId))return {...data};
  return {...data,[profileId]:[]};
}
