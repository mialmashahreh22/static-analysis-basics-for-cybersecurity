const missions = [
  {
    type: "Secrets",
    level: "Beginner",
    title: "Hardcoded Credential",
    brief: "Review the snippet and identify the main issue.",
    snippet: "const password = \"admin123\";\nconnectToDatabase(username, password);",
    choices: ["Hardcoded secret", "Strong encryption", "Safe logging", "Input sanitization"],
    answer: "Hardcoded secret",
    hint: "Credentials should not be stored directly in source code.",
    badge: "Secret Finder"
  },
  {
    type: "Injection",
    level: "Beginner",
    title: "Dangerous JavaScript Sink",
    brief: "This code executes a value received from outside the program.",
    snippet: "function calculate(userInput) {\n  return eval(userInput);\n}",
    choices: ["Code injection risk", "Secure parser", "Good hashing", "Safe encoding"],
    answer: "Code injection risk",
    hint: "eval can execute untrusted code.",
    badge: "Eval Hunter"
  },
  {
    type: "SQL",
    level: "Beginner",
    title: "Query Review",
    brief: "Which issue appears in this Python snippet?",
    snippet: "query = \"SELECT * FROM users WHERE name = '\" + username + \"'\"\ncursor.execute(query)",
    choices: ["SQL injection risk", "Safe parameterization", "Strong authentication", "Rate limiting"],
    answer: "SQL injection risk",
    hint: "User input is concatenated into a SQL string.",
    badge: "SQL Spotter"
  },
  {
    type: "Crypto",
    level: "Intermediate",
    title: "Weak Password Hashing",
    brief: "A reviewer sees this code used for password storage.",
    snippet: "import hashlib\nstored = hashlib.md5(password.encode()).hexdigest()",
    choices: ["Weak hashing", "Safe password storage", "Network scan", "Path traversal"],
    answer: "Weak hashing",
    hint: "MD5 is not appropriate for password storage.",
    badge: "Hash Reviewer"
  },
  {
    type: "TLS",
    level: "Intermediate",
    title: "Certificate Check Disabled",
    brief: "What is risky about this request?",
    snippet: "requests.get(\"https://example.com/api\", verify=False)",
    choices: ["TLS verification disabled", "SQL injection", "Strong certificate validation", "Safe redirect"],
    answer: "TLS verification disabled",
    hint: "verify=False disables certificate validation.",
    badge: "TLS Watcher"
  },
  {
    type: "PowerShell",
    level: "Intermediate",
    title: "Encoded Command",
    brief: "A script contains this command. What should an analyst do first?",
    snippet: "powershell.exe -NoProfile -EncodedCommand VwByAGkAdABlAC0ASABvAHMAdAA=",
    choices: ["Decode and review intent", "Run it immediately", "Ignore it", "Delete all logs"],
    answer: "Decode and review intent",
    hint: "Encoded commands may hide behavior. Review safely before execution.",
    badge: "PowerShell Analyst"
  },
  {
    type: "Semgrep",
    level: "Intermediate",
    title: "Rule Purpose",
    brief: "What does this Semgrep pattern look for?",
    snippet: "rules:\n  - id: no-eval-js\n    pattern: eval(...)\n    languages: [javascript]",
    choices: ["Calls to eval", "Open ports", "DNS records", "Image metadata"],
    answer: "Calls to eval",
    hint: "The pattern is the code shape Semgrep searches for.",
    badge: "Semgrep Scout"
  },
  {
    type: "YARA",
    level: "Intermediate",
    title: "Rule Match",
    brief: "What does this YARA condition mean?",
    snippet: "strings:\n  $a = \"powershell\" nocase\n  $b = \"-enc\" nocase\ncondition:\n  all of them",
    choices: ["Both strings must appear", "Only one string appears", "No strings appear", "The file must be empty"],
    answer: "Both strings must appear",
    hint: "all of them means every listed string must match.",
    badge: "YARA Rookie"
  },
  {
    type: "Review",
    level: "Advanced",
    title: "Scanner Finding",
    brief: "A scanner flags a line as risky. What should a good reviewer do next?",
    snippet: "Finding: possible command injection\nLine: run(\"ping \" + host)",
    choices: ["Read context and confirm input flow", "Always mark critical", "Always ignore scanners", "Publish the secret"],
    answer: "Read context and confirm input flow",
    hint: "Static analysis findings are clues that need validation.",
    badge: "Code Review Defender"
  },
  {
    type: "Secrets",
    level: "Advanced",
    title: "Leaked Token Response",
    brief: "A real API token was committed yesterday and deleted today. What is the best response?",
    snippet: "git commit history:\n- yesterday: API_TOKEN=real_token\n- today: API_TOKEN removed",
    choices: ["Rotate the token", "Do nothing", "Only rename the variable", "Post it in an issue"],
    answer: "Rotate the token",
    hint: "Deleted secrets can still exist in git history.",
    badge: "Incident Thinker"
  }
];

const allBadges = [
  "Secret Finder",
  "Eval Hunter",
  "SQL Spotter",
  "Hash Reviewer",
  "TLS Watcher",
  "PowerShell Analyst",
  "Semgrep Scout",
  "YARA Rookie",
  "Code Review Defender",
  "Incident Thinker"
];

let index = 0;
let score = 0;
let lives = 3;
let answered = false;
const unlocked = new Set();

const ui = {
  score: document.querySelector("#score"),
  lives: document.querySelector("#lives"),
  rank: document.querySelector("#rank"),
  missionNumber: document.querySelector("#mission-number"),
  missionTotal: document.querySelector("#mission-total"),
  type: document.querySelector("#mission-type"),
  level: document.querySelector("#mission-level"),
  title: document.querySelector("#mission-title"),
  brief: document.querySelector("#mission-brief"),
  snippet: document.querySelector("#snippet"),
  choices: document.querySelector("#choices"),
  hint: document.querySelector("#hint-button"),
  next: document.querySelector("#next-button"),
  feedback: document.querySelector("#feedback"),
  badges: document.querySelector("#badges")
};

ui.missionTotal.textContent = missions.length;

function rank() {
  if (score >= 90) return "Static Analysis Defender";
  if (score >= 60) return "Security Reviewer";
  if (score >= 30) return "Junior Analyst";
  return "Reviewer";
}

function updateHud() {
  ui.score.textContent = score;
  ui.lives.textContent = lives;
  ui.rank.textContent = rank();
  ui.missionNumber.textContent = Math.min(index + 1, missions.length);
}

function renderBadges() {
  ui.badges.innerHTML = "";
  allBadges.forEach((badge) => {
    const element = document.createElement("span");
    element.className = `badge ${unlocked.has(badge) ? "unlocked" : "locked"}`;
    element.textContent = badge;
    ui.badges.appendChild(element);
  });
}

function renderMission() {
  const mission = missions[index];
  answered = false;
  ui.type.textContent = mission.type;
  ui.level.textContent = mission.level;
  ui.title.textContent = mission.title;
  ui.brief.textContent = mission.brief;
  ui.snippet.textContent = mission.snippet;
  ui.feedback.textContent = "";
  ui.next.disabled = true;

  ui.choices.innerHTML = "";
  mission.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => answer(choice, button));
    ui.choices.appendChild(button);
  });

  updateHud();
  renderBadges();
}

function answer(choice, selected) {
  if (answered) return;
  answered = true;

  const mission = missions[index];
  const buttons = [...document.querySelectorAll(".choice")];
  buttons.forEach((button) => {
    button.disabled = true;
    if (button.textContent === mission.answer) {
      button.classList.add("correct");
    }
  });

  if (choice === mission.answer) {
    selected.classList.add("correct");
    score += mission.level === "Advanced" ? 15 : 10;
    unlocked.add(mission.badge);
    ui.feedback.textContent = `Correct. Badge unlocked: ${mission.badge}.`;
  } else {
    selected.classList.add("wrong");
    lives = Math.max(0, lives - 1);
    ui.feedback.textContent = `Not quite. Correct answer: ${mission.answer}. ${mission.hint}`;
  }

  ui.next.disabled = false;
  updateHud();
  renderBadges();

  if (lives === 0) {
    ui.feedback.textContent = "Game over. Restart and review the analyst intel before each answer.";
    ui.next.textContent = "Restart";
  }
}

function nextMission() {
  if (lives === 0 || index === missions.length - 1) {
    index = 0;
    score = 0;
    lives = 3;
    unlocked.clear();
    ui.next.textContent = "Next Mission";
    renderMission();
    return;
  }

  index += 1;
  ui.next.textContent = index === missions.length - 1 ? "Finish" : "Next Mission";
  renderMission();
}

function showHint() {
  ui.feedback.textContent = `Hint: ${missions[index].hint}`;
}

ui.next.addEventListener("click", nextMission);
ui.hint.addEventListener("click", showHint);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}

renderMission();
