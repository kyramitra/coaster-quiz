const questionCounter = document.querySelector("#questionCounter");
const questionText = document.querySelector("#questionText");
const scoreText = document.querySelector("#scoreText");
const progressBar = document.querySelector("#progressBar");
const answerGrid = document.querySelector("#answerGrid");
const feedbackPanel = document.querySelector("#feedbackPanel");
const feedbackLabel = document.querySelector("#feedbackLabel");
const feedbackText = document.querySelector("#feedbackText");
const nextButton = document.querySelector("#nextButton");
const restartButton = document.querySelector("#restartButton");
const resultPanel = document.querySelector("#resultPanel");
const resultTitle = document.querySelector("#resultTitle");
const resultText = document.querySelector("#resultText");
const playAgainButton = document.querySelector("#playAgainButton");

const questions = [
  {
    question: "A train enters a valley at 28 m/s and the valley radius is tightened. What rider-force change should you expect first?",
    answers: [
      { text: "Positive g increases because centripetal acceleration rises as radius decreases", correct: true },
      { text: "Negative g increases because gravity is canceled by curvature", correct: false },
      { text: "Lateral g increases even if the valley is perfectly vertical", correct: false },
      { text: "The apparent force is unchanged because mass is constant", correct: false }
    ],
    fact: "For a given speed, centripetal acceleration is v squared divided by radius, so a tighter valley raises positive g."
  },
  {
    question: "In block-section logic, what must be true before a train is dispatched from a brake run into the next block?",
    answers: [
      { text: "The next block must be clear and able to stop or pass the train as designed", correct: true },
      { text: "The previous train must have completed exactly one full circuit", correct: false },
      { text: "The dispatch interval must be shorter than the theoretical ride time", correct: false },
      { text: "The lift motor must be drawing less current than the station brakes", correct: false }
    ],
    fact: "Block systems protect occupancy: a train should not be released into a block that is occupied or unable to handle it safely."
  },
  {
    question: "Which statement best separates LIM and LSM launches?",
    answers: [
      { text: "LSMs synchronize with magnets on the train; LIMs induce current in a reaction plate", correct: true },
      { text: "LIMs require a launch cable; LSMs require a hydraulic accumulator", correct: false },
      { text: "LSMs can only brake trains; LIMs can only launch trains", correct: false },
      { text: "LIMs use permanent magnets only; LSMs use friction wheels only", correct: false }
    ],
    fact: "Both are linear motors, but LSMs use synchronous magnetic interaction while LIMs induce currents in a conductive plate."
  },
  {
    question: "Why does a clothoid loop usually feel less punishing than a circular loop at coaster speeds?",
    answers: [
      { text: "Its radius changes so high-speed lower sections can use a larger radius", correct: true },
      { text: "It removes normal force at the loop entrance", correct: false },
      { text: "It keeps angular velocity constant from entry to exit", correct: false },
      { text: "It shifts all positive g to the top of the loop", correct: false }
    ],
    fact: "The larger radius near the bottom helps control positive g while the tighter top supports inversion at lower speed."
  },
  {
    question: "Which wheel assembly pairing keeps a modern steel coaster train captured on tubular track?",
    answers: [
      { text: "Road wheels above, side-friction wheels laterally, and upstop wheels below", correct: true },
      { text: "Drive tires above, skid fins below, and anti-rollback dogs laterally", correct: false },
      { text: "Road wheels below, brake fins above, and station gates laterally", correct: false },
      { text: "Guide chains above, lap bars below, and transfer rails laterally", correct: false }
    ],
    fact: "Road, side, and upstop wheels clamp the rail from multiple directions so the train follows the track profile."
  },
  {
    question: "On an airtime hill, which condition most directly creates sustained floater airtime?",
    answers: [
      { text: "The track curves downward with vertical acceleration near 1 g downward", correct: true },
      { text: "The train is banked sharply while speed drops to zero", correct: false },
      { text: "The train experiences strong lateral acceleration through a flat turn", correct: false },
      { text: "The lift chain pulls the train faster than gravity", correct: false }
    ],
    fact: "Floater airtime occurs when the seat's upward support drops close to zero for a longer, gentler moment."
  },
  {
    question: "Why might a designer use a mid-course brake run even if it reduces pacing?",
    answers: [
      { text: "It can act as a block brake and create a safe stopping point for multi-train operation", correct: true },
      { text: "It increases theoretical capacity by removing all dispatch limits", correct: false },
      { text: "It prevents magnetic brakes from heating during the final brake run", correct: false },
      { text: "It lets riders evacuate directly into the loading station", correct: false }
    ],
    fact: "A mid-course brake run can be a block section, making it possible to run more trains while preserving separation."
  },
  {
    question: "What is the design goal of heartlining an inversion?",
    answers: [
      { text: "Keep the rider's heart/chest path closer to the rotational axis", correct: true },
      { text: "Place the train's center of mass directly under the rail at all times", correct: false },
      { text: "Make the track radius identical at every point in the inversion", correct: false },
      { text: "Convert lateral g into launch acceleration", correct: false }
    ],
    fact: "Heartlining rotates the train around a rider-centered path to reduce awkward lateral displacement."
  },
  {
    question: "Which launch-coaster condition most accurately describes a rollback?",
    answers: [
      { text: "The train lacks enough kinetic energy to clear the next high point and returns backward", correct: true },
      { text: "The train deliberately reverses through a switch track after unloading", correct: false },
      { text: "The catch car disconnects after the train reaches final brakes", correct: false },
      { text: "The block system sends the train around for an extra circuit", correct: false }
    ],
    fact: "A rollback is an energy shortfall relative to the element being cleared, and the ride is designed to handle it safely."
  },
  {
    question: "If speed doubles through the same-radius turn, what happens to centripetal acceleration?",
    answers: [
      { text: "It quadruples", correct: true },
      { text: "It doubles", correct: false },
      { text: "It stays the same", correct: false },
      { text: "It is cut in half", correct: false }
    ],
    fact: "Because acceleration is v squared divided by r, doubling speed makes centripetal acceleration four times larger."
  },
  {
    question: "Why does banking a high-speed turn usually improve rider comfort?",
    answers: [
      { text: "It redirects more of the required centripetal force through the seat instead of sideways across the body", correct: true },
      { text: "It lowers the train's actual speed without brakes", correct: false },
      { text: "It makes the wheels stop carrying vertical load", correct: false },
      { text: "It eliminates the need for side-friction wheels", correct: false }
    ],
    fact: "Banking aligns the resultant force with the rider's body more comfortably."
  },
  {
    question: "Why do eddy-current brakes get weaker as a train slows down?",
    answers: [
      { text: "Less relative motion through the magnetic field induces weaker opposing currents", correct: true },
      { text: "The magnets turn off automatically below launch speed", correct: false },
      { text: "Friction pads lose contact with the brake fins", correct: false },
      { text: "Gravity becomes stronger near the station", correct: false }
    ],
    fact: "Eddy-current braking depends on relative motion, so braking force naturally tapers as speed falls."
  },
  {
    question: "What is the practical difference between a trim brake and a block brake?",
    answers: [
      { text: "A trim adjusts speed; a block brake must be able to hold or stop a train for separation", correct: true },
      { text: "A trim is magnetic; a block brake must always be friction-based", correct: false },
      { text: "A trim is only used on wooden coasters; a block brake is only used on steel coasters", correct: false },
      { text: "A trim increases airtime; a block brake increases inversion count", correct: false }
    ],
    fact: "Trims tune speed, while block brakes are part of the safety and operations logic."
  },
  {
    question: "Which descriptor best fits a zero-g roll?",
    answers: [
      { text: "A roll timed near a hill crest where riders feel near weightless during rotation", correct: true },
      { text: "A roll taken at zero miles per hour", correct: false },
      { text: "A barrel roll with no banking", correct: false },
      { text: "A turn that keeps riders upright but removes lateral force", correct: false }
    ],
    fact: "A zero-g roll combines inversion with a hill-like profile to create a brief weightless sensation."
  },
  {
    question: "Why can a long train feel different in the front and back rows over the same drop?",
    answers: [
      { text: "Different cars crest and descend at different times while the train is constrained as one body", correct: true },
      { text: "The front cars have different gravity than the rear cars", correct: false },
      { text: "The rear cars are not connected to the same wheel assemblies", correct: false },
      { text: "The front row always has magnetic braking active", correct: false }
    ],
    fact: "Train length changes timing: the back can be pulled over crests while the front is already descending."
  },
  {
    question: "What is the main purpose of a transfer track?",
    answers: [
      { text: "Move trains between the main circuit and storage or maintenance areas", correct: true },
      { text: "Add a hidden launch during the ride", correct: false },
      { text: "Measure rider height before boarding", correct: false },
      { text: "Force every train to stop halfway through the layout", correct: false }
    ],
    fact: "Transfer tracks let operators add, remove, inspect, or store trains without dismantling the main track."
  },
  {
    question: "What does an anti-rollback device protect against on a chain lift?",
    answers: [
      { text: "A backward descent if lift power or engagement is lost", correct: true },
      { text: "A train launching too quickly out of the station", correct: false },
      { text: "A lap bar opening during normal operation", correct: false },
      { text: "A block brake releasing too early", correct: false }
    ],
    fact: "Anti-rollback systems catch the train on the lift so it cannot roll backward down the hill."
  },
  {
    question: "Why can a heavily loaded train sometimes run faster than an empty train?",
    answers: [
      { text: "Its added momentum can make fixed friction and drag losses proportionally smaller", correct: true },
      { text: "Gravity pulls heavier objects faster in a vacuum-free environment", correct: false },
      { text: "The wheels become magnetized by rider weight", correct: false },
      { text: "The lift chain gives loaded trains extra speed automatically", correct: false }
    ],
    fact: "Weight changes rolling behavior and energy losses; loaded test runs can behave differently from empty ones."
  },
  {
    question: "What does valleying mean in coaster operations?",
    answers: [
      { text: "A train stops in a low point because it lacks enough energy to complete the course", correct: true },
      { text: "A train reaches its maximum speed at the top of a hill", correct: false },
      { text: "A train switches from steel track to wooden track", correct: false },
      { text: "A train finishes the ride with perfect dispatch timing", correct: false }
    ],
    fact: "Valleying usually requires a recovery procedure because the train is stranded away from normal brake positions."
  },
  {
    question: "What is roll rate in the context of an inversion?",
    answers: [
      { text: "How quickly the train rotates around its forward axis", correct: true },
      { text: "How much the train slows from wheel friction", correct: false },
      { text: "How many trains dispatch per hour", correct: false },
      { text: "How steep the lift hill is before the first drop", correct: false }
    ],
    fact: "Roll rate affects how snappy or graceful an inversion feels."
  },
  {
    question: "Why might a final brake run be split into multiple brake zones?",
    answers: [
      { text: "To control deceleration, spacing, and stopping redundancy in stages", correct: true },
      { text: "To count as multiple block sections only on wooden coasters", correct: false },
      { text: "To make magnetic brakes work at zero speed without friction", correct: false },
      { text: "To increase the train's speed before the station", correct: false }
    ],
    fact: "Multiple zones let the control system manage speed and train spacing more precisely."
  },
  {
    question: "On a poorly banked high-speed turn, what uncomfortable force is riders most likely to notice?",
    answers: [
      { text: "Lateral force pushing them sideways", correct: true },
      { text: "Zero vertical force for the entire turn", correct: false },
      { text: "A launch force from the side-friction wheels", correct: false },
      { text: "A rollback force toward the station", correct: false }
    ],
    fact: "If banking does not align the force well, riders feel more side-to-side loading."
  },
  {
    question: "What is the job of drive tires in many stations or transfer areas?",
    answers: [
      { text: "Move the train slowly and controllably when gravity or a chain is not doing it", correct: true },
      { text: "Replace all road wheels during high-speed sections", correct: false },
      { text: "Create airtime on camelback hills", correct: false },
      { text: "Act as the primary passenger restraint", correct: false }
    ],
    fact: "Drive tires are useful for low-speed positioning, dispatch, transfer, and station movement."
  },
  {
    question: "Why can a launch track need precise train-position sensors?",
    answers: [
      { text: "The control system must know where the train is before applying launch power", correct: true },
      { text: "The sensors tell riders which seat has the best airtime", correct: false },
      { text: "The launch will not work unless every restraint is made of steel", correct: false },
      { text: "The sensors replace the need for brakes after the launch", correct: false }
    ],
    fact: "Launch and brake systems rely on confirmed train position before allowing high-energy actions."
  },
  {
    question: "Why do designers consider jerk, not just acceleration?",
    answers: [
      { text: "Jerk is the rate acceleration changes, and abrupt changes can feel harsh", correct: true },
      { text: "Jerk is the total weight of the train during a launch", correct: false },
      { text: "Jerk measures how many riders fit in one row", correct: false },
      { text: "Jerk is the name for magnetic braking at low speed", correct: false }
    ],
    fact: "Smooth transitions manage how quickly forces build and release, not only how large those forces become."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;
let currentAnswers = [];

function shuffle(items) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

function renderQuestion() {
  const item = questions[currentQuestion];
  answered = false;
  currentAnswers = shuffle(item.answers);

  questionCounter.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  questionText.textContent = item.question;
  scoreText.textContent = score;
  progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;
  feedbackPanel.hidden = true;
  feedbackLabel.textContent = "";
  feedbackText.textContent = "";
  nextButton.disabled = true;
  nextButton.textContent = currentQuestion === questions.length - 1 ? "See results" : "Next";
  answerGrid.replaceChildren();

  currentAnswers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = answer.text;
    button.addEventListener("click", () => chooseAnswer(index));
    answerGrid.append(button);
  });
}

function chooseAnswer(selectedIndex) {
  if (answered) {
    return;
  }

  const item = questions[currentQuestion];
  const buttons = [...answerGrid.querySelectorAll(".answer-button")];
  const isCorrect = currentAnswers[selectedIndex].correct;

  answered = true;
  buttons.forEach((button, index) => {
    button.disabled = true;

    if (currentAnswers[index].correct) {
      button.classList.add("correct");
    } else if (index === selectedIndex) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score += 1;
    scoreText.textContent = score;
  }

  feedbackLabel.textContent = isCorrect ? "Correct" : "Not quite";
  feedbackText.textContent = item.fact;
  feedbackPanel.hidden = false;
  nextButton.disabled = false;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
}

function showResults() {
  const percent = Math.round((score / questions.length) * 100);

  if (percent >= 88) {
    resultTitle.textContent = "Ride dynamics savant";
    resultText.textContent = `You scored ${score} out of ${questions.length}. That is serious coaster-nerd territory.`;
  } else if (percent >= 63) {
    resultTitle.textContent = "Operations booth ready";
    resultText.textContent = `You scored ${score} out of ${questions.length}. Strong instincts, but the engineering details still have a few traps.`;
  } else {
    resultTitle.textContent = "Back to the queue";
    resultText.textContent = `You scored ${score} out of ${questions.length}. This version is meaner, so another lap is absolutely fair.`;
  }

  resultPanel.hidden = false;
  resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function nextQuestion() {
  if (!answered) {
    return;
  }

  if (currentQuestion === questions.length - 1) {
    showResults();
    nextButton.disabled = true;
    return;
  }

  currentQuestion += 1;
  renderQuestion();
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  resultPanel.hidden = true;
  renderQuestion();
}

nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", restartQuiz);
playAgainButton.addEventListener("click", restartQuiz);

renderQuestion();
