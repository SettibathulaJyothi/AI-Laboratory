
"use strict";

/* LIFE SKILLS LAB - Classes 9 and 10 */

const situations = [
  {
    id:"time",category:"self",tag:"TIME MANAGEMENT",icon:"⏰",
    title:"The night before an exam",
    description:"You have an exam tomorrow. Your friends invite you to play online.",
    image:"https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1000",
    options:[
      {icon:"🎮",text:"Play for hours and study later.",good:false,why:"Delaying preparation may increase stress and reduce your rest."},
      {icon:"📅",text:"Plan study time, take a break, then revise.",good:true,why:"A balanced plan gives you time to study and relax."}
    ],
    lesson:"Time management means planning priorities and making time for rest."
  },
  {
    id:"peer",category:"people",tag:"PEER PRESSURE",
    title:"Everyone is doing it!",
    description:"Your friends pressure you to do something you are uncomfortable with.",
    image:"https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1000",
    options:[
      {icon:"🙅",text:"Say no politely and stand by your decision.",good:true,why:"You can respect your friends without agreeing to everything."},
      {icon:"👥",text:"Do it just to avoid being left out.",good:false,why:"A decision made under pressure may not match your values."}
    ],
    lesson:"Assertiveness means expressing your choice respectfully and confidently."
  },
  {
    id:"digital",category:"digital",tag:"DIGITAL CITIZENSHIP",
    title:"A suspicious message",
    description:"You receive a message asking for your password to claim a prize.",
    image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000",
    options:[
      {icon:"🔐",text:"Share the password to claim the prize.",good:false,why:"Never share passwords or sensitive information in suspicious messages."},
      {icon:"🚫",text:"Do not click. Report or block the sender.",good:true,why:"Protecting your personal information helps keep you safe online."}
    ],
    lesson:"Think before clicking. Protect passwords and personal information."
  },
  {
    id:"anger",category:"self",tag:"EMOTIONAL INTELLIGENCE",
    title:"A disagreement with a friend",
    description:"A friend says something that makes you angry. What next?",
    image:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1000",
    options:[
      {icon:"💬",text:"Pause, calm down and explain how you feel.",good:true,why:"A calm response makes it easier to understand each other."},
      {icon:"😡",text:"Send an angry message immediately.",good:false,why:"Reacting in anger can make the disagreement worse."}
    ],
    lesson:"Recognize your emotions, pause and communicate respectfully."
  },
  {
    id:"team",category:"people",tag:"TEAMWORK",
    title:"Your team project",
    description:"One team member is not completing their assigned work.",
    image:"https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000",
    options:[
      {icon:"🤝",text:"Talk to them and find out how to help.",good:true,why:"Communication helps the team understand the problem and share responsibility."},
      {icon:"😤",text:"Complain about them in the group chat.",good:false,why:"Blaming someone without talking to them may create more conflict."}
    ],
    lesson:"Good teamwork needs communication, fairness and shared responsibility."
  },
  {
    id:"failure",category:"self",tag:"RESILIENCE",
    title:"You did not get the result you wanted",
    description:"You worked hard, but your test score is lower than expected.",
    image:"https://images.unsplash.com/photo-1453738773917-9c3eff1db985?w=1000",
    options:[
      {icon:"📈",text:"Review mistakes and make a new study plan.",good:true,why:"Learning from mistakes helps you improve next time."},
      {icon:"🙁",text:"Give up because you are not good at it.",good:false,why:"One result does not define your ability or your future."}
    ],
    lesson:"Resilience means learning from setbacks and trying again."
  },
  {
    id:"privacy",category:"digital",tag:"ONLINE RESPECT",
    title:"Sharing someone's photograph",
    description:"A classmate's funny photograph is sent to your group. What should you do?",
    image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000",
    options:[
      {icon:"📲",text:"Forward it to more groups.",good:false,why:"Sharing without permission can hurt someone's privacy and dignity."},
      {icon:"🛡️",text:"Do not forward it. Respect their privacy.",good:true,why:"Respect and consent matter online too."}
    ],
    lesson:"Think about privacy before posting, forwarding or sharing."
  },
  {
    id:"honesty",category:"school",tag:"INTEGRITY",
    title:"You notice a classmate cheating",
    description:"During a test, you notice someone looking at another student's answers.",
    image:"https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1000",
    options:[
      {icon:"🤫",text:"Join in because everyone is doing it.",good:false,why:"Dishonesty does not make an unfair action acceptable."},
      {icon:"✋",text:"Focus on your own work and follow school rules.",good:true,why:"Integrity means doing the right thing even when it is difficult."}
    ],
    lesson:"Be honest, take responsibility and follow fair rules."
  },
  {
    id:"help",category:"school",tag:"EMPATHY",
    title:"Someone is sitting alone",
    description:"A student in your class is often left out during group activities.",
    image:"https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1000",
    options:[
      {icon:"👋",text:"Invite them to join your group.",good:true,why:"Inclusion helps people feel welcome and valued."},
      {icon:"🚶",text:"Ignore them and continue as usual.",good:false,why:"A small gesture can make a big difference to someone."}
    ],
    lesson:"Empathy means noticing how others may feel and responding with care."
  }
];

const stories = [
  {
    id:"s1",title:"The Screenshot",tag:"Digital Responsibility",
    image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000",
    paragraphs:[
      "Riya received a screenshot of a private conversation in her class group.",
      "Some friends asked her to forward it. She knew the person in the screenshot had not given permission.",
      "Riya decided not to share it. She asked her friends to respect the person's privacy.",
      "The conversation stopped spreading. Riya realized that being responsible online is just as important as being responsible offline."
    ],
    question:"What was Riya's thoughtful decision?",
    answers:["Forward it to more groups.","Respect privacy and not share it.","Post it publicly."],
    correct:1,
    lesson:"Digital responsibility includes privacy, consent and thinking before sharing."
  },
  {
    id:"s2",title:"The Last-Minute Project",tag:"Time Management",
    image:"https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1000",
    paragraphs:[
      "Aman had two weeks to complete a group project. He kept postponing his part.",
      "As the deadline got closer, he felt stressed and his teammates were worried.",
      "He spoke honestly to his group, divided his remaining work into smaller tasks and set a timetable.",
      "The team finished the project. Aman learned that planning early makes difficult tasks easier."
    ],
    question:"What helped Aman manage the project?",
    answers:["Ignoring the deadline.","Making a plan and communicating.","Waiting until the last hour."],
    correct:1,
    lesson:"Break large tasks into smaller steps and communicate when you need help."
  },
  {
    id:"s3",title:"A Different Opinion",tag:"Communication",
    image:"https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000",
    paragraphs:[
      "During a class discussion, Neha suggested one idea. Her teammate suggested something different.",
      "At first, Neha wanted everyone to follow her suggestion.",
      "Then she listened to the other idea. The group combined both suggestions and created a better solution.",
      "Neha discovered that listening does not mean giving up your opinion. It means being open to learning."
    ],
    question:"What made the group stronger?",
    answers:["Listening and combining ideas.","Ignoring different opinions.","Arguing until someone gave up."],
    correct:0,
    lesson:"Respectful communication makes room for different ideas."
  }
];

const questions = [
  {q:"A friend shares a password with you. What is the safest response?",a:["Use it to log in.","Keep it private and advise them to change it if exposed.","Share it with others."],c:1,why:"Passwords are private. Never share or misuse someone else's account."},
  {q:"You have several assignments due this week. What should you do first?",a:["Make a priority list and plan your time.","Ignore all of them.","Start whichever looks easiest and forget the rest."],c:0,why:"Prioritizing helps you use your time effectively."},
  {q:"A teammate disagrees with your idea. What is a good response?",a:["Listen and discuss both ideas.","Stop talking to them.","Make fun of their suggestion."],c:0,why:"Respectful discussion helps a team make better decisions."},
  {q:"You feel overwhelmed before an exam. What can help?",a:["Stay awake all night.","Take a short break, plan revision and get enough rest.","Avoid studying completely."],c:1,why:"A realistic plan and proper rest support learning."},
  {q:"You see a hurtful comment about someone online. What is responsible?",a:["Add another hurtful comment.","Share it everywhere.","Avoid spreading it and report it if appropriate."],c:2,why:"Do not amplify online harm. Use reporting tools when needed."},
  {q:"You make a mistake in a group task. What should you do?",a:["Blame another person.","Acknowledge it and help correct it.","Hide the mistake."],c:1,why:"Taking responsibility builds trust."},
  {q:"Someone tells you a personal problem. What should you do?",a:["Listen respectfully and avoid gossip.","Tell everyone.","Laugh at them."],c:0,why:"Empathy includes listening and respecting confidentiality."},
  {q:"Your plans change unexpectedly. What is a useful response?",a:["Panic and give up.","Blame everyone.","Adapt your plan and focus on what you can control."],c:2,why:"Adaptability helps you handle unexpected situations."}
];

const missions = [
  {id:"m1",icon:"📅",title:"Plan your day",desc:"Write down three priorities for today."},
  {id:"m2",icon:"📵",title:"Take a screen break",desc:"Spend 30 minutes away from unnecessary screens."},
  {id:"m3",icon:"💬",title:"Listen actively",desc:"Listen to someone without interrupting."},
  {id:"m4",icon:"🤝",title:"Include someone",desc:"Invite someone to join a conversation or activity."},
  {id:"m5",icon:"🧘",title:"Pause before reacting",desc:"Take a few slow breaths when you feel stressed."},
  {id:"m6",icon:"🔐",title:"Check your privacy",desc:"Review one online privacy or security setting."},
  {id:"m7",icon:"🙏",title:"Show appreciation",desc:"Thank someone who helped you today."},
  {id:"m8",icon:"📚",title:"Reflect and improve",desc:"Think of one thing you learned from a mistake."}
];

const achievements = [
  {icon:"🌱",name:"First Step",desc:"Earn your first star.",test:s=>s.stars>=1},
  {icon:"🧠",name:"Thoughtful Mind",desc:"Explore 3 decisions.",test:s=>s.decisions.length>=3},
  {icon:"🎯",name:"Challenge Starter",desc:"Pass 3 challenges.",test:s=>s.passed>=3},
  {icon:"📖",name:"Story Explorer",desc:"Complete a story quiz.",test:s=>s.stories.length>=1},
  {icon:"⚡",name:"Action Taker",desc:"Complete 3 missions.",test:s=>s.missions.length>=3},
  {icon:"⭐",name:"Star Collector",desc:"Earn 10 stars.",test:s=>s.stars>=10},
  {icon:"🏅",name:"Life Skills Champion",desc:"Earn 25 stars.",test:s=>s.stars>=25},
  {icon:"🌳",name:"Growing Strong",desc:"Explore 7 decisions.",test:s=>s.decisions.length>=7}
];

const KEY="lifeSkillsLabSeniorV1";
const emptyState={stars:0,decisions:[],stories:[],missions:[],passed:0,questionIndex:0};
let state=loadState();
let activeDecision=null;
let activeStory=null;
let activeFilter="all";
let questionLocked=false;

function loadState(){
  try{
    return {...emptyState,...JSON.parse(localStorage.getItem(KEY)||"{}")};
  }catch{
    return {...emptyState};
  }
}

function save(){
  try{localStorage.setItem(KEY,JSON.stringify(state));}
  catch(error){console.warn("Progress could not be saved.",error);}
  updateStats();
}

function notify(message){
  const toast=document.getElementById("toast");
  toast.textContent=message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer=setTimeout(()=>toast.classList.remove("show"),2300);
}

function award(amount,message){
  state.stars+=amount;
  save();
  notify(`⭐ +${amount} star${amount>1?"s":""}! ${message}`);
}

function showPage(id){
  const page=document.getElementById(id);
  if(!page)return;
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  page.classList.add("active");
  document.querySelectorAll(".nav").forEach(b=>b.classList.toggle("active",b.dataset.page===id));

  if(id==="decisions")renderDecisions();
  if(id==="stories")renderStories();
  if(id==="challenges")renderChallenge();
  if(id==="missions")renderMissions();
  if(id==="progress")renderProgress();
  updateStats();
  window.scrollTo({top:0,behavior:"smooth"});
}

function photo(url,alt){
  return `<div class="photo"><img src="${url}" alt="${alt}" loading="lazy"></div>`;
}

function renderDecisions(){
  const list=activeFilter==="all"?situations:situations.filter(s=>s.category===activeFilter);
  document.getElementById("decisionGrid").innerHTML=list.map(s=>`
    <article class="decision-card">
      ${photo(s.image,s.title)}
      <div class="card-body">
        <span class="chip">${s.tag}</span>
        <h3>${s.title}</h3>
        <p>${s.description}</p>
        <div class="card-foot">
          <span class="done">${state.decisions.includes(s.id)?"✓ Explored":""}</span>
          <button class="small-btn" data-action="open-decision" data-id="${s.id}">Explore →</button>
        </div>
      </div>
    </article>
  `).join("");
}

function openDecision(id){
  activeDecision=situations.find(s=>s.id===id);
  if(!activeDecision)return;
  const s=activeDecision;
  document.getElementById("decisionContent").innerHTML=`
    <article class="detail-card">
      <div class="detail-image">${`<img src="${s.image}" alt="${s.title}">`}</div>
      <div class="observe">👀 OBSERVE: What is happening in this situation?</div>
      <span class="chip">${s.tag}</span>
      <h1>${s.title}</h1>
      <p>${s.description}</p>
      <h3>What would YOU do?</h3>
      <div class="option-grid">
        ${s.options.map((o,i)=>`
          <button class="option" data-action="decision-answer" data-index="${i}">
            <span class="option-icon">${o.icon}</span>${o.text}
          </button>
        `).join("")}
      </div>
      <div class="feedback" id="decisionFeedback"></div>
      <div class="lesson" id="decisionLesson" hidden></div>
    </article>`;
  showPage("decisionDetail");
}

function answerDecision(index){
  if(!activeDecision)return;
  const s=activeDecision;
  const option=s.options[index];
  const feedback=document.getElementById("decisionFeedback");
  const lesson=document.getElementById("decisionLesson");
  feedback.className="feedback show "+(option.good?"good":"retry");
  feedback.innerHTML=option.good
    ?`🌟 <b>Thoughtful decision!</b><br>${option.why}`
    :`💭 <b>Think about the impact.</b><br>${option.why}<br><br>Try again and consider which choice is safer and more respectful.`;
  lesson.hidden=false;
  lesson.innerHTML=`<b>💡 SKILL TO REMEMBER</b><br>${s.lesson}`;

  if(option.good&&!state.decisions.includes(s.id)){
    state.decisions.push(s.id);
    award(2,"Decision explored!");
  }else if(option.good){
    notify("Good thinking! You have explored this one already.");
  }
  document.querySelectorAll("#decisionContent .option").forEach(b=>b.disabled=true);
}

function renderStories(){
  document.getElementById("storyGrid").innerHTML=stories.map(s=>`
    <article class="story-card">
      ${photo(s.image,s.title)}
      <div class="card-body">
        <span class="chip">${s.tag}</span>
        <h3>${s.title}</h3>
        <p>A short real-life inspired story. Can you spot the life skill?</p>
        <div class="card-foot">
          <span class="done">${state.stories.includes(s.id)?"✓ Completed":""}</span>
          <button class="small-btn" data-action="open-story" data-id="${s.id}">Read story →</button>
        </div>
      </div>
    </article>
  `).join("");
}

function openStory(id){
  activeStory=stories.find(s=>s.id===id);
  if(!activeStory)return;
  const s=activeStory;
  document.getElementById("storyContent").innerHTML=`
    <article class="story-reader">
      <img src="${s.image}" alt="${s.title}">
      <p><span class="chip">${s.tag}</span></p>
      <h2>${s.title}</h2>
      ${s.paragraphs.map(p=>`<p>${p}</p>`).join("")}
      <div class="story-quiz">
        <b>🤔 ${s.question}</b>
        <div class="answer-list">
          ${s.answers.map((a,i)=>`<button class="answer" data-action="story-answer" data-index="${i}">${a}</button>`).join("")}
        </div>
        <div class="feedback" id="storyFeedback"></div>
        <div class="lesson" id="storyLesson" hidden></div>
      </div>
    </article>`;
  showPage("storyDetail");
}

function answerStory(index){
  if(!activeStory)return;
  const s=activeStory;
  const correct=index===s.correct;
  const feedback=document.getElementById("storyFeedback");
  const lesson=document.getElementById("storyLesson");
  feedback.className="feedback show "+(correct?"good":"retry");
  feedback.textContent=correct?"🌟 Correct! You understood the story.":"💡 Not quite. Read the story again and think about the character's choice.";
  if(correct){
    lesson.hidden=false;
    lesson.innerHTML=`<b>💡 STORY LESSON</b><br>${s.lesson}`;
    document.querySelectorAll("#storyContent .answer").forEach(b=>b.disabled=true);
    if(!state.stories.includes(s.id)){
      state.stories.push(s.id);
      award(2,"Story completed!");
    }
  }
}

function renderChallenge(){
  const index=state.questionIndex%questions.length;
  const q=questions[index];
  questionLocked=false;
  document.getElementById("challengeBox").innerHTML=`
    <div class="challenge-meta"><span>CHALLENGE ${index+1} / ${questions.length}</span><span>⭐ ${state.stars}</span></div>
    <div class="track"><div style="width:${(index+1)/questions.length*100}%"></div></div>
    <div style="font-size:40px">🧩</div>
    <h2>${q.q}</h2>
    <p>Choose the best response.</p>
    <div class="answer-list">
      ${q.a.map((a,i)=>`<button class="answer" data-action="challenge-answer" data-index="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("")}
    </div>
    <div class="feedback" id="challengeFeedback"></div>
    <button class="primary" id="nextQuestion" data-action="next-question" hidden>Next challenge →</button>
  `;
}

function answerChallenge(index){
  if(questionLocked)return;
  questionLocked=true;
  const q=questions[state.questionIndex%questions.length];
  const correct=index===q.c;
  const feedback=document.getElementById("challengeFeedback");
  feedback.className="feedback show "+(correct?"good":"retry");
  feedback.innerHTML=correct?`🌟 Correct! ${q.why}`:`💡 Good try! ${q.why}`;
  document.querySelectorAll("#challengeBox .answer").forEach((b,i)=>{
    b.disabled=true;
    if(i===q.c)b.style.borderColor="#35a875";
  });
  if(correct){
    state.passed++;
    award(1,"Challenge passed!");
  }else save();
  document.getElementById("nextQuestion").hidden=false;
  document.getElementById("nextQuestion").textContent="Next challenge →";
}

function nextQuestion(){
  state.questionIndex=(state.questionIndex+1)%questions.length;
  save();
  renderChallenge();
}

function renderMissions(){
  document.getElementById("missionGrid").innerHTML=missions.map(m=>{
    const complete=state.missions.includes(m.id);
    return `<article class="mission-card">
      <div class="mission-icon">${m.icon}</div>
      <h3>${m.title}</h3><p>${m.desc}</p>
      <button class="mission-btn ${complete?"completed":""}" data-action="complete-mission" data-id="${m.id}" ${complete?"disabled":""}>
        ${complete?"✓ Completed":"I did this today"}
      </button>
    </article>`;
  }).join("");
}

function completeMission(id){
  if(state.missions.includes(id))return;
  state.missions.push(id);
  award(1,"Mission completed!");
  renderMissions();
}

function renderProgress(){
  const stages=[
    {min:0,icon:"🌱",title:"Your growth journey begins!",message:"Every skill starts with practice."},
    {min:5,icon:"🌿",title:"You're growing!",message:"Your effort is beginning to show."},
    {min:10,icon:"🌷",title:"Keep blooming!",message:"Your thoughtful choices are building strong habits."},
    {min:20,icon:"🌳",title:"Growing stronger!",message:"Look how far you have come!"},
    {min:35,icon:"🌳🌸",title:"A flourishing journey!",message:"Keep using your skills in everyday life."}
  ];
  const current=[...stages].reverse().find(s=>state.stars>=s.min);
  const next=stages.find(s=>s.min>state.stars);
  document.getElementById("plant").textContent=current.icon;
  document.getElementById("progressTitle").textContent=current.title;
  document.getElementById("progressMessage").textContent=current.message;
  const percent=next?((state.stars-current.min)/(next.min-current.min))*100:100;
  document.getElementById("progressBar").style.width=percent+"%";
  document.getElementById("progressLabel").textContent=next
    ?`${state.stars} stars • ${next.min-state.stars} to next stage`
    :`${state.stars} stars • Excellent progress!`;

  document.getElementById("achievementGrid").innerHTML=achievements.map(a=>{
    const unlocked=a.test(state);
    return `<article class="achievement ${unlocked?"unlocked":""}">
      <div class="medal">${a.icon}</div><h3>${a.name}</h3><p>${a.desc}</p>
      <small>${unlocked?"✓ Unlocked":"🔒 Keep practicing"}</small>
    </article>`;
  }).join("");
}

function updateStats(){
  const values={
    stars:state.stars,
    level:"Level "+(1+Math.floor(state.stars/10)),
    homeStars:state.stars,
    homeDecisions:state.decisions.length,
    homeChallenges:state.passed,
    homeMissions:state.missions.length
  };
  Object.entries(values).forEach(([id,value])=>{
    const el=document.getElementById(id);
    if(el)el.textContent=value;
  });
}

function handleClick(event){
  const pageButton=event.target.closest("[data-page]");
  if(pageButton){
    event.preventDefault();
    showPage(pageButton.dataset.page);
    return;
  }
  const filter=event.target.closest("[data-filter]");
  if(filter){
    activeFilter=filter.dataset.filter;
    document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===filter));
    renderDecisions();
    return;
  }
  const action=event.target.closest("[data-action]");
  if(!action)return;
  switch(action.dataset.action){
    case "open-decision":openDecision(action.dataset.id);break;
    case "decision-answer":answerDecision(Number(action.dataset.index));break;
    case "open-story":openStory(action.dataset.id);break;
    case "story-answer":answerStory(Number(action.dataset.index));break;
    case "challenge-answer":answerChallenge(Number(action.dataset.index));break;
    case "next-question":nextQuestion();break;
    case "complete-mission":completeMission(action.dataset.id);break;
  }
}

function init(){
  document.addEventListener("click",handleClick);
  const quotes=[
    "Your habits shape your future. Start with one small choice.",
    "Confidence grows when you keep trying.",
    "Listening is also a form of leadership.",
    "You cannot control every situation, but you can choose your response.",
    "A thoughtful choice today can make tomorrow better."
  ];
  document.getElementById("quoteText").textContent=quotes[new Date().getDate()%quotes.length];
  renderDecisions();
  renderStories();
  renderMissions();
  renderProgress();
  updateStats();
  console.log("LIFE SKILLS LAB Senior Edition is ready!");
}

if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",init);
}else{
  init();
}
