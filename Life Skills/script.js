
/* ==========================================
   LIFE SKILLS LAB
   Classes 6–8 | Interactive Learning
========================================== */

const situations = [
  {
    id: "class1",
    category: "Classroom",
    title: "The Talking Moment",
    emoji: "🏫",
    color: "",
    description: "Your teacher is explaining an important lesson.",
    scene: "Your friend starts talking to you about a cricket match while the teacher is teaching. What would you do?",
    options: [
      "Start discussing the match with your friend.",
      "Politely tell your friend to talk during the break.",
      "Shout at your friend to stop talking."
    ],
    answer: 1,
    explanation: "Excellent thinking! You respected your teacher and your classmates. Everyone deserves a peaceful environment to learn. You can enjoy the conversation during the break.",
    lesson: "Respect means allowing others to learn without unnecessary disturbance."
  },
  {
    id: "lab1",
    category: "Computer Lab",
    title: "Entering the Computer Lab",
    emoji: "💻",
    color: "green-bg",
    description: "Your class is entering the computer laboratory.",
    scene: "You are excited to use the computers. Your friends are running, shouting and pushing each other to reach their favourite systems.",
    options: [
      "Run quickly and grab your favourite computer.",
      "Join your friends in making noise.",
      "Walk calmly, find your assigned system and get ready."
    ],
    answer: 2,
    explanation: "Wonderful choice! Walking calmly helps prevent accidents and keeps the lab comfortable for everyone.",
    lesson: "A responsible student takes care of shared spaces and equipment."
  },
  {
    id: "lab2",
    category: "Computer Lab",
    title: "The Computer Problem",
    emoji: "🖥️",
    color: "green-bg",
    description: "Something unexpected happens on your computer.",
    scene: "While working on a project, your computer suddenly shows an error. You feel frustrated.",
    options: [
      "Press random buttons repeatedly.",
      "Inform your teacher and wait for guidance.",
      "Switch off the computer immediately."
    ],
    answer: 1,
    explanation: "Great decision! Asking for help is a responsible action. Randomly changing settings could create more problems.",
    lesson: "Being responsible also means knowing when to ask for help."
  },
  {
    id: "school1",
    category: "School Life",
    title: "The School Corridor",
    emoji: "🚶",
    color: "orange-bg",
    description: "You are walking to your next classroom.",
    scene: "Your friends are running and pushing each other in the corridor. You need to reach your class.",
    options: [
      "Walk calmly and give others enough space.",
      "Run along with them.",
      "Push through the crowd."
    ],
    answer: 0,
    explanation: "Excellent! Walking calmly prevents accidents and helps everyone move safely.",
    lesson: "Discipline includes caring about other people's safety."
  },
  {
    id: "friend1",
    category: "Friendship",
    title: "A Classmate's Mistake",
    emoji: "🤝",
    color: "pink-bg",
    description: "Your classmate makes a mistake while answering.",
    scene: "A student gives the wrong answer in class. Some children start laughing.",
    options: [
      "Laugh along with everyone.",
      "Make another joke about the answer.",
      "Encourage the student and allow them to try again."
    ],
    answer: 2,
    explanation: "Wonderful! Everyone makes mistakes while learning. Your encouragement can give someone the confidence to try again.",
    lesson: "Kindness makes classrooms safer places to learn."
  },
  {
    id: "resp1",
    category: "Responsibility",
    title: "The Classroom Mess",
    emoji: "🧹",
    color: "green-bg",
    description: "You notice paper lying around after an activity.",
    scene: "The classroom floor is untidy after a group activity. You notice some paper near your desk.",
    options: [
      "Ignore it because someone else will clean it.",
      "Pick up the paper and put it in the correct bin.",
      "Throw more paper on the floor."
    ],
    answer: 1,
    explanation: "Fantastic! You took responsibility for your surroundings, even though you didn't create all the mess.",
    lesson: "Responsibility begins with small actions."
  },
  {
    id: "class2",
    category: "Classroom",
    title: "Waiting for Your Turn",
    emoji: "🙋",
    description: "You know the answer to a question.",
    scene: "Your teacher asks a question. You are very excited because you know the answer, but another student is speaking.",
    options: [
      "Shout out the answer immediately.",
      "Wait and raise your hand.",
      "Interrupt the other student."
    ],
    answer: 1,
    explanation: "Excellent! Waiting for your turn shows respect for other people's ideas and gives everyone a chance to participate.",
    lesson: "Listening is just as important as speaking."
  },
  {
    id: "friend2",
    category: "Friendship",
    title: "A New Student",
    emoji: "🌈",
    color: "pink-bg",
    description: "A new student joins your class.",
    scene: "A new student is sitting alone during lunch. They don't know anyone yet.",
    options: [
      "Ignore them.",
      "Laugh because they are alone.",
      "Introduce yourself and invite them to join you."
    ],
    answer: 2,
    explanation: "That's thoughtful! A small friendly gesture can help someone feel welcome and included.",
    lesson: "Kindness is making others feel that they belong."
  },
  {
    id: "resp2",
    category: "Responsibility",
    title: "The Missed Homework",
    emoji: "📚",
    description: "You forgot to complete your homework.",
    scene: "You reach school and remember that you forgot to complete your homework.",
    options: [
      "Make up an excuse.",
      "Honestly explain what happened and take responsibility.",
      "Copy another student's work."
    ],
    answer: 1,
    explanation: "Good choice! Being honest helps build trust. You can accept the mistake and make a plan to complete your work.",
    lesson: "Responsible people accept mistakes and work to improve."
  }
];

const stories = [
  {
    id: "story1",
    title: "The Noisy Computer Lab",
    emoji: "💻",
    color: "green-bg",
    subtitle: "A story about shared spaces and respect",
    paragraphs: [
      "It was computer lab day! Aarav and his friends were very excited. As soon as they entered the laboratory, everyone started talking loudly and moving between computers.",
      "Their teacher, Ms. Meera, asked them to settle down. Aarav noticed that one student was struggling to understand the instructions because of all the noise.",
      "Aarav decided to sit at his assigned computer, listen carefully and help his friend understand the task quietly.",
      "Soon, other students followed his example. The lab became calm, and everyone completed their work successfully.",
      "At the end of the class, Ms. Meera smiled and said, 'Today you learned something important. A good computer lab is not just about computers. It is also about how we behave together.'"
    ],
    lesson: "A peaceful shared environment helps everyone learn. Good behaviour is something we practise, not something we demand from others.",
    question: "What helped the students complete their work?",
    choices: [
      "Having the fastest computers.",
      "Working calmly and respecting the shared space.",
      "Talking loudly with friends."
    ],
    answer: 1
  },
  {
    id: "story2",
    title: "The Invisible Helper",
    emoji: "🌟",
    color: "orange-bg",
    subtitle: "A story about responsibility",
    paragraphs: [
      "Riya always waited for someone to tell her what to do. She kept her desk untidy and left her books everywhere.",
      "One day, she noticed that the classroom looked messy after an art activity. Nobody was cleaning up.",
      "She remembered that everyone used the classroom, so she began putting away the materials and picking up the paper.",
      "Her friends joined her. In just a few minutes, the classroom looked wonderful.",
      "Riya realised that being responsible did not mean waiting for instructions. Sometimes, it meant noticing what needed to be done and taking the first step."
    ],
    lesson: "Responsibility means doing your part, even when nobody asks you to.",
    question: "What did Riya discover?",
    choices: [
      "Only teachers should keep classrooms clean.",
      "Responsibility starts with our own actions.",
      "Cleaning is always someone else's job."
    ],
    answer: 1
  },
  {
    id: "story3",
    title: "The Power of One Kind Word",
    emoji: "💛",
    color: "pink-bg",
    subtitle: "A story about empathy and friendship",
    paragraphs: [
      "During a science activity, Kiran gave an incorrect answer. A few classmates laughed, and Kiran became quiet.",
      "His friend Dev noticed that Kiran looked upset. Instead of joining the laughter, Dev said, 'It's okay! We are all learning. Let's try together.'",
      "They looked at the question again and discovered the correct answer.",
      "The next day, Kiran confidently participated in another activity. He even helped a different classmate who was struggling.",
      "One kind sentence had made a big difference. Kiran learned that mistakes were part of learning, and Dev learned that kindness can spread."
    ],
    lesson: "The way we treat others can change how they feel. Choose words that encourage, not hurt.",
    question: "What did Dev do when Kiran made a mistake?",
    choices: [
      "He laughed with everyone.",
      "He ignored Kiran.",
      "He encouraged Kiran to try again."
    ],
    answer: 2
  }
];

const challenges = [
  {
    q: "Your teacher is explaining a new topic. You have a doubt. What should you do?",
    options: ["Interrupt immediately.", "Raise your hand and wait for your turn.", "Start talking to your friend."],
    answer: 1,
    why: "Raising your hand lets the teacher know you have a question without disturbing the explanation."
  },
  {
    q: "You finish your computer activity before everyone else. What is a thoughtful action?",
    options: ["Start disturbing others.", "Play games loudly.", "Check your work or help quietly if permitted."],
    answer: 2,
    why: "Using your time wisely allows others to finish their learning too."
  },
  {
    q: "Someone accidentally drops their books in the corridor. What would you do?",
    options: ["Help pick them up.", "Walk away laughing.", "Kick the books."],
    answer: 0,
    why: "Helping someone in a small moment shows empathy."
  },
  {
    q: "You accidentally damage a classroom item. What should you do?",
    options: ["Hide it.", "Blame another student.", "Tell the teacher honestly."],
    answer: 2,
    why: "Honesty and accepting responsibility help solve problems."
  },
  {
    q: "Your friend asks you to share another student's private information. What should you do?",
    options: ["Share it with everyone.", "Respect their privacy.", "Post it online."],
    answer: 1,
    why: "Respecting privacy is an important life skill, both offline and online."
  },
  {
    q: "You disagree with a classmate during a group activity. What should you do?",
    options: ["Listen and explain your opinion politely.", "Shout until they agree.", "Stop cooperating."],
    answer: 0,
    why: "Respectful communication helps people work together even when they disagree."
  },
  {
    q: "The school bell rings and your classroom is untidy. What should you do?",
    options: ["Leave everything behind.", "Wait for someone else.", "Help put away the shared materials."],
    answer: 2,
    why: "Shared spaces belong to everyone, so everyone can help care for them."
  },
  {
    q: "You feel angry because someone disagrees with you. What is a good first step?",
    options: ["Take a breath and speak calmly.", "Insult the person.", "Push them."],
    answer: 0,
    why: "Pausing before reacting helps you express feelings without hurting others."
  }
];

const dailyHabits = [
  {
    title: "Listen Before You Speak 👂",
    description: "Today, practise giving others your full attention. Good listening shows respect.",
    steps: [
      "Keep your attention on the person speaking.",
      "Avoid interrupting.",
      "Wait for your turn to share your thoughts."
    ],
    reflection: "How do you feel when someone listens to you carefully?"
  },
  {
    title: "Keep Your Learning Space Ready 📚",
    description: "Take a few minutes to organize your books, desk and learning materials.",
    steps: [
      "Arrange your books and notebooks.",
      "Keep unnecessary items away.",
      "Leave your desk clean and ready."
    ],
    reflection: "Does an organized space help you concentrate?"
  },
  {
    title: "Make Someone Feel Welcome 💛",
    description: "A small friendly gesture can make another person's day better.",
    steps: [
      "Greet someone politely.",
      "Include a classmate in an activity.",
      "Use encouraging words."
    ],
    reflection: "How might your kind action make someone feel?"
  },
  {
    title: "Walk Safely in School 🚶",
    description: "Practise moving calmly through corridors and shared spaces.",
    steps: [
      "Walk instead of running.",
      "Give others enough space.",
      "Avoid pushing or blocking pathways."
    ],
    reflection: "How does walking safely protect everyone?"
  },
  {
    title: "Be Honest About Mistakes 🌱",
    description: "Today, practise taking responsibility instead of making excuses.",
    steps: [
      "Recognize when something goes wrong.",
      "Tell the truth.",
      "Think about how to improve next time."
    ],
    reflection: "Why does honesty help people trust each other?"
  },
  {
    title: "Use Technology Responsibly 💻",
    description: "Practise being a thoughtful computer and internet user.",
    steps: [
      "Follow instructions before using a computer.",
      "Respect other people's files and devices.",
      "Ask for help when something goes wrong."
    ],
    reflection: "Why should we take care of devices that everyone shares?"
  },
  {
    title: "Pause Before You React 🧠",
    description: "When something annoys you, give yourself a moment to think.",
    steps: [
      "Take a slow breath.",
      "Think about the consequences of your action.",
      "Choose a calm and respectful response."
    ],
    reflection: "How can a small pause prevent a bigger problem?"
  }
];

/* ==========================================
   PROGRESS & STORAGE
========================================== */

const STORAGE_KEY = "lifeSkillsLab_v1";

function loadProgress() {
  const defaults = {
    completed: [],
    stories: [],
    stars: 0,
    dailyDates: [],
    dailyCount: 0
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && typeof saved === "object"
      ? { ...defaults, ...saved }
      : defaults;
  } catch {
    return defaults;
  }
}

let progress = loadProgress();

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.warn("Progress could not be saved.", error);
  }
}

function completeActivity(id, points = 10) {
  if (progress.completed.includes(id)) return false;

  progress.completed.push(id);
  progress.stars += points;
  saveProgress();
  updateDashboard();
  return true;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* ==========================================
   NAVIGATION
========================================== */

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");

  document.querySelectorAll("[data-page]").forEach(button => {
    button.classList.toggle("active", button.dataset.page === pageId);
  });

  document.getElementById("situationGrid").classList.remove("hidden");
  document.getElementById("situationDetail").classList.add("hidden");
  document.getElementById("storyGrid").classList.remove("hidden");
  document.getElementById("storyReader").classList.add("hidden");

  if (pageId === "challenges") startChallenge();
  if (pageId === "daily") renderDaily();
  if (pageId === "garden") renderGarden();
  if (pageId === "progress") renderAchievements();

  updateDashboard();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

/* ==========================================
   HOME DASHBOARD
========================================== */

function updateDashboard() {
  const completed = progress.completed.length;
  const stars = progress.stars;
  const percentage = Math.min(100, Math.round(completed / situations.length * 100));

  document.getElementById("topStars").textContent = stars;
  document.getElementById("homeCompleted").textContent = completed;
  document.getElementById("homeStars").textContent = stars + " ⭐";
  document.getElementById("homeProgressBar").style.width = percentage + "%";

  document.getElementById("homeProgressText").textContent =
    completed === 0
      ? "Your journey starts here!"
      : completed >= situations.length
        ? "Amazing! You explored all life situations!"
        : `You've explored ${completed} of ${situations.length} situations. Keep going!`;

  document.getElementById("totalStars").textContent = stars;
  document.getElementById("totalActivities").textContent = completed;
  document.getElementById("totalStories").textContent = progress.stories.length;
  document.getElementById("totalDaily").textContent = progress.dailyCount;
}

/* ==========================================
   LIFE SITUATIONS
========================================== */

function renderSituations(category = "All") {
  const grid = document.getElementById("situationGrid");
  const filtered = situations.filter(item =>
    category === "All" || item.category === category
  );

  grid.innerHTML = filtered.map(item => {
    const done = progress.completed.includes(item.id);

    return `
      <article class="situation-card" onclick="openSituation('${item.id}')">
        <div class="card-visual ${item.color || ""}">
          ${item.emoji}
        </div>
        <div class="card-content">
          <span class="category-label">${item.category.toUpperCase()}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <div class="card-bottom">
            <span>${done ? "✓ Completed" : "Think & choose"}</span>
            <span class="card-arrow">Explore →</span>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function openSituation(id) {
  const item = situations.find(s => s.id === id);
  if (!item) return;

  document.getElementById("situationGrid").classList.add("hidden");

  const detail = document.getElementById("situationDetail");
  detail.classList.remove("hidden");

  const done = progress.completed.includes(id);

  document.getElementById("situationContent").innerHTML = `
    <div class="detail-hero">
      <span class="detail-emoji">${item.emoji}</span>
      <div>
        <span class="category-label">${item.category.toUpperCase()}</span>
        <h2>${item.title}</h2>
        <p>${item.description}</p>
      </div>
    </div>

    <div class="eyebrow">IMAGINE THIS SITUATION</div>
    <h3 class="question-title">${item.scene}</h3>

    <div class="eyebrow">WHAT WOULD YOU DO?</div>
    <div class="choice-list" id="situationChoices">
      ${item.options.map((option, i) => `
        <button class="choice-btn" data-option="${i}">
          <span class="choice-letter">${String.fromCharCode(65+i)}</span>
          ${option}
        </button>
      `).join("")}
    </div>

    <div id="situationFeedback"></div>
    ${done ? '<p class="small-note" style="margin-top:15px">⭐ You have already earned the reward for this activity.</p>' : ""}
  `;

  document.querySelectorAll("#situationChoices .choice-btn").forEach(button => {
    button.addEventListener("click", () => {
      checkSituation(id, Number(button.dataset.option));
    });
  });

  detail.scrollIntoView({ behavior: "smooth", block: "start" });
}

function checkSituation(id, selected) {
  const item = situations.find(s => s.id === id);
  const buttons = document.querySelectorAll("#situationChoices button");
  const feedback = document.getElementById("situationFeedback");

  if (!item || !feedback || feedback.dataset.answered) return;

  feedback.dataset.answered = "true";

  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === item.answer) button.classList.add("correct");
    if (i === selected && selected !== item.answer) button.classList.add("wrong");
  });

  const correct = selected === item.answer;

  if (correct) {
    const firstTime = completeActivity(id, 10);
    feedback.innerHTML = `
      <div class="feedback-box">
        <h3>🌟 Excellent choice!</h3>
        <p>${item.explanation}</p>
        <p><strong>Life lesson:</strong> ${item.lesson}</p>
        <p>${firstTime ? "⭐ +10 stars earned!" : "You've already earned your stars for this situation."}</p>
      </div>
    `;
    showToast(firstTime ? "Wonderful! +10 stars ⭐" : "Good to revisit this lesson!");
  } else {
    feedback.innerHTML = `
      <div class="feedback-box">
        <h3>💡 Let's think about it!</h3>
        <p>${item.explanation}</p>
        <p><strong>Life lesson:</strong> ${item.lesson}</p>
        <p>Try another answer when you're ready. Learning is about understanding, not being perfect!</p>
        <button class="primary-btn" style="margin-top:12px" onclick="retrySituation('${id}')">Try Again ↻</button>
      </div>
    `;
  }
}

function retrySituation(id) {
  openSituation(id);
}

function closeSituation() {
  document.getElementById("situationDetail").classList.add("hidden");
  document.getElementById("situationGrid").classList.remove("hidden");
}

/* ==========================================
   STORY TIME
========================================== */

function renderStories() {
  document.getElementById("storyGrid").innerHTML = stories.map(story => `
    <article class="story-card" onclick="openStory('${story.id}')">
      <div class="card-visual ${story.color}">${story.emoji}</div>
      <div class="card-content">
        <span class="category-label">STORY & LIFE LESSON</span>
        <h3>${story.title}</h3>
        <p>${story.subtitle}</p>
        <div class="card-bottom">
          <span>${progress.stories.includes(story.id) ? "✓ Read" : "Read story"}</span>
          <span class="card-arrow">Open →</span>
        </div>
      </div>
    </article>
  `).join("");
}

function openStory(id) {
  const story = stories.find(s => s.id === id);
  if (!story) return;

  document.getElementById("storyGrid").classList.add("hidden");
  document.getElementById("storyReader").classList.remove("hidden");

  document.getElementById("storyContent").innerHTML = `
    <div class="detail-hero">
      <span class="detail-emoji">${story.emoji}</span>
      <div>
        <span class="category-label">A LIFE SKILLS STORY</span>
        <h2>${story.title}</h2>
        <p>${story.subtitle}</p>
      </div>
    </div>

    <div class="story-body">
      ${story.paragraphs.map(p => `<p>${p}</p>`).join("")}
    </div>

    <div class="lesson-box">
      <strong>🌟 THE BIG LESSON</strong>
      <p>${story.lesson}</p>
    </div>

    <h3 class="question-title">${story.question}</h3>

    <div class="choice-list">
      ${story.choices.map((choice,i) => `
        <button class="choice-btn" data-story-option="${i}">
          <span class="choice-letter">${String.fromCharCode(65+i)}</span>
          ${choice}
        </button>
      `).join("")}
    </div>
    <div id="storyFeedback"></div>
  `;

  document.querySelectorAll("[data-story-option]").forEach(button => {
    button.addEventListener("click", () => {
      checkStory(id, Number(button.dataset.storyOption));
    });
  });

  document.getElementById("storyReader").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function checkStory(id, selected) {
  const story = stories.find(s => s.id === id);
  const buttons = document.querySelectorAll("[data-story-option]");
  const feedback = document.getElementById("storyFeedback");

  if (!story || feedback.dataset.answered) return;

  feedback.dataset.answered = "true";

  buttons.forEach((button,i) => {
    button.disabled = true;
    if (i === story.answer) button.classList.add("correct");
    if (i === selected && selected !== story.answer) button.classList.add("wrong");
  });

  if (selected === story.answer) {
    const firstTime = !progress.stories.includes(id);
    if (firstTime) {
      progress.stories.push(id);
      progress.stars += 15;
      saveProgress();
      updateDashboard();
    }

    feedback.innerHTML = `
      <div class="feedback-box">
        <h3>🌟 You understood the story!</h3>
        <p>${story.lesson}</p>
        <p>${firstTime ? "⭐ +15 stars earned!" : "You've already earned your story reward."}</p>
      </div>
    `;
    showToast(firstTime ? "Story completed! +15 stars ⭐" : "Great understanding!");
  } else {
    feedback.innerHTML = `
      <div class="feedback-box">
        <h3>💭 Think about the story again.</h3>
        <p>Remember what the character did and what happened next.</p>
        <button class="primary-btn" style="margin-top:12px" onclick="retryStory('${id}')">Try Again ↻</button>
      </div>
    `;
  }
}

function retryStory(id) {
  openStory(id);
}

function closeStory() {
  document.getElementById("storyReader").classList.add("hidden");
  document.getElementById("storyGrid").classList.remove("hidden");
}

/* ==========================================
   QUICK CHALLENGES
========================================== */

let challengeOrder = [];
let challengeIndex = 0;
let challengeScore = 0;
let challengeAnswered = false;

function startChallenge() {
  challengeOrder = [...challenges.keys()];
  challengeIndex = 0;
  challengeScore = 0;
  renderChallenge();
}

function renderChallenge() {
  const content = document.getElementById("challengeContent");
  const total = challengeOrder.length;

  if (challengeIndex >= total) {
    finishChallenge();
    return;
  }

  const question = challenges[challengeOrder[challengeIndex]];
  challengeAnswered = false;

  document.getElementById("challengeCounter").textContent =
    `Question ${challengeIndex + 1} of ${total}`;

  document.getElementById("challengeBar").style.width =
    (challengeIndex / total * 100) + "%";

  content.innerHTML = `
    <div class="challenge-question">
      ${question.q}
    </div>
    <div class="challenge-answers">
      ${question.options.map((option,i) => `
        <button class="challenge-answer" data-answer="${i}">
          ${String.fromCharCode(65+i)}. ${option}
        </button>
      `).join("")}
    </div>
    <div id="challengeFeedback"></div>
  `;

  document.querySelectorAll(".challenge-answer").forEach(button => {
    button.addEventListener("click", () => {
      answerChallenge(Number(button.dataset.answer));
    });
  });
}

function answerChallenge(selected) {
  if (challengeAnswered) return;
  challengeAnswered = true;

  const question = challenges[challengeOrder[challengeIndex]];
  const buttons = document.querySelectorAll(".challenge-answer");
  const feedback = document.getElementById("challengeFeedback");
  const correct = selected === question.answer;

  if (correct) challengeScore++;

  buttons.forEach((button,i) => {
    button.disabled = true;
    if (i === question.answer) button.classList.add("correct");
    if (i === selected && !correct) button.classList.add("wrong");
  });

  feedback.innerHTML = `
    <div class="feedback-box">
      <h3>${correct ? "🎉 That's right!" : "💡 Good try!"}</h3>
      <p>${question.why}</p>
      <button class="primary-btn" style="margin-top:14px" onclick="nextChallenge()">
        ${challengeIndex === challenges.length-1 ? "See My Results →" : "Next Question →"}
      </button>
    </div>
  `;
}

function nextChallenge() {
  challengeIndex++;
  renderChallenge();
}

function finishChallenge() {
  document.getElementById("challengeCounter").textContent = "Challenge complete!";
  document.getElementById("challengeBar").style.width = "100%";

  const firstTime = !progress.completed.includes("quickChallenge");

  if (firstTime) {
    completeActivity("quickChallenge", challengeScore * 2);
  }

  document.getElementById("challengeContent").innerHTML = `
    <div style="text-align:center;padding:30px 5px">
      <div style="font-size:75px">🏆</div>
      <h2 style="font-size:26px;margin:12px 0">You did it!</h2>
      <p style="font-size:20px;font-weight:900;color:#5579ed">
        ${challengeScore} / ${challenges.length} Correct
      </p>
      <p style="color:#77839a;margin:15px 0;line-height:1.7">
        ${challengeScore === challenges.length
          ? "Amazing! You made thoughtful decisions throughout the challenge."
          : "Every question is an opportunity to learn something new. Keep practising!"}
      </p>
      <p style="font-size:12px;color:#39ad83;font-weight:900">
        ${firstTime ? "⭐ Your stars have been added!" : "You've already received your challenge reward."}
      </p>
      <button class="primary-btn" onclick="startChallenge()" style="margin-top:18px">
        Play Again ↻
      </button>
    </div>
  `;
}

/* ==========================================
   DAILY HABIT
========================================== */

function getTodayKey() {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth()+1).padStart(2,"0"),
    String(now.getDate()).padStart(2,"0")
  ].join("-");
}

function getDailyIndex() {
  const now = new Date();
  const start = new Date(now.getFullYear(),0,0);
  const day = Math.floor((now - start) / 86400000);
  return day % dailyHabits.length;
}

function renderDaily() {
  const habit = dailyHabits[getDailyIndex()];
  const today = getTodayKey();
  const done = progress.dailyDates.includes(today);

  document.getElementById("dailyTitle").textContent = habit.title;
  document.getElementById("dailyDescription").textContent = habit.description;
  document.getElementById("dailyReflection").textContent = habit.reflection;

  document.getElementById("dailySteps").innerHTML =
    habit.steps.map((step,i) => `
      <div class="daily-step">${i+1}. ${step}</div>
    `).join("");

  const button = document.getElementById("dailyComplete");
  button.disabled = done;
  button.textContent = done ? "✓ Mission Practised Today" : "I Practised This Today ✓";

  document.getElementById("dailyFeedback").textContent =
    done ? "🌟 Well done! You have recorded today's practice. Come back tomorrow for another habit." : "";
}

function completeDaily() {
  const today = getTodayKey();

  if (progress.dailyDates.includes(today)) return;

  progress.dailyDates.push(today);
  progress.dailyCount++;
  progress.stars += 5;

  saveProgress();
  updateDashboard();
  renderDaily();
  showToast("Daily habit practised! +5 stars ⭐");
}

/* ==========================================
   HABIT GARDEN
========================================== */

function renderGarden() {
  const count = progress.completed.length + progress.stories.length + progress.dailyCount;
  const flowers = Math.min(5, Math.floor(count / 3));
  const seeds = Math.min(5, count);

  const plants = ["🌱","🌿","🌷","🌻","🌳"];

  document.getElementById("gardenPlants").innerHTML =
    plants.map((plant,i) => `
      <div class="plant">${i < flowers ? plant : i < seeds ? "🌱" : "🪴"}</div>
    `).join("");

  document.getElementById("gardenSeeds").textContent = seeds;
  document.getElementById("gardenFlowers").textContent = flowers;
  document.getElementById("gardenPoints").textContent = progress.stars;

  let title = "Your garden is waiting!";
  let message = "Complete your first activity to plant a seed.";

  if (count >= 15) {
    title = "Your garden is flourishing! 🌳";
    message = "Your consistent effort is creating beautiful habits!";
  } else if (count >= 8) {
    title = "Look at your growing garden! 🌻";
    message = "You are making thoughtful choices. Keep it up!";
  } else if (count >= 3) {
    title = "Your seeds are growing! 🌿";
    message = "Every small effort helps your habits grow.";
  } else if (count >= 1) {
    title = "Your first seed is planted! 🌱";
    message = "Great start! Keep practising.";
  }

  document.getElementById("gardenTitle").textContent = title;
  document.getElementById("gardenMessage").textContent = message;
}

/* ==========================================
   ACHIEVEMENTS
========================================== */

const achievements = [
  { icon:"🌱", title:"First Steps", description:"Complete your first activity.", check:() => progress.completed.length >= 1 },
  { icon:"🎯", title:"Thoughtful Thinker", description:"Complete 5 life situations.", check:() => situations.filter(s => progress.completed.includes(s.id)).length >= 5 },
  { icon:"📖", title:"Story Explorer", description:"Read and understand all 3 stories.", check:() => progress.stories.length >= 3 },
  { icon:"⚡", title:"Challenge Champion", description:"Complete the quick challenge.", check:() => progress.completed.includes("quickChallenge") },
  { icon:"🌞", title:"Habit Builder", description:"Practise daily habits 3 times.", check:() => progress.dailyCount >= 3 },
  { icon:"⭐", title:"Star Collector", description:"Earn 100 stars.", check:() => progress.stars >= 100 },
  { icon:"🌳", title:"Growing Every Day", description:"Complete 15 learning activities.", check:() => progress.completed.length + progress.stories.length + progress.dailyCount >= 15 }
];

function renderAchievements() {
  updateDashboard();

  const unlocked = achievements.filter(a => a.check()).length;

  document.getElementById("studentTitle").textContent =
    unlocked >= 7 ? "Life Skills Champion 🏆" :
    unlocked >= 5 ? "Thoughtful Role Model 🌟" :
    unlocked >= 3 ? "Growing Learner 🌱" :
    unlocked >= 1 ? "Curious Explorer 🔍" :
    "Curious Learner";

  document.getElementById("studentMessage").textContent =
    `${unlocked} of ${achievements.length} achievements unlocked. Keep growing at your own pace!`;

  document.getElementById("achievementItems").innerHTML =
    achievements.map(item => {
      const earned = item.check();

      return `
        <div class="achievement-item ${earned ? "" : "locked"}">
          <span>${earned ? item.icon : "🔒"}</span>
          <div>
            <strong>${item.title}</strong>
            <small>${item.description}</small>
          </div>
          <span>${earned ? "✓" : "○"}</span>
        </div>
      `;
    }).join("");
}

/* ==========================================
   FILTERS & INITIALIZATION
========================================== */

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("selected");
    });

    button.classList.add("selected");
    renderSituations(button.dataset.category);
  });
});

function initializeApp() {
  renderSituations();
  renderStories();
  updateDashboard();
  renderDaily();
  renderGarden();
  renderAchievements();
}

initializeApp();
