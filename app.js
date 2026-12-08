const questions = [
  { n: 1, topic: "Central tendency", prompt: "The ages in an elementary class are 7, 9, 10, 13, 11, 7, 9, 19, 12, 11, 9, 7, 9, 10, 11. What is the mode?", options: ["7", "9", "10", "11"], correct: 1, explanation: "9 appears four times, more often than any other age." },
  { n: 2, topic: "Central tendency", prompt: "Marks for 100 students: 25 marks (20 students), 30 marks (20), 35 marks (40), and 40 marks (20). Which are the mean, median, and mode?", options: ["Mean 33; median 35; mode 40", "Mean 35; median 32; mode 40", "Mean 33; median 35; mode 35", "Mean 35; median 32; mode 35"], correct: 2, explanation: "The weighted mean is 33. The 50th and 51st observations are both 35, and 35 occurs most often." },
  { n: 3, topic: "Central tendency", prompt: "The marks are 38, 84, 45, 70, 75, 60, 48. What are the mean and median, respectively?", options: ["45 and 75", "55 and 48", "60 and 60", "60 and 70"], correct: 2, explanation: "The sum is 420, so the mean is 60. Sorted, the middle (fourth) value is also 60." },
  { n: 4, topic: "Variation", prompt: "Find the range of 9, 3, 8, 8, 6, 5, 11, 15.", options: ["10", "12", "11", "19"], correct: 1, explanation: "Range = maximum − minimum = 15 − 3 = 12." },
  { n: 5, topic: "Variation", prompt: "Find the range of 61, 22, 34, 17, 81, 99, 42, 94.", options: ["81", "82", "83", "84"], correct: 1, explanation: "Range = 99 − 17 = 82." },
  { n: 6, topic: "Variation", prompt: "Find the variance of 7, 47, 8, 42, 47, 95, 42, 96, 3.", options: ["966.8", "1018.78", "1208.5", "1174.32"], correct: 2, explanation: "The choices correspond to sample variance: the mean is 43, and Σ(x − x̄)² / (n − 1) = 9668 / 8 = 1208.5." },
  { n: 7, topic: "Variation", prompt: "Five employees use 5, 2, 8, 10, and 7 hours per week for leisure. Find the sample variance.", options: ["7.3", "6.3", "9.3", "2.3"], correct: 2, explanation: "The mean is 6.4 and the sum of squared deviations is 37.2. Divide by n − 1 = 4: s² = 9.3." },
  { n: 8, topic: "Variation", prompt: "A bulb lifetime is normally distributed with mean 300 days and standard deviation 50 days. Approximately what is the probability it lasts at most 365 days?", options: ["0.8", "0.85", "0.9", "0.95"], correct: 2, explanation: "z = (365 − 300) / 50 = 1.3. The standard normal cumulative probability Φ(1.3) is about 0.903, closest to 0.9." },
  { n: 9, topic: "Variation", prompt: "Chocolate-bar weight has mean 8 oz and standard deviation 0.1 oz. What is the z-score for a weight of 8.17 oz?", options: ["1.5", "1.6", "1.7", "1.8"], correct: 2, explanation: "z = (8.17 − 8) / 0.1 = 1.7." },
  { n: 10, topic: "Variation", prompt: "For 1, 2, 3, 4, 5, 9, 23, 32, 69, find Pearson's skewness coefficient using the population standard deviation.", options: ["2.95", "1.53", "2.65", "1.65"], correct: 3, explanation: "Using Sk = 3(mean − median) / SD, the result is about 1.62, closest to 1.65. This uses population SD; using sample SD gives a different value." },
  { n: 11, topic: "Variation", prompt: "For a right-skewed probability distribution, which statement is generally correct?", options: ["Mean is equal to mode", "Mean is greater than median but less than mode", "Mean is greater than median and mode", "Mode is greater than median"], correct: 2, explanation: "A right tail pulls the mean furthest right; the usual order is mean > median > mode." },
  { n: 12, topic: "Data & measurement", prompt: "A sample is regarded as a subset of what?", options: ["Data", "Set", "Distribution", "Population"], correct: 3, explanation: "A sample is a subset drawn from the population of interest." },
  { n: 13, topic: "Data & measurement", prompt: "Individual respondents, focus groups, and panels of respondents are examples of which data sources?", options: ["Primary data sources", "Secondary data sources", "Itemised data sources", "Pointed data sources"], correct: 0, explanation: "These provide information collected directly from respondents, so they are primary data sources." },
  { n: 14, topic: "Data & measurement", prompt: "Which method is used to examine anticipated inflation, unemployment, and capacity utilization?", options: ["Data exporting technique", "Data importing technique", "Forecasting technique", "Data supplying technique"], correct: 2, explanation: "Forecasting uses data and methods to estimate future conditions." },
  { n: 15, topic: "Data & measurement", prompt: "Variables measured by quantities such as weight, height, and length are known as what?", options: ["Flowchart variables", "Discrete variables", "Continuous variables", "Measuring variables"], correct: 2, explanation: "Measurements such as weight, height, and length are continuous variables." },
  { n: 16, topic: "Data & measurement", prompt: "In which level of measurement does an absolute (true) zero exist?", options: ["Nominal scale", "Interval scale", "Ordinal scale", "Ratio scale"], correct: 3, explanation: "A ratio scale has equal intervals and a meaningful true zero." },
  { n: 17, topic: "Sampling", prompt: "Which sampling method is based on every eligible sample of the same size having an equal probability of selection?", options: ["Simple random sampling", "Stratified random sampling", "Systematic sampling", "Probability sampling"], correct: 0, explanation: "Simple random sampling gives each eligible sample of a given size an equal chance of selection." },
  { n: 18, topic: "Sampling", prompt: "In the Hawthorne effect example, workers changed their behavior because they knew a study was in progress. Which issue best describes this?", options: ["Response bias", "Absence of a control group", "Lack of randomization", "Sampling variability"], correct: 0, explanation: "Awareness of being observed can change participants' responses or behavior, a form of response bias." },
  { n: 19, topic: "Variation", prompt: "Which is NOT a property of the sample standard deviation s?", options: ["It increases as the distribution becomes more spread out.", "It is independent of the mean; it describes spread around the mean.", "It is resistant to extreme values and is not affected by outliers.", "It is independent of the median."], correct: 2, explanation: "Standard deviation is sensitive to outliers because deviations are squared; it is not resistant to extreme values." },
  { n: 20, topic: "Correlation & regression", prompt: "For x = 71, 68, 73, 69, 67, 65, 66, 67 and y = 69, 72, 70, 70, 68, 67, 68, 64, choose the fitted straight-line equation.", options: ["39.5483 − 0.4242x", "39.5483 + 0.4242x", "0.4242 − 39.5483x", "0.4242 + 39.5483x"], correct: 1, explanation: "The fitted line has intercept about 39.5483 and positive slope about 0.4242." },
  { n: 21, topic: "Correlation & regression", prompt: "For x = 0, 5, 10, 15, 20, 25 and y = 12, 15, 17, 22, 24, 30, choose the fitted straight-line equation.", options: ["11.285 + 0.7x", "11.285 − 0.7x", "0.7 + 11.285x", "0.7 − 11.285x"], correct: 0, explanation: "The fitted line has intercept about 11.285 and positive slope about 0.7." },
  { n: 22, topic: "Correlation & regression", prompt: "If the values of two variables move in the same direction, what kind of correlation is described?", options: ["Nonlinear", "Linear", "Negative", "Positive"], correct: 3, explanation: "When two variables tend to increase or decrease together, their association is positive." },
  { n: 23, topic: "Correlation & regression", prompt: "Which statement about a regression line is true?", options: ["It is called the line of average relationship.", "It is called the estimating equation.", "It is called the prediction equation.", "All of the above."], correct: 3, explanation: "A regression line summarizes an average relationship and can be used as an estimating or prediction equation." },
  { n: 24, topic: "Correlation & regression", prompt: "If there is a very strong correlation between two variables, which statement about the correlation coefficient must be true?", options: ["It is any value larger than 1.", "It is much smaller than 0 if the correlation is negative.", "It is much larger than 0 regardless of whether the correlation is negative or positive.", "None of these alternatives is correct."], correct: 3, explanation: "A strong correlation means |r| is close to 1. The coefficient can be strongly negative or strongly positive, so neither direction-specific claim in B or C always applies. D is the best answer." },
  { n: 25, topic: "Correlation & regression", prompt: "In regression, what describes how the response variable y is related to the explanatory variable x?", options: ["The correlation model", "The regression model", "A formula used to compute the correlation coefficient", "None of these alternatives"], correct: 1, explanation: "The regression model describes the relationship used to estimate or predict the response y from x." },
  { n: 26, topic: "Correlation & regression", prompt: "Sales are modeled by y = 5000 + 7.25x, where x is advertising spend. If two branches differ in advertising budgets by $30,000, what is their predicted sales difference?", options: ["$217,500", "$222,500", "$5,000", "$7.25"], correct: 0, explanation: "The intercept cancels when comparing branches. Predicted difference = 7.25 × $30,000 = $217,500." },
  { n: 27, topic: "Correlation & regression", prompt: "Calculate the correlation coefficient for x = −10, −5, 0, 5, 10 and y = 5, 9, 7, 11, 13.", options: ["0.7", "0.8", "0.9", "0.95"], correct: 2, explanation: "Pearson's correlation is approximately 0.90, indicating a strong positive linear association." },
  { n: 28, topic: "Hypothesis testing", prompt: "Jeffrey's usual mean swim time is 16.43 seconds. Frank thinks goggles make him faster (a lower time). Which is the null hypothesis?", options: ["H₀: μ ≥ 16.43", "H₀: μ > 16.43", "H₀: μ ≤ 16.43", "H₀: μ ≠ 16.43"], correct: 0, explanation: "The claim is a lower mean time, μ < 16.43. Its complementary null includes equality: H₀: μ ≥ 16.43." },
  { n: 29, topic: "Hypothesis testing", prompt: "Given μ₀ = 16.43 seconds, σ = 0.8 seconds, n = 15, and sample mean x̄ = 16 seconds, find the test statistic.", options: ["2.0817", "−2.0817", "3.7903", "−3.7903"], correct: 1, explanation: "Using z = (x̄ − μ₀) / (σ / √n) gives (16 − 16.43) / (0.8 / √15) ≈ −2.0817." },
  { n: 30, topic: "Hypothesis testing", prompt: "For the left-tailed test in Questions 28–31, α = 0.05, σ = 0.8 is given, and n = 15. What is the critical value?", options: ["−1.761", "−1.753", "−2.145", "−2.131"], correct: null, explanation: "None of the printed options matches the stated known-σ z test: the left-tail critical value is approximately −1.645. The listed values resemble t critical values, so the handout's assumptions and choices are inconsistent." },
  { n: 31, topic: "Hypothesis testing", prompt: "For Questions 28–31, the test statistic is about −2.0817. Using the appropriate left-tailed 5% z test, what is the conclusion?", options: ["Accept the null and believe the goggles improve speed.", "Reject the null and conclude there is evidence the goggles improve speed.", "Reject the alternative and believe the goggles improve speed.", "The conclusion cannot be determined."], correct: 1, explanation: "Since −2.0817 < −1.645, reject H₀ at α = 0.05. The result supports a lower mean time under the stated test assumptions." }
];

const topicNames = ["Central tendency", "Variation", "Data & measurement", "Sampling", "Correlation & regression", "Hypothesis testing"];
const views = [...document.querySelectorAll(".view")];
const navLinks = [...document.querySelectorAll("[data-view]")];
const questionList = document.getElementById("question-list");
const questionSearch = document.getElementById("question-search");
const topicFilter = document.getElementById("topic-filter");
const questionPanel = document.getElementById("question-panel");
let currentQuestion = 1;
let selectedOption = null;
let answers = {};

try {
  answers = JSON.parse(localStorage.getItem("eda-review-answers") || "{}");
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) answers = {};
} catch (error) {
  console.warn("Could not load saved review progress.", error);
  answers = {};
}

for (const topic of topicNames) {
  const option = document.createElement("option");
  option.value = topic;
  option.textContent = topic;
  topicFilter.append(option);
}

function showView(viewId) {
  const target = document.getElementById(viewId);
  if (!target) return;
  for (const view of views) {
    const active = view === target;
    view.classList.toggle("active-view", active);
    view.hidden = !active;
  }
  for (const link of navLinks) {
    link.classList.toggle("active", link.dataset.view === viewId);
  }
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateProgress() {
  const answeredCount = Object.keys(answers).filter((number) => questions.some((question) => question.n === Number(number))).length;
  const correctCount = Object.entries(answers).filter(([number, answer]) => {
    const question = questions.find((item) => item.n === Number(number));
    return question && question.correct !== null && answer === question.correct;
  }).length;
  document.getElementById("attempt-count").textContent = String(answeredCount);
  document.getElementById("progress-bar").style.width = `${Math.round(answeredCount / questions.length * 100)}%`;
  document.getElementById("progress-label").textContent = answeredCount === 0 ? "A fresh start is a good start." : `${answeredCount} of ${questions.length} questions attempted`;
  document.getElementById("score-label").textContent = `${correctCount} correct`;
}

function persistAnswers() {
  try {
    localStorage.setItem("eda-review-answers", JSON.stringify(answers));
  } catch (error) {
    console.warn("Could not save review progress on this device.", error);
  }
  updateProgress();
}

function visibleQuestions() {
  const term = questionSearch.value.trim().toLowerCase();
  const topic = topicFilter.value;
  return questions.filter((question) => {
    const matchesTopic = topic === "all" || question.topic === topic;
    const matchesSearch = !term || `${question.prompt} ${question.topic} ${question.options.join(" ")}`.toLowerCase().includes(term);
    return matchesTopic && matchesSearch;
  });
}

function renderQuestionList() {
  const filtered = visibleQuestions();
  questionList.replaceChildren();
  document.getElementById("list-count").textContent = String(filtered.length);
  if (!filtered.length) {
    questionList.innerHTML = '<p class="empty-list">No questions match. Try another search or topic.</p>';
    return;
  }
  for (const question of filtered) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `question-list-item${question.n === currentQuestion ? " selected" : ""}${Object.hasOwn(answers, question.n) ? " answered" : ""}`;
    button.setAttribute("aria-current", question.n === currentQuestion ? "true" : "false");
    button.innerHTML = `<span class="list-num">${String(question.n).padStart(2, "0")}</span><span class="list-title">${question.prompt}</span><span class="list-status" aria-hidden="true"></span>`;
    button.addEventListener("click", () => selectQuestion(question.n));
    questionList.append(button);
  }
}

function refreshFilteredQuestions() {
  const filtered = visibleQuestions();
  if (filtered.length && !filtered.some((question) => question.n === currentQuestion)) {
    currentQuestion = filtered[0].n;
    renderQuestion();
    return;
  }
  renderQuestionList();
  if (!filtered.length) {
    document.getElementById("question-number").textContent = "NO MATCHES";
    document.getElementById("question-topic").textContent = "";
    document.getElementById("question-prompt").textContent = "No questions match your search.";
    document.getElementById("question-options").replaceChildren();
    document.getElementById("answer-feedback").hidden = true;
    document.getElementById("check-answer").disabled = true;
  }
}

function selectQuestion(number) {
  currentQuestion = number;
  selectedOption = null;
  renderQuestion();
}

function renderQuestion() {
  const question = questions.find((item) => item.n === currentQuestion);
  if (!question) return;
  document.getElementById("question-number").textContent = `QUESTION ${String(question.n).padStart(2, "0")}`;
  document.getElementById("question-topic").textContent = question.topic;
  document.getElementById("question-prompt").textContent = question.prompt;
  const savedAnswer = Object.hasOwn(answers, question.n) ? answers[question.n] : null;
  selectedOption = savedAnswer;
  const options = document.getElementById("question-options");
  options.replaceChildren();
  question.options.forEach((text, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-button";
    button.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + index)}</span><span></span>`;
    button.querySelector("span:last-child").textContent = text;
    button.setAttribute("aria-pressed", String(selectedOption === index));
    if (selectedOption === index) button.classList.add("selected");
    if (savedAnswer !== null && question.correct !== null && index === question.correct) button.classList.add("correct");
    if (savedAnswer !== null && question.correct !== null && index === savedAnswer && savedAnswer !== question.correct) button.classList.add("incorrect");
    button.disabled = savedAnswer !== null;
    button.addEventListener("click", () => {
      if (Object.hasOwn(answers, question.n)) return;
      selectedOption = index;
      for (const option of options.querySelectorAll(".option-button")) {
        option.classList.remove("selected");
        option.setAttribute("aria-pressed", "false");
      }
      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");
      document.getElementById("check-answer").disabled = false;
    });
    options.append(button);
  });
  const feedback = document.getElementById("answer-feedback");
  feedback.hidden = savedAnswer === null;
  feedback.className = "answer-feedback";
  feedback.replaceChildren();
  if (savedAnswer !== null) showFeedback(question, savedAnswer, feedback);
  document.getElementById("check-answer").disabled = savedAnswer !== null || selectedOption === null;
  renderQuestionList();
}

function showFeedback(question, answer, feedback) {
  const title = document.createElement("strong");
  const explanation = document.createElement("span");
  explanation.textContent = question.explanation;
  if (question.correct === null) {
    feedback.classList.add("source-feedback");
    title.textContent = "Source note — no valid option";
  } else if (answer === question.correct) {
    title.textContent = "That's right.";
  } else {
    feedback.classList.add("incorrect-feedback");
    title.textContent = `Not quite. The best answer is ${String.fromCharCode(65 + question.correct)}.`;
  }
  feedback.append(title, explanation);
}

document.getElementById("check-answer").addEventListener("click", () => {
  if (selectedOption === null || Object.hasOwn(answers, currentQuestion)) return;
  answers[currentQuestion] = selectedOption;
  persistAnswers();
  renderQuestion();
  document.getElementById("answer-feedback").hidden = false;
});

document.getElementById("next-question").addEventListener("click", () => {
  const filtered = visibleQuestions();
  const next = filtered.find((question) => question.n > currentQuestion) || filtered[0];
  if (next) selectQuestion(next.n);
});

questionSearch.addEventListener("input", refreshFilteredQuestions);
topicFilter.addEventListener("change", refreshFilteredQuestions);
document.getElementById("reset-progress").addEventListener("click", () => {
  if (!Object.keys(answers).length) return;
  if (!window.confirm("Clear all saved answers and start the question bank over?")) return;
  answers = {};
  persistAnswers();
  renderQuestion();
});

for (const link of navLinks) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showView(link.dataset.view);
    history.replaceState(null, "", `#${link.dataset.view}`);
  });
}

for (const link of document.querySelectorAll("[data-topic]")) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const topic = link.dataset.topic;
    showView("study");
    document.getElementById(topic)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${topic}`);
  });
}

document.getElementById("menu-toggle").addEventListener("click", (event) => {
  const sidebar = document.getElementById("sidebar");
  const open = sidebar.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});

const studySections = ["#study", "#foundations", "#center", "#variation", "#data", "#sampling", "#correlation", "#hypothesis"];
const initialView = studySections.includes(window.location.hash) ? "study" : window.location.hash === "#practice" ? "practice" : "overview";
showView(initialView);
if (initialView === "study" && window.location.hash !== "#study") {
  document.querySelector(window.location.hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
updateProgress();
renderQuestion();
