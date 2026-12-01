
/* =====================================
   KEYBOARD LEARNING LAB
===================================== */

// ---------- NAVIGATION ----------

const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll(".page");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    pages.forEach(p => p.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.page).classList.add("active");
  });
});


// ---------- KEYBOARD DATA ----------

// MAIN KEYBOARD - LEFT SIDE

const mainRows = [
  [
    ["Esc", "control"],
    ["F1", "function"], ["F2", "function"],
    ["F3", "function"], ["F4", "function"],
    ["F5", "function"], ["F6", "function"],
    ["F7", "function"], ["F8", "function"],
    ["F9", "function"], ["F10", "function"],
    ["F11", "function"], ["F12", "function"]
  ],
  [
    ["`", "punctuation"], ["1", ""], ["2", ""],
    ["3", ""], ["4", ""], ["5", ""], ["6", ""],
    ["7", ""], ["8", ""], ["9", ""], ["0", ""],
    ["-", "punctuation"], ["=", "punctuation"],
    ["Backspace", "control", "wide"]
  ],
  [
    ["Tab", "control", "wide"],
    ["Q", ""], ["W", ""], ["E", ""], ["R", ""],
    ["T", ""], ["Y", ""], ["U", ""], ["I", ""],
    ["O", ""], ["P", ""], ["[", "punctuation"],
    ["]", "punctuation"], ["\\", "punctuation"]
  ],
  [
    ["Caps Lock", "control", "wide"],
    ["A", ""], ["S", ""], ["D", ""], ["F", ""],
    ["G", ""], ["H", ""], ["J", ""], ["K", ""],
    ["L", ""], [";", "punctuation"],
    ["'", "punctuation"], ["Enter", "control", "wide"]
  ],
  [
    ["Shift", "control", "extra-wide"],
    ["Z", ""], ["X", ""], ["C", ""], ["V", ""],
    ["B", ""], ["N", ""], ["M", ""],
    [",", "punctuation"], [".", "punctuation"],
    ["/", "punctuation"],
    ["Shift", "control", "extra-wide"]
  ],
  [
    ["Ctrl", "control", "wide"],
    ["Win", "windows"],
    ["Alt", "control", "wide"],
    ["Space", "control", "space"],
    ["Alt", "control", "wide"],
    ["Ctrl", "control", "wide"]
  ]
];


// COMMAND AND NAVIGATION - MIDDLE

const sideRows = [
  [
    ["PrtSc", "command"],
    ["Scroll", "command"],
    ["Pause", "command"]
  ],
  [
    ["Insert", "command"],
    ["Home", "navigation"],
    ["PgUp", "navigation"]
  ],
  [
    ["Delete", "command"],
    ["End", "navigation"],
    ["PgDn", "navigation"]
  ],
  [],
  [
    ["", ""],
    ["↑", "navigation"],
    ["", ""]
  ],
  [
    ["←", "navigation"],
    ["↓", "navigation"],
    ["→", "navigation"]
  ]
];


// NUMERIC KEYPAD - RIGHT SIDE

const numRows = [
  [
    ["Num", "numeric"],
    ["/", "numeric"],
    ["*", "numeric"],
    ["-", "numeric"]
  ],
  [
    ["7", "numeric"],
    ["8", "numeric"],
    ["9", "numeric"],
    ["+", "numeric", "double"]
  ],
  [
    ["4", "numeric"],
    ["5", "numeric"],
    ["6", "numeric"]
  ],
  [
    ["1", "numeric"],
    ["2", "numeric"],
    ["3", "numeric"],
    ["Enter", "numeric", "double"]
  ],
  [
    ["0", "numeric", "double"],
    [".", "numeric"]
  ]
];


// ---------- KEY INFORMATION ----------

const keyDescriptions = {
  "Esc": {
    title: "Escape Key",
    category: "Control Key",
    description: "The Escape key is commonly used to cancel an operation, close a menu or exit certain modes.",
    example: "Press Esc to close an open menu in many applications."
  },
  "F1": {
    title: "F1 - Help Key",
    category: "Function Key",
    description: "F1 is commonly used to open the Help section of a program.",
    example: "Press F1 in many desktop applications to access help."
  },
  "F2": {
    title: "F2 - Rename",
    category: "Function Key",
    description: "F2 is commonly used to rename a selected file or folder in Windows.",
    example: "Select a file and press F2 to rename it."
  },
  "F3": {
    title: "F3 - Search",
    category: "Function Key",
    description: "F3 is commonly used to search for files or information in certain applications.",
    example: "Use F3 to find items in supported programs."
  },
  "F4": {
    title: "F4 - Function",
    category: "Function Key",
    description: "F4 performs different functions in different programs.",
    example: "Alt + F4 closes the active window in Windows."
  },
  "F5": {
    title: "F5 - Refresh",
    category: "Function Key",
    description: "F5 is commonly used to refresh or reload a webpage.",
    example: "Press F5 in a browser to reload the current page."
  },
  "F6": {
    title: "F6 - Navigation",
    category: "Function Key",
    description: "F6 can move focus between different areas of an application.",
    example: "In many browsers, F6 moves focus to the address bar."
  },
  "F7": {
    title: "F7 - Function",
    category: "Function Key",
    description: "F7 has different uses depending on the program.",
    example: "In some word processors, F7 opens spelling and grammar checking."
  },
  "F8": {
    title: "F8 - Function",
    category: "Function Key",
    description: "F8 performs special functions in certain programs and startup environments.",
    example: "Its use depends on the computer and software."
  },
  "F9": {
    title: "F9 - Function",
    category: "Function Key",
    description: "F9 is used for specific operations in certain applications.",
    example: "Its function changes depending on the software."
  },
  "F10": {
    title: "F10 - Menu Key",
    category: "Function Key",
    description: "F10 commonly activates the menu bar in many applications.",
    example: "Press F10 to focus the menu bar in supported programs."
  },
  "F11": {
    title: "F11 - Full Screen",
    category: "Function Key",
    description: "F11 commonly switches a browser between normal and full-screen modes.",
    example: "Press F11 in many browsers to enter or leave full screen."
  },
  "F12": {
    title: "F12 - Function",
    category: "Function Key",
    description: "F12 performs different tasks depending on the application.",
    example: "In many browsers, F12 opens developer tools."
  },
  "Tab": {
    title: "Tab Key",
    category: "Control Key",
    description: "The Tab key moves the cursor to the next field or inserts a tab space in supported applications.",
    example: "Use Tab to move between form fields."
  },
  "Caps Lock": {
    title: "Caps Lock",
    category: "Control Key",
    description: "Caps Lock switches continuous uppercase typing on or off.",
    example: "Turn Caps Lock on to type HELLO instead of hello."
  },
  "Shift": {
    title: "Shift Key",
    category: "Control Key",
    description: "Shift is used with other keys to type uppercase letters and alternative symbols.",
    example: "Shift + A produces A."
  },
  "Ctrl": {
    title: "Control Key",
    category: "Control Key",
    description: "Ctrl is used in combination with other keys to perform shortcuts.",
    example: "Ctrl + C copies selected content."
  },
  "Alt": {
    title: "Alt Key",
    category: "Control Key",
    description: "Alt is used with other keys to access commands and shortcuts.",
    example: "Alt + Tab switches between open windows."
  },
  "Backspace": {
    title: "Backspace Key",
    category: "Control Key",
    description: "Backspace removes the character to the left of the cursor.",
    example: "Type CAT, then press Backspace to remove T."
  },
  "Enter": {
    title: "Enter / Return Key",
    category: "Control Key",
    description: "Enter executes a command or moves the cursor to the next line in a text document.",
    example: "Press Enter to start a new line."
  },
  "Space": {
    title: "Spacebar",
    category: "Control Key",
    description: "The Spacebar inserts a blank space between words.",
    example: "HELLO WORLD uses the Spacebar between the two words."
  },
  "Win": {
    title: "Windows Key",
    category: "Windows Key",
    description: "The Windows key is usually marked with the Windows logo. It opens the Start menu on Windows-compatible keyboards.",
    example: "Press the Windows key to open the Start menu."
  },
  "PrtSc": {
    title: "Print Screen",
    category: "Command Key",
    description: "Print Screen is commonly used to capture screenshots.",
    example: "Press PrtSc to capture the screen on supported Windows setups."
  },
  "Scroll": {
    title: "Scroll Lock",
    category: "Command Key",
    description: "Scroll Lock changes scrolling behaviour in some applications.",
    example: "It has limited use in many modern programs."
  },
  "Pause": {
    title: "Pause / Break",
    category: "Command Key",
    description: "Pause/Break is a special key with uses in some legacy programs and system operations.",
    example: "Its function depends on the operating system and application."
  },
  "Insert": {
    title: "Insert Key",
    category: "Command Key",
    description: "Insert can switch between inserting text and overwriting existing text in applications that support this mode.",
    example: "In overwrite mode, new text replaces existing characters."
  },
  "Delete": {
    title: "Delete Key",
    category: "Command Key",
    description: "Delete removes selected items or the character to the right of the cursor.",
    example: "Place the cursor before a letter and press Delete."
  },
  "Home": {
    title: "Home Key",
    category: "Navigation Key",
    description: "Home moves the cursor to the beginning of a line or document, depending on the application.",
    example: "Press Home to move to the beginning of a line."
  },
  "End": {
    title: "End Key",
    category: "Navigation Key",
    description: "End moves the cursor to the end of a line or document.",
    example: "Press End to move to the end of a line."
  },
  "PgUp": {
    title: "Page Up",
    category: "Navigation Key",
    description: "Page Up scrolls up by approximately one screen at a time in many applications.",
    example: "Use PgUp to move towards the previous section of a document."
  },
  "PgDn": {
    title: "Page Down",
    category: "Navigation Key",
    description: "Page Down scrolls down by approximately one screen at a time in many applications.",
    example: "Use PgDn to move down through a document."
  },
  "↑": {
    title: "Up Arrow",
    category: "Navigation Key",
    description: "The Up Arrow moves the cursor or selection upward.",
    example: "Use it to move to the previous line."
  },
  "↓": {
    title: "Down Arrow",
    category: "Navigation Key",
    description: "The Down Arrow moves the cursor or selection downward.",
    example: "Use it to move to the next line."
  },
  "←": {
    title: "Left Arrow",
    category: "Navigation Key",
    description: "The Left Arrow moves the cursor or selection towards the left.",
    example: "Use it to move to the previous character."
  },
  "→": {
    title: "Right Arrow",
    category: "Navigation Key",
    description: "The Right Arrow moves the cursor or selection towards the right.",
    example: "Use it to move to the next character."
  },
  "Num": {
    title: "Num Lock",
    category: "Numeric Keypad",
    description: "Num Lock switches the numeric keypad between number-entry mode and other navigation functions on many keyboards.",
    example: "Turn Num Lock on to type numbers using the numeric keypad."
  }
};


// ---------- KEYBOARD GENERATOR ----------

const keyboard = document.getElementById("keyboard");

keyboard.innerHTML = `
  <div class="keyboard-layout">
    <div class="main-board" id="mainBoard"></div>
    <div class="side-board" id="sideBoard"></div>
    <div class="numpad" id="numPad"></div>
  </div>
`;

function createKeyboardRows(rows, container) {

  rows.forEach(row => {

    const rowElement = document.createElement("div");
    rowElement.className = "key-row";

    row.forEach(([label, category, size]) => {

      const button = document.createElement("button");

      button.className = "key";
      button.textContent = label;
      button.dataset.category = category || "letter";
      button.dataset.key = label;

      if (category) button.classList.add(category);
      if (size) button.classList.add(size);

      // Empty positions are used for spacing only
      if (!label) {
        button.style.visibility = "hidden";
        button.disabled = true;
      } else {
        button.addEventListener("click", () => {
          selectKey(button, label, category);
        });
      }

      rowElement.appendChild(button);
    });

    container.appendChild(rowElement);
  });
}

createKeyboardRows(mainRows, document.getElementById("mainBoard"));
createKeyboardRows(sideRows, document.getElementById("sideBoard"));
createKeyboardRows(numRows, document.getElementById("numPad"));


// ---------- KEY SELECTION ----------

function selectKey(button, label, category) {

  document.querySelectorAll(".key").forEach(key => {
    key.classList.remove("selected");
  });

  button.classList.add("selected");

  const data = keyDescriptions[label];

  const categoryNames = {
    function: "Function Key",
    control: "Control Key",
    command: "Command Key",
    navigation: "Navigation Key",
    windows: "Windows Key",
    punctuation: "Punctuation Key",
    numeric: "Numeric Keypad"
  };

  const title = data?.title || label + " Key";

  const group = data?.category ||
    categoryNames[category] || "Keyboard Key";

  const description = data?.description ||
    (category === "punctuation"
      ? "This key is used to type punctuation marks or symbols. Punctuation marks help make sentences clear and grammatically correct."
      : category === "numeric"
      ? "This key is part of the numeric keypad. It is useful for entering numbers and performing calculations."
      : "This is a character key used for typing text and symbols.");

  const example = data?.example ||
    (category === "punctuation"
      ? "Try using this key while typing a sentence."
      : category === "numeric"
      ? "Try entering numbers using the numeric keypad."
      : "Press this key while typing in a text editor.");

  document.getElementById("infoSymbol").textContent =
    label === "Space" ? "␣" : label;

  document.getElementById("infoCategory").textContent =
    group.toUpperCase();

  document.getElementById("infoTitle").textContent = title;

  document.getElementById("infoDescription").textContent =
    description;

  const exampleBox = document.getElementById("infoExample");

  exampleBox.replaceChildren();

  const strong = document.createElement("strong");
  strong.textContent = "TRY IT: ";

  exampleBox.append(strong, document.createTextNode(example));
}


// ---------- CATEGORY FILTER ----------

document.querySelectorAll(".filter").forEach(filter => {

  filter.addEventListener("click", () => {

    document.querySelectorAll(".filter").forEach(f =>
      f.classList.remove("active")
    );

    filter.classList.add("active");

    const selected = filter.dataset.filter;

    document.querySelectorAll(".key").forEach(key => {

      const match =
        selected === "all" ||
        key.dataset.category === selected;

      key.classList.toggle("dimmed", !match);
    });

  });
});


// ---------- LEARNING CORNER ----------

const lessons = [
  {
    icon: "🟣",
    title: "Function Keys",
    text: "Keys labelled F1 to F12 perform specific functions in a computer program. Their functions may differ from one program to another.",
    example: "F1 – Help in many programs.",
    category: "function"
  },
  {
    icon: "🔴",
    title: "Control Keys",
    text: "Keys such as CTRL, SHIFT, SPACEBAR, ALT, CAPS LOCK and TAB are used independently or with other keys to perform specific functions.",
    example: "Ctrl + C – Copy.",
    category: "control"
  },
  {
    icon: "🔵",
    title: "Command Keys",
    text: "Keys such as INSERT, DELETE and BACKSPACE perform specific commands or operations within an application.",
    example: "Delete – Remove a character or selected item.",
    category: "command"
  },
  {
    icon: "🟠",
    title: "Navigation Keys",
    text: "These keys help move the cursor or navigate through text and documents. Arrow keys, Home, End, Page Up and Page Down belong to this group.",
    example: "Home – Beginning of a line.",
    category: "navigation"
  },
  {
    icon: "🟢",
    title: "Windows Key",
    text: "The Windows key is often identified by the Windows logo and is found on Windows-compatible keyboards.",
    example: "Windows key – Opens the Start menu.",
    category: "windows"
  },
  {
    icon: "🟡",
    title: "Punctuation Keys",
    text: "These keys type punctuation marks such as colon, semicolon, question mark, single quotation mark and double quotation mark.",
    example: "?, ;, : and quotation marks.",
    category: "punctuation"
  },
  {
    icon: "🔢",
    title: "Numeric Keypad",
    text: "The numeric keypad is a group of number keys, usually on the right side of a full-sized keyboard. It is useful for entering numbers.",
    example: "Num Lock – Enables numeric entry on many keyboards.",
    category: "numeric"
  }
];

const learningGrid = document.getElementById("learningGrid");

lessons.forEach(lesson => {

  const card = document.createElement("article");
  card.className = "lesson-card";

  card.innerHTML = `
    <div class="lesson-icon">${lesson.icon}</div>
    <h3>${lesson.title}</h3>
    <p>${lesson.text}</p>
    <div class="lesson-example">${lesson.example}</div>
    <button>Explore these keys →</button>
  `;

  card.querySelector("button").addEventListener("click", () => {

    document.querySelector('[data-page="explorer"]').click();

    document.querySelector(
      `.filter[data-filter="${lesson.category}"]`
    ).click();

    document.getElementById("keyboard").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

  });

  learningGrid.appendChild(card);
});


// ---------- TYPING PRACTICE ----------

const practiceTexts = [
  "The keyboard is an input device.",
  "Press Enter to move to a new line.",
  "Function keys are labelled from F1 to F12.",
  "The Spacebar inserts spaces between words.",
  "Use the arrow keys to move the cursor.",
  "The Windows key opens the Start menu."
];

let practiceIndex = 0;
let startTime = null;
let timerInterval = null;

const typingInput = document.getElementById("typingInput");

function loadPractice() {

  typingInput.value = "";
  typingInput.disabled = false;

  document.getElementById("targetText").textContent =
    practiceTexts[practiceIndex];

  document.getElementById("practiceLevel").textContent =
    `LEVEL ${String(practiceIndex + 1).padStart(2, "0")}`;

  document.getElementById("accuracy").textContent = "100%";
  document.getElementById("typedCount").textContent = "0";
  document.getElementById("timer").textContent = "0s";
  document.getElementById("typingProgress").style.width = "0%";

  document.getElementById("practiceMessage").textContent =
    "Start typing to begin your challenge!";

  startTime = null;
  clearInterval(timerInterval);
}

typingInput.addEventListener("input", () => {

  const target = practiceTexts[practiceIndex];
  const typed = typingInput.value;

  if (!startTime && typed.length > 0) {

    startTime = Date.now();

    timerInterval = setInterval(() => {
      const seconds = Math.floor((Date.now() - startTime) / 1000);
      document.getElementById("timer").textContent = seconds + "s";
    }, 1000);

  }

  let correct = 0;

  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === target[i]) correct++;
  }

  const accuracy = typed.length === 0
    ? 100
    : Math.round((correct / typed.length) * 100);

  const progress = Math.min(
    100,
    Math.round((typed.length / target.length) * 100)
  );

  document.getElementById("accuracy").textContent =
    accuracy + "%";

  document.getElementById("typedCount").textContent =
    typed.length;

  document.getElementById("typingProgress").style.width =
    progress + "%";

  const message = document.getElementById("practiceMessage");

  if (typed === target) {

    clearInterval(timerInterval);
    typingInput.disabled = true;

    message.textContent =
      "🎉 Excellent! You completed this typing challenge!";

  } else if (typed.length > target.length) {

    message.textContent =
      "Check your typing. You entered extra characters.";

  } else if (target.startsWith(typed)) {

    message.textContent = "✓ Correct so far! Keep going.";

  } else {

    message.textContent =
      "Some characters do not match. Check your typing!";
  }
});

document.getElementById("nextPractice").addEventListener("click", () => {

  practiceIndex = (practiceIndex + 1) % practiceTexts.length;
  loadPractice();

});

document.getElementById("resetPractice").addEventListener(
  "click",
  loadPractice
);


// ---------- QUIZ DATA ----------

const questions = [
  {
    q: "Which key is commonly used to get help in many programs?",
    options: ["F1", "F5", "F10", "F12"],
    answer: "F1",
    explanation: "F1 commonly opens the Help section."
  },
  {
    q: "Which key is used to type a blank space?",
    options: ["Enter", "Spacebar", "Shift", "Tab"],
    answer: "Spacebar",
    explanation: "The Spacebar inserts blank spaces between words."
  },
  {
    q: "Which key opens the Start menu in Windows?",
    options: ["Alt", "Ctrl", "Windows Key", "Delete"],
    answer: "Windows Key",
    explanation: "The Windows key opens the Start menu."
  },
  {
    q: "Which key removes the character to the left of the cursor?",
    options: ["Delete", "Backspace", "Home", "End"],
    answer: "Backspace",
    explanation: "Backspace removes the character to the left."
  },
  {
    q: "Which key is commonly used to refresh a webpage?",
    options: ["F1", "F2", "F5", "F8"],
    answer: "F5",
    explanation: "F5 commonly reloads a webpage."
  },
  {
    q: "Which keys help move the cursor in different directions?",
    options: ["Function Keys", "Arrow Keys", "Command Keys", "Numeric Keys"],
    answer: "Arrow Keys",
    explanation: "Arrow keys move the cursor up, down, left and right."
  },
  {
    q: "Which key moves the cursor to the beginning of a line?",
    options: ["End", "Delete", "Home", "Insert"],
    answer: "Home",
    explanation: "Home commonly moves the cursor to the beginning of a line."
  },
  {
    q: "Which key switches continuous uppercase typing on or off?",
    options: ["Shift", "Tab", "Caps Lock", "Alt"],
    answer: "Caps Lock",
    explanation: "Caps Lock controls continuous uppercase typing."
  },
  {
    q: "Which key is useful for entering numbers quickly?",
    options: ["Numeric Keypad", "Function Keys", "Navigation Keys", "Escape"],
    answer: "Numeric Keypad",
    explanation: "The numeric keypad is designed for number entry."
  },
  {
    q: "Which key is used to move the cursor to the next line in a text document?",
    options: ["Spacebar", "Enter", "Ctrl", "F1"],
    answer: "Enter",
    explanation: "Enter moves the cursor to a new line in a text document."
  }
];


// ---------- QUIZ ENGINE ----------

let questionIndex = 0;
let score = 0;
let answered = false;

const quizCard = document.getElementById("quizCard");
const quizResult = document.getElementById("quizResult");
const optionsContainer = document.getElementById("options");
const nextQuestion = document.getElementById("nextQuestion");

function loadQuestion() {

  answered = false;

  const current = questions[questionIndex];

  document.getElementById("questionCount").textContent =
    `QUESTION ${questionIndex + 1} / ${questions.length}`;

  document.getElementById("questionNumber").textContent =
    String(questionIndex + 1).padStart(2, "0");

  document.getElementById("questionText").textContent = current.q;

  document.getElementById("quizProgress").style.width =
    ((questionIndex / questions.length) * 100) + "%";

  document.getElementById("quizFeedback").textContent = "";

  nextQuestion.textContent = "Check Answer";
  nextQuestion.disabled = true;

  optionsContainer.innerHTML = "";

  current.options.forEach(option => {

    const button = document.createElement("button");
    button.className = "option";
    button.textContent = option;

    button.addEventListener("click", () => {

      if (answered) return;

      answered = true;

      const isCorrect = option === current.answer;

      if (isCorrect) score++;

      optionsContainer.querySelectorAll(".option").forEach(btn => {

        btn.disabled = true;

        if (btn.textContent === current.answer) {
          btn.classList.add("correct");
        } else if (btn === button) {
          btn.classList.add("wrong");
        }

      });

      const feedback = document.getElementById("quizFeedback");

      feedback.style.color = isCorrect ? "#49dfae" : "#ff8294";

      feedback.textContent = isCorrect
        ? "✓ Correct! " + current.explanation
        : "✕ Not quite. " + current.explanation;

      nextQuestion.disabled = false;

      nextQuestion.textContent =
        questionIndex === questions.length - 1
          ? "View Results →"
          : "Next Question →";

    });

    optionsContainer.appendChild(button);
  });
}

nextQuestion.addEventListener("click", () => {

  if (!answered) return;

  questionIndex++;

  if (questionIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }

});

function showResult() {

  quizCard.classList.add("hidden");
  quizResult.classList.remove("hidden");

  const percentage = Math.round(
    (score / questions.length) * 100
  );

  document.getElementById("resultScore").textContent =
    `${score}/${questions.length}`;

  document.getElementById("resultTitle").textContent =
    percentage >= 80 ? "Excellent Work!" :
    percentage >= 50 ? "Good Effort!" : "Keep Practising!";

  document.getElementById("resultMessage").textContent =
    percentage >= 80
      ? "Fantastic! You understand the keyboard very well."
      : percentage >= 50
      ? "Nice attempt! Review the lessons and try again."
      : "Don't worry! Explore the keyboard and learn step by step.";

  document.getElementById("quizProgress").style.width = "100%";
}

function restartQuiz() {

  questionIndex = 0;
  score = 0;
  answered = false;

  quizResult.classList.add("hidden");
  quizCard.classList.remove("hidden");

  loadQuestion();
}

document.getElementById("restartQuiz").addEventListener(
  "click",
  restartQuiz
);


// ---------- INITIALIZE ----------

loadPractice();
loadQuestion();
