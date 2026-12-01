
const stages = [
  {
    id: "lexical",
    title: "Lexical Analysis",
    description: "Break a sentence into individual words and understand its structure.",
    eyebrow: "STAGE 01 / WORD ANALYSIS"
  },
  {
    id: "syntactic",
    title: "Syntactic Analysis",
    description: "Check the grammatical arrangement and relationships between words.",
    eyebrow: "STAGE 02 / GRAMMAR ANALYSIS"
  },
  {
    id: "semantic",
    title: "Semantic Analysis",
    description: "Check whether a sentence expresses a logical meaning.",
    eyebrow: "STAGE 03 / MEANING ANALYSIS"
  },
  {
    id: "discourse",
    title: "Discourse Integration",
    description: "Connect sentences to understand their relationship and context.",
    eyebrow: "STAGE 04 / CONTEXT ANALYSIS"
  },
  {
    id: "pragmatic",
    title: "Pragmatic Analysis",
    description: "Understand the intended meaning using real-world knowledge.",
    eyebrow: "STAGE 05 / INTENTION ANALYSIS"
  }
];

let currentStage = 0;
let completedStages = new Set();

function updateProgress() {
  const count = completedStages.size;

  document.getElementById("progressText").textContent =
    `${count} / 5 completed`;

  document.getElementById("progressFill").style.width =
    `${count * 20}%`;
}

function markCompleted(stage) {
  completedStages.add(stage);
  updateProgress();

  const button = document.querySelector(
    `.stage-btn[data-stage="${stage}"]`
  );

  if (button) {
    button.classList.add("completed");
  }
}

function showStage(index) {
  if (index < 0 || index >= stages.length) return;

  currentStage = index;

  const stage = stages[index];

  document.querySelectorAll(".stage-content").forEach(panel => {
    panel.classList.remove("active");
  });

  document.getElementById(stage.id).classList.add("active");

  document.querySelectorAll(".stage-btn").forEach(button => {
    button.classList.toggle(
      "active",
      Number(button.dataset.stage) === index
    );
  });

  document.getElementById("stageTitle").textContent = stage.title;
  document.getElementById("stageDescription").textContent =
    stage.description;
  document.getElementById("stageEyebrow").textContent =
    stage.eyebrow;
  document.getElementById("stageBadge").textContent =
    `0${index + 1} / 05`;

  document.getElementById("previousBtn").disabled = index === 0;

  document.getElementById("nextBtn").textContent =
    index === 4 ? "Finish Exploring ✓" : "Next Stage →";

  document.getElementById("nextBtn").disabled =
    index === 4 && completedStages.size < 5;

  if (index === 4 && completedStages.size === 5) {
    document.getElementById("nextBtn").disabled = false;
  }

  if (index === 4 && completedStages.size < 5) {
    document.getElementById("nextBtn").disabled = true;
  }

  if (index === 4 && completedStages.size === 5) {
    document.getElementById("nextBtn").textContent = "Explore Again ↻";
  }

  if (index === 4 && completedStages.size < 5) {
    document.getElementById("nextBtn").textContent = "Complete All Stages";
  }

  if (index === 4 && completedStages.size === 5) {
    // All five experiments are completed.
  }

  document.querySelector(".workspace").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// Stage navigation

document.querySelectorAll(".stage-btn").forEach(button => {
  button.addEventListener("click", () => {
    showStage(Number(button.dataset.stage));
  });
});

document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("journey").scrollIntoView({
    behavior: "smooth"
  });
});

document.getElementById("previousBtn").addEventListener("click", () => {
  showStage(currentStage - 1);
});

document.getElementById("nextBtn").addEventListener("click", () => {
  if (currentStage < 4) {
    showStage(currentStage + 1);
  } else if (completedStages.size === 5) {
    resetAll();
    showStage(0);
  }
});

// Sample sentence buttons

document.querySelectorAll(".sample-btn").forEach(button => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.input);
    input.value = button.dataset.text;
    input.focus();
  });
});

// --------------------------------------------------
// STAGE 1: LEXICAL ANALYSIS
// --------------------------------------------------

const lexicalInput = document.getElementById("lexicalInput");
const tokenizeBtn = document.getElementById("tokenizeBtn");
const tokensContainer = document.getElementById("tokens");
const tokenInfo = document.getElementById("tokenInfo");

let currentTokens = [];

const wordDescriptions = {
  the: "Article – introduces a noun.",
  agile: "Adjective – describes the deer.",
  deer: "Noun – names an animal.",
  leaped: "Verb – describes an action.",
  over: "Preposition – shows a relationship.",
  sluggish: "Adjective – describes the bear.",
  bear: "Noun – names an animal.",
  artificial: "Adjective – describes intelligence.",
  intelligence: "Noun – refers to the ability to learn and understand.",
  is: "Verb – a form of the verb 'be'.",
  transforming: "Verb – describes an ongoing action.",
  world: "Noun – names a place or environment.",
  students: "Noun – names people.",
  are: "Verb – a form of the verb 'be'.",
  learning: "Verb – describes an ongoing action.",
  natural: "Adjective – describes language processing.",
  language: "Noun – a system of communication.",
  processing: "Noun – refers to a process."
};

function tokenizeSentence() {
  const sentence = lexicalInput.value.trim();

  if (!sentence) {
    tokenInfo.textContent = "Please enter a sentence first.";
    return;
  }

  currentTokens = sentence.match(
    /[\p{L}\p{N}]+(?:['’][\p{L}]+)*/gu
  ) || [];

  tokensContainer.innerHTML = "";

  currentTokens.forEach((word, index) => {
    const token = document.createElement("button");

    token.className = "token";
    token.textContent = word;
    token.type = "button";

    token.addEventListener("click", () => {
      document.querySelectorAll(".token").forEach(item => {
        item.classList.remove("selected");
      });

      token.classList.add("selected");

      const description =
        wordDescriptions[word.toLowerCase()] ||
        "An individual word identified during lexical analysis.";

      tokenInfo.textContent =
        `Word ${index + 1}: "${word}" — ${description}`;
    });

    tokensContainer.appendChild(token);
  });

  document.getElementById("wordCount").textContent =
    `${currentTokens.length} words`;

  tokenInfo.textContent =
    `Sentence divided into ${currentTokens.length} individual words. Click any word to explore it.`;

  if (currentTokens.length > 0) {
    markCompleted(0);
  }
}

tokenizeBtn.addEventListener("click", tokenizeSentence);

// --------------------------------------------------
// STAGE 2: SYNTACTIC ANALYSIS
// --------------------------------------------------

let selectedSyntax = "wrong";

const grammarSentence = document.getElementById("grammarSentence");

document.querySelectorAll(".choice-btn").forEach(button => {
  button.addEventListener("click", () => {
    selectedSyntax = button.dataset.syntax;

    document.querySelectorAll(".choice-btn").forEach(item => {
      item.classList.remove("selected");
    });

    button.classList.add("selected");

    if (selectedSyntax === "wrong") {
      grammarSentence.innerHTML =
        `The agile deer <span class="error-word">over leaped</span> the sluggish bear.`;
    } else {
      grammarSentence.textContent =
        "The agile deer leaped over the sluggish bear.";
    }

    showResult(
      "grammarResult",
      "?",
      "Ready for analysis?",
      "Click Check Grammar to examine the sentence.",
      ""
    );
  });
});

document.getElementById("grammarBtn").addEventListener("click", () => {
  if (selectedSyntax === "wrong") {
    showResult(
      "grammarResult",
      "✕",
      "Incorrect word arrangement!",
      "The phrase 'over leaped' is not the expected grammatical arrangement. 'Leaped over' is the correct phrase in this example.",
      "error"
    );
  } else {
    showResult(
      "grammarResult",
      "✓",
      "Correct sentence!",
      "The verb 'leaped' is correctly followed by 'over'. The sentence follows the expected word order.",
      "success"
    );

    markCompleted(1);
  }
});

// --------------------------------------------------
// STAGE 3: SEMANTIC ANALYSIS
// --------------------------------------------------

let selectedMeaning = null;

document.querySelectorAll(".meaning-btn").forEach(button => {
  button.addEventListener("click", () => {
    selectedMeaning = button.dataset.meaning;

    document.querySelectorAll(".meaning-btn").forEach(item => {
      item.classList.remove("selected");
    });

    button.classList.add("selected");

    showResult(
      "meaningResult",
      "?",
      "Sentence selected!",
      "Click Analyze Meaning to check its logical meaning.",
      ""
    );
  });
});

document.getElementById("meaningBtn").addEventListener("click", () => {
  if (!selectedMeaning) {
    showResult(
      "meaningResult",
      "!",
      "Choose a sentence first.",
      "Select sentence A or sentence B.",
      "error"
    );
    return;
  }

  if (selectedMeaning === "right") {
    showResult(
      "meaningResult",
      "✓",
      "Meaning makes sense!",
      "The sentence 'The agile deer leaped over the sluggish bear' expresses a logical action.",
      "success"
    );

    markCompleted(2);
  } else {
    showResult(
      "meaningResult",
      "✕",
      "Meaningful expression not found!",
      "In this example, 'over leaped' is not the intended expression. 'Leaped over' communicates the correct action.",
      "error"
    );
  }
});

// --------------------------------------------------
// STAGE 4: DISCOURSE INTEGRATION
// --------------------------------------------------

document.querySelectorAll("[data-discourse]").forEach(button => {
  button.addEventListener("click", () => {
    const answer = button.dataset.discourse;

    document.querySelectorAll("[data-discourse]").forEach(item => {
      item.classList.remove("selected");
    });

    button.classList.add("selected");

    if (answer === "deer") {
      showResult(
        "discourseResult",
        "✓",
        "Correct! The deer.",
        "The previous sentence mentions the deer leaping. In this textbook example, 'it' refers to the deer in the next sentence.",
        "success"
      );

      markCompleted(3);
    } else {
      showResult(
        "discourseResult",
        "✕",
        "Not quite!",
        "Read the previous sentence again. The story describes the deer leaping over the bear, then going into the hedges.",
        "error"
      );
    }
  });
});

// --------------------------------------------------
// STAGE 5: PRAGMATIC ANALYSIS
// --------------------------------------------------

document.querySelectorAll("[data-pragmatic]").forEach(button => {
  button.addEventListener("click", () => {
    const answer = button.dataset.pragmatic;

    document.querySelectorAll("[data-pragmatic]").forEach(item => {
      item.classList.remove("selected");
    });

    button.classList.add("selected");

    if (answer === "correct") {
      showResult(
        "pragmaticResult",
        "✓",
        "Excellent! You understood the intention.",
        "'Hang on' is used here as an expression meaning 'wait a moment'. The speaker does not mean physically holding onto something.",
        "success"
      );

      markCompleted(4);
    } else {
      showResult(
        "pragmaticResult",
        "✕",
        "Think beyond the literal words!",
        "The surrounding expression suggests that the speaker is asking someone to wait.",
        "error"
      );
    }
  });
});

// Shared result display

function showResult(id, symbol, heading, message, status) {
  const panel = document.getElementById(id);

  panel.className = "result-panel";

  if (status) {
    panel.classList.add(status);
  }

  panel.querySelector(".result-symbol").textContent = symbol;
  panel.querySelector("strong").textContent = heading;
  panel.querySelector("p").textContent = message;
}

// --------------------------------------------------
// RESET CURRENT STAGE
// --------------------------------------------------

function resetStage(index) {
  const id = stages[index].id;

  if (index === 0) {
    lexicalInput.value = "The agile deer leaped over the sluggish bear.";
    tokensContainer.innerHTML =
      '<span class="empty-message">Your individual words will appear here.</span>';

    document.getElementById("wordCount").textContent = "0 words";
    tokenInfo.textContent = "Click a word to explore it.";
    currentTokens = [];
  }

  if (index === 1) {
    selectedSyntax = "wrong";

    document.querySelectorAll(".choice-btn").forEach(button => {
      button.classList.toggle(
        "selected",
        button.dataset.syntax === "wrong"
      );
    });

    grammarSentence.innerHTML =
      `The agile deer <span class="error-word">over leaped</span> the sluggish bear.`;

    showResult(
      "grammarResult", "?", "Ready for analysis?",
      "Choose a sentence and click Check Grammar.", ""
    );
  }

  if (index === 2) {
    selectedMeaning = null;

    document.querySelectorAll(".meaning-btn").forEach(button => {
      button.classList.remove("selected");
    });

    document.querySelectorAll(".meaning-status").forEach(item => {
      item.textContent = "?";
    });

    showResult(
      "meaningResult", "?", "Which sentence makes sense?",
      "Select a sentence to begin.", ""
    );
  }

  if (index === 3) {
    document.querySelectorAll("[data-discourse]").forEach(button => {
      button.classList.remove("selected");
    });

    showResult(
      "discourseResult", "?", "Think about the story!",
      "Choose the word that connects the two sentences.", ""
    );
  }

  if (index === 4) {
    document.querySelectorAll("[data-pragmatic]").forEach(button => {
      button.classList.remove("selected");
    });

    showResult(
      "pragmaticResult", "?", "Discover the intended meaning!",
      "Choose what the speaker really means.", ""
    );
  }

  completedStages.delete(index);

  document.querySelector(
    `.stage-btn[data-stage="${index}"]`
  ).classList.remove("completed");

  updateProgress();
  updateNextButton();
}

function updateNextButton() {
  const next = document.getElementById("nextBtn");

  next.disabled = currentStage === 4 && completedStages.size < 5;

  if (currentStage === 4 && completedStages.size === 5) {
    next.textContent = "Explore Again ↻";
  } else if (currentStage === 4) {
    next.textContent = "Complete All Stages";
  } else {
    next.textContent = "Next Stage →";
  }
}

document.getElementById("resetBtn").addEventListener("click", () => {
  resetStage(currentStage);
});

// --------------------------------------------------
// KNOWLEDGE CHECK QUIZ
// --------------------------------------------------

const quizQuestions = [
  {
    question: "Which stage breaks text into individual words?",
    options: [
      "Semantic Analysis",
      "Lexical Analysis",
      "Pragmatic Analysis",
      "Discourse Integration"
    ],
    answer: 1,
    explanation: "Lexical analysis identifies and examines individual words."
  },
  {
    question: "Which stage checks the grammatical arrangement of words?",
    options: [
      "Syntactic Analysis",
      "Lexical Analysis",
      "Semantic Analysis",
      "Pragmatic Analysis"
    ],
    answer: 0,
    explanation: "Syntactic analysis checks grammar and word relationships."
  },
  {
    question: "Which stage checks whether a sentence makes logical sense?",
    options: [
      "Discourse Integration",
      "Lexical Analysis",
      "Semantic Analysis",
      "Pragmatic Analysis"
    ],
    answer: 2,
    explanation: "Semantic analysis focuses on the logical meaning of text."
  },
  {
    question: "Understanding what 'it' refers to using a previous sentence is an example of:",
    options: [
      "Syntactic Analysis",
      "Pragmatic Analysis",
      "Lexical Analysis",
      "Discourse Integration"
    ],
    answer: 3,
    explanation: "Discourse integration connects sentences and uses context."
  },
  {
    question: "Understanding 'Hang on' as 'Wait a moment' is an example of:",
    options: [
      "Semantic Analysis",
      "Pragmatic Analysis",
      "Lexical Analysis",
      "Syntactic Analysis"
    ],
    answer: 1,
    explanation: "Pragmatic analysis considers the intended meaning in context."
  }
];

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const quizNextBtn = document.getElementById("quizNextBtn");

function loadQuestion() {
  const question = quizQuestions[quizIndex];

  quizAnswered = false;

  document.getElementById("quizNumber").textContent =
    `QUESTION 0${quizIndex + 1} / 05`;

  document.getElementById("quizScore").textContent =
    `Score: ${quizScore}`;

  document.getElementById("quizProgress").style.width =
    `${(quizIndex / quizQuestions.length) * 100}%`;

  quizQuestion.textContent = question.question;
  quizOptions.innerHTML = "";
  quizFeedback.textContent = "";
  quizFeedback.className = "quiz-feedback";

  quizNextBtn.disabled = true;
  quizNextBtn.textContent = "Next Question →";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "quiz-option";
    button.textContent = option;

    button.addEventListener("click", () => {
      if (quizAnswered) return;

      quizAnswered = true;

      const correct = index === question.answer;

      if (correct) {
        quizScore++;
        button.classList.add("correct");

        quizFeedback.textContent =
          "✓ Correct! " + question.explanation;

        quizFeedback.className = "quiz-feedback good";
      } else {
        button.classList.add("incorrect");

        quizOptions.children[question.answer].classList.add("correct");

        quizFeedback.textContent =
          "✕ Not quite. " + question.explanation;

        quizFeedback.className = "quiz-feedback bad";
      }

      document.querySelectorAll(".quiz-option").forEach(item => {
        item.disabled = true;
      });

      document.getElementById("quizScore").textContent =
        `Score: ${quizScore}`;

      quizNextBtn.disabled = false;
    });

    quizOptions.appendChild(button);
  });
}

quizNextBtn.addEventListener("click", () => {
  if (!quizAnswered) return;

  quizIndex++;

  if (quizIndex < quizQuestions.length) {
    loadQuestion();
  } else {
    showQuizResult();
  }
});

function showQuizResult() {
  document.getElementById("quizNumber").textContent = "QUIZ COMPLETED";
  document.getElementById("quizProgress").style.width = "100%";

  quizQuestion.textContent =
    `You scored ${quizScore} out of ${quizQuestions.length}!`;

  quizOptions.innerHTML = "";

  let message = "";

  if (quizScore === 5) {
    message = "Outstanding! You have mastered all five NLP stages.";
  } else if (quizScore >= 3) {
    message = "Great work! Review the stages and try again.";
  } else {
    message = "Good effort! Explore the five learning stages once more.";
  }

  quizFeedback.textContent = message;
  quizFeedback.className = "quiz-feedback good";

  quizNextBtn.disabled = false;
  quizNextBtn.textContent = "↻ Try Again";
  quizNextBtn.onclick = () => {
    quizIndex = 0;
    quizScore = 0;
    quizNextBtn.onclick = null;
    loadQuestion();
  };
}

loadQuestion();

// --------------------------------------------------
// COMPLETE APPLICATION RESET
// --------------------------------------------------

function resetAll() {
  for (let i = 0; i < 5; i++) {
    resetStage(i);
  }

  showStage(0);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

updateProgress();
updateNextButton();
