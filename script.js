"use strict";

// ==========================================
// 1. HTML ELEMENTS
// ==========================================

const directMoodBtn = document.getElementById("directMoodBtn");
const questionnaireBtn = document.getElementById("questionnaireBtn");

const directMoodPanel = document.getElementById("directMoodPanel");
const questionnairePanel = document.getElementById("questionnairePanel");
const moodResult = document.getElementById("moodResult");

const discoverBtn = document.getElementById("discoverBtn");
const moodButtons = document.querySelectorAll(".mood-option");

const questionText = document.getElementById("questionText");
const questionOptions = document.getElementById("questionOptions");
const questionProgress = document.getElementById("questionProgress");
const progressPercentage = document.getElementById("progressPercentage");
const progressFill = document.getElementById("progressFill");

const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const backQuestionBtn = document.getElementById("backQuestionBtn");
const closeQuizBtn = document.getElementById("closeQuizBtn");

const resultIcon = document.getElementById("resultIcon");
const predictedMood = document.getElementById("predictedMood");
const moodExplanation = document.getElementById("moodExplanation");

const confirmMoodBtn = document.getElementById("confirmMoodBtn");
const retakeQuizBtn = document.getElementById("retakeQuizBtn");

const recommendationTitle = document.getElementById("recommendationTitle");
const recommendationMessage = document.getElementById("recommendationMessage");
const recommendationGrid = document.getElementById("recommendationGrid");

const categoryFilters = document.getElementById("categoryFilters");
const genreFilterWrap = document.getElementById("genreFilterWrap");
const fictionGenreFilter = document.getElementById("fictionGenreFilter");
const librarySearch = document.getElementById("librarySearch");

const musicPlayerWrap = document.getElementById("musicPlayerWrap");
const musicPlayer = document.getElementById("musicPlayer");
const nowPlayingTitle = document.getElementById("nowPlayingTitle");
const closePlayerBtn = document.getElementById("closePlayerBtn");

// ==========================================
// 2. MOOD INFORMATION
// ==========================================

const moods = {
  happy: {
    name: "Happy",
    icon: "☀️",
    description:
      "You seem to be feeling cheerful. Let's keep that lovely energy going!",
  },

  sad: {
    name: "Sad",
    icon: "🌧️",
    description:
      "You may be feeling a little low. Be gentle with yourself and take things slowly.",
  },

  stressed: {
    name: "Stressed",
    icon: "🌪️",
    description:
      "Things might feel overwhelming right now. A little breathing space could help.",
  },

  calm: {
    name: "Calm",
    icon: "🌿",
    description:
      "You seem to be feeling peaceful and balanced. Enjoy this quiet moment.",
  },

  motivated: {
    name: "Motivated",
    icon: "🚀",
    description:
      "You seem ready to take action. Let's channel that energy into something meaningful.",
  },

  tired: {
    name: "Tired",
    icon: "🌙",
    description:
      "You might be running low on energy. Give yourself permission to rest.",
  },
};

// ==========================================
// 3. QUESTIONNAIRE QUESTIONS
// ==========================================

const questions = [
  {
    question: "How would you describe your energy level today?",
    options: [
      "Full of energy",
      "Pretty normal",
      "A little low",
      "Completely drained",
    ],
  },

  {
    question: "How has your day been so far?",
    options: [
      "Fun and enjoyable",
      "Calm and peaceful",
      "Overwhelming",
      "Difficult or disappointing",
    ],
  },

  {
    question: "What would you rather do right now?",
    options: [
      "Meet friends or socialize",
      "Spend some quiet time alone",
      "Work on my goals",
      "Rest and do nothing",
    ],
  },

  {
    question: "What's happening inside your mind?",
    options: [
      "I'm thinking positively",
      "My mind feels peaceful",
      "I can't stop overthinking",
      "I'm feeling low or confused",
    ],
  },

  {
    question: "How easily can you focus right now?",
    options: [
      "Very easily",
      "Quite comfortably",
      "I'm struggling to focus",
      "I don't have the energy",
    ],
  },

  {
    question: "What would make you feel better right now?",
    options: [
      "Something fun and exciting",
      "Comfort and relaxation",
      "Something productive",
      "A little peace and quiet",
    ],
  },

  {
    question: "How would you describe your current mood?",
    options: [
      "Excited and cheerful",
      "Relaxed and content",
      "Restless and overwhelmed",
      "Low and exhausted",
    ],
  },
];

// ==========================================
// 4. MOOD SCORING
// ==========================================

const answerScores = [
  [{ happy: 2, motivated: 1 }, { calm: 1 }, { tired: 1, sad: 1 }, { tired: 3 }],

  [{ happy: 2 }, { calm: 2 }, { stressed: 3 }, { sad: 2 }],

  [{ happy: 1 }, { calm: 1 }, { motivated: 3 }, { tired: 2 }],

  [{ happy: 2 }, { calm: 2 }, { stressed: 3 }, { sad: 2 }],

  [{ motivated: 2 }, { calm: 1 }, { stressed: 2 }, { tired: 3 }],

  [
    { happy: 2 },
    { calm: 2, tired: 1 },
    { motivated: 3 },
    { tired: 1, stressed: 1 },
  ],

  [{ happy: 3 }, { calm: 3 }, { stressed: 3 }, { sad: 2, tired: 2 }],
];

// ==========================================
// 5. CONTENT LIBRARY
// ==========================================

// Music videos use YouTube video IDs.
// Articles and books link to their reading pages.
// Fiction books are free online editions.

const contentLibrary = [
  // --------------------------------------
  // MUSIC
  // --------------------------------------

  {
    id: 1,
    category: "music",
    genre: "bollywood",
    title: "Feel-Good Bollywood",
    icon: "🎵",
    description: "An upbeat Bollywood music selection for cheerful moments.",
    videoId: "XzhQ-FefINM",
    moods: ["happy", "motivated"],
  },

  {
    id: 2,
    category: "music",
    genre: "bollywood",
    title: "Bollywood Music Mix",
    icon: "🎧",
    description: "Enjoy a collection of Hindi songs and familiar melodies.",
    videoId: "pIvf9bOPXIw",
    moods: ["happy", "motivated", "sad"],
  },

  {
    id: 3,
    category: "music",
    genre: "instrumental",
    title: "Relaxing Piano Music",
    icon: "🎹",
    description: "Soft piano sounds for a peaceful break.",
    videoId: "E7EOjkGVmyo",
    moods: ["calm", "stressed", "tired", "sad"],
  },

  {
    id: 4,
    category: "music",
    genre: "instrumental",
    title: "Peaceful Instrumentals",
    icon: "🌿",
    description: "Gentle instrumental music for reading or relaxing.",
    videoId: "EaUQbQ2PL-4",
    moods: ["calm", "stressed", "tired"],
  },

  {
    id: 5,
    category: "music",
    genre: "lofi",
    title: "Lo-fi Study Music",
    icon: "☕",
    description: "A mellow soundtrack for concentration and quiet work.",
    videoId: "jfKfPfyJRdk",
    moods: ["motivated", "calm", "tired"],
  },

  // --------------------------------------
  // ARTICLES
  // --------------------------------------

  {
    id: 6,
    category: "article",
    title: "Understanding Stress",
    icon: "📰",
    description: "Understand stress and explore practical ways to manage it.",
    url: "https://www.nhs.uk/every-mind-matters/mental-health-issues/stress/",
    moods: ["stressed", "sad"],
  },

  {
    id: 7,
    category: "article",
    title: "The Art of Mindfulness",
    icon: "🌿",
    description:
      "Learn how to become more aware of your thoughts and surroundings.",
    url: "https://www.nhs.uk/mental-health/self-help/tips-and-support/mindfulness/",
    moods: ["calm", "stressed", "tired"],
  },

  {
    id: 8,
    category: "article",
    title: "Mental Wellbeing Tips",
    icon: "💜",
    description: "Explore everyday habits that can support your wellbeing.",
    url: "https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/",
    moods: ["happy", "sad", "calm"],
  },

  {
    id: 9,
    category: "article",
    title: "Every Mind Matters",
    icon: "🌸",
    description:
      "Find practical advice and resources for looking after your mind.",
    url: "https://www.nhs.uk/every-mind-matters/",
    moods: ["happy", "sad", "stressed", "motivated"],
  },

  {
    id: 10,
    category: "article",
    title: "Breathing Exercises for Stress",
    icon: "🌬️",
    description:
      "Learn a simple breathing exercise to help you pause and relax.",
    url: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/",
    moods: ["stressed", "tired"],
  },

  // --------------------------------------
  // FICTION - ROMANCE
  // --------------------------------------

  {
    id: 11,
    category: "fiction",
    genre: "romance",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    icon: "💕",
    description:
      "A classic romance filled with wit, misunderstandings and unexpected love.",
    url: "https://www.gutenberg.org/ebooks/1342",
    moods: ["happy", "calm", "sad"],
  },

  {
    id: 12,
    category: "fiction",
    genre: "romance",
    title: "Emma",
    author: "Jane Austen",
    icon: "🌷",
    description:
      "A charming novel about relationships, friendship and matchmaking.",
    url: "https://www.gutenberg.org/ebooks/158",
    moods: ["happy", "calm"],
  },

  // --------------------------------------
  // FICTION - MYSTERY
  // --------------------------------------

  {
    id: 13,
    category: "fiction",
    genre: "mystery",
    title: "The Sign of the Four",
    author: "Arthur Conan Doyle",
    icon: "🔍",
    description:
      "Join Sherlock Holmes in a mysterious detective investigation.",
    url: "https://www.gutenberg.org/ebooks/2097",
    moods: ["motivated", "happy", "calm"],
  },

  {
    id: 14,
    category: "fiction",
    genre: "mystery",
    title: "The Moonstone",
    author: "Wilkie Collins",
    icon: "🕵️",
    description:
      "A mysterious jewel disappears, leading to a fascinating investigation.",
    url: "https://www.gutenberg.org/ebooks/155",
    moods: ["motivated", "happy", "stressed"],
  },

  // --------------------------------------
  // FICTION - FANTASY
  // --------------------------------------

  {
    id: 15,
    category: "fiction",
    genre: "fantasy",
    title: "Alice's Adventures in Wonderland",
    author: "Lewis Carroll",
    icon: "🦋",
    description: "Follow Alice into a wonderfully strange and magical world.",
    url: "https://www.gutenberg.org/ebooks/11",
    moods: ["happy", "sad", "calm"],
  },

  {
    id: 16,
    category: "fiction",
    genre: "fantasy",
    title: "The Wonderful Wizard of Oz",
    author: "L. Frank Baum",
    icon: "🪄",
    description: "Join Dorothy on a magical adventure through the land of Oz.",
    url: "https://www.gutenberg.org/ebooks/55",
    moods: ["happy", "motivated", "sad"],
  },

  // --------------------------------------
  // FICTION - ADVENTURE
  // --------------------------------------

  {
    id: 17,
    category: "fiction",
    genre: "adventure",
    title: "Treasure Island",
    author: "Robert Louis Stevenson",
    icon: "🏴‍☠️",
    description:
      "A thrilling adventure involving pirates, treasure and a mysterious island.",
    url: "https://www.gutenberg.org/ebooks/120",
    moods: ["happy", "motivated", "stressed"],
  },

  {
    id: 18,
    category: "fiction",
    genre: "adventure",
    title: "Around the World in Eighty Days",
    author: "Jules Verne",
    icon: "🌍",
    description:
      "Join an exciting race around the world in this classic adventure.",
    url: "https://www.gutenberg.org/ebooks/103",
    moods: ["happy", "motivated"],
  },

  // --------------------------------------
  // ACTIVITIES
  // --------------------------------------

  {
    id: 19,
    category: "activity",
    title: "Try a Breathing Exercise",
    icon: "🌬️",
    description: "Follow a simple breathing exercise when you need a pause.",
    url: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/",
    moods: ["stressed", "sad"],
  },

  {
    id: 20,
    category: "activity",
    title: "Create a Gratitude List",
    icon: "✍️",
    description: "Write down three little things you appreciate today.",
    url: "https://www.nhs.uk/every-mind-matters/",
    moods: ["happy", "calm", "sad"],
  },

  {
    id: 21,
    category: "activity",
    title: "Plan Your Next Small Goal",
    icon: "🎯",
    description: "Choose one meaningful task and break it into smaller steps.",
    url: "https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/",
    moods: ["motivated", "tired"],
  },

  {
    id: 22,
    category: "activity",
    title: "Take a Mindful Walk",
    icon: "🚶",
    description: "Notice the colours, sounds and details around you.",
    url: "https://www.nhs.uk/mental-health/self-help/tips-and-support/mindfulness/",
    moods: ["calm", "stressed", "tired"],
  },
];

// ==========================================
// 6. APP STATE
// ==========================================

let currentQuestionIndex = 0;
let userAnswers = [];

let selectedMood = "";

let activeLibraryMood = "";
let activeCategory = "all";
let activeGenre = "all";

// ==========================================
// 7. OPEN DIRECT MOOD SELECTION
// ==========================================

directMoodBtn.addEventListener("click", function () {
  directMoodPanel.hidden = false;
  questionnairePanel.hidden = true;
  moodResult.hidden = true;

  selectedMood = "";
  discoverBtn.disabled = true;

  moodButtons.forEach(function (button) {
    button.classList.remove("selected");
  });

  directMoodPanel.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
});

// ==========================================
// 8. OPEN QUESTIONNAIRE
// ==========================================

questionnaireBtn.addEventListener("click", function () {
  directMoodPanel.hidden = true;
  questionnairePanel.hidden = false;
  moodResult.hidden = true;

  currentQuestionIndex = 0;
  userAnswers = [];
  selectedMood = "";

  displayQuestion();

  questionnairePanel.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
});

// ==========================================
// 9. DISPLAY QUESTION
// ==========================================

function displayQuestion() {
  const currentQuestion = questions[currentQuestionIndex];

  questionText.textContent = currentQuestion.question;

  questionOptions.innerHTML = "";

  currentQuestion.options.forEach(function (option, index) {
    const optionButton = document.createElement("button");

    optionButton.type = "button";
    optionButton.classList.add("answer-option");
    optionButton.textContent = option;

    if (userAnswers[currentQuestionIndex] === index) {
      optionButton.classList.add("selected");
    }

    optionButton.addEventListener("click", function () {
      const allOptions = questionOptions.querySelectorAll(".answer-option");

      allOptions.forEach(function (button) {
        button.classList.remove("selected");
      });

      optionButton.classList.add("selected");

      userAnswers[currentQuestionIndex] = index;

      nextQuestionBtn.disabled = false;
    });

    questionOptions.appendChild(optionButton);
  });

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  questionProgress.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;

  progressPercentage.textContent = `${Math.round(progress)}%`;

  progressFill.style.width = `${progress}%`;

  backQuestionBtn.disabled = currentQuestionIndex === 0;

  nextQuestionBtn.disabled = userAnswers[currentQuestionIndex] === undefined;

  nextQuestionBtn.textContent =
    currentQuestionIndex === questions.length - 1
      ? "See my result →"
      : "Next →";
}

// ==========================================
// 10. NEXT QUESTION
// ==========================================

nextQuestionBtn.addEventListener("click", function () {
  if (userAnswers[currentQuestionIndex] === undefined) {
    return;
  }

  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;

    displayQuestion();
  } else {
    calculateMood();
  }
});

// ==========================================
// 11. BACK QUESTION
// ==========================================

backQuestionBtn.addEventListener("click", function () {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;

    displayQuestion();
  }
});

// ==========================================
// 12. CALCULATE MOOD
// ==========================================

function calculateMood() {
  const scores = {
    happy: 0,
    sad: 0,
    stressed: 0,
    calm: 0,
    motivated: 0,
    tired: 0,
  };

  userAnswers.forEach(function (answerIndex, questionIndex) {
    const selectedScores = answerScores[questionIndex][answerIndex];

    for (const mood in selectedScores) {
      scores[mood] += selectedScores[mood];
    }
  });

  let highestMood = "calm";

  for (const mood in scores) {
    if (scores[mood] > scores[highestMood]) {
      highestMood = mood;
    }
  }

  showMoodResult(highestMood);
}

// ==========================================
// 13. SHOW MOOD RESULT
// ==========================================

function showMoodResult(mood) {
  selectedMood = mood;

  const result = moods[mood];

  directMoodPanel.hidden = true;
  questionnairePanel.hidden = true;
  moodResult.hidden = false;

  resultIcon.textContent = result.icon;
  predictedMood.textContent = result.name;
  moodExplanation.textContent = result.description;

  moodResult.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
}

// ==========================================
// 14. RETAKE QUESTIONNAIRE
// ==========================================

retakeQuizBtn.addEventListener("click", function () {
  currentQuestionIndex = 0;
  userAnswers = [];
  selectedMood = "";

  moodResult.hidden = true;
  questionnairePanel.hidden = false;

  displayQuestion();

  questionnairePanel.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
});

// ==========================================
// 15. CLOSE QUESTIONNAIRE
// ==========================================

closeQuizBtn.addEventListener("click", function () {
  questionnairePanel.hidden = true;
});

// ==========================================
// 16. DIRECT MOOD BUTTONS
// ==========================================

moodButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    moodButtons.forEach(function (moodButton) {
      moodButton.classList.remove("selected");
    });

    button.classList.add("selected");

    selectedMood = button.dataset.mood;

    discoverBtn.disabled = false;
  });
});

// ==========================================
// 17. DISCOVER DIRECTLY SELECTED MOOD
// ==========================================

discoverBtn.addEventListener("click", function () {
  if (!selectedMood || !moods[selectedMood]) {
    return;
  }

  showMoodResult(selectedMood);
});

// ==========================================
// 18. DISPLAY RECOMMENDATIONS
// ==========================================

function displayRecommendations(mood = "") {
  activeLibraryMood = mood;

  activeCategory = "all";
  activeGenre = "all";

  fictionGenreFilter.value = "all";
  librarySearch.value = "";

  categoryFilters.querySelectorAll(".filter-btn").forEach(function (button) {
    button.classList.toggle("active", button.dataset.category === "all");
  });

  if (mood && moods[mood]) {
    recommendationTitle.textContent = `${moods[mood].icon} Your ${moods[mood].name} mood corner`;

    recommendationMessage.textContent =
      "Explore music, stories and activities selected for your mood.";
  } else {
    recommendationTitle.textContent = "Explore your little mood library";

    recommendationMessage.textContent =
      "Find something lovely to listen to, read or explore.";
  }

  closeMusicPlayer();

  renderLibrary();

  document.getElementById("explore").scrollIntoView({
    behavior: "smooth",
  });
}

// ==========================================
// 19. RENDER LIBRARY CARDS
// ==========================================

function renderLibrary() {
  const searchTerm = librarySearch.value.trim().toLowerCase();

  const filteredItems = contentLibrary.filter(function (item) {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;

    const matchesGenre =
      activeCategory !== "fiction" ||
      activeGenre === "all" ||
      item.genre === activeGenre;

    const matchesMood =
      !activeLibraryMood || item.moods.includes(activeLibraryMood);

    const searchableText = [
      item.title,
      item.description,
      item.category,
      item.genre || "",
      item.author || "",
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(searchTerm);

    return matchesCategory && matchesGenre && matchesMood && matchesSearch;
  });

  recommendationGrid.innerHTML = "";

  genreFilterWrap.hidden = activeCategory !== "fiction";

  if (filteredItems.length === 0) {
    const emptyState = document.createElement("div");

    emptyState.classList.add("empty-state");

    const icon = document.createElement("div");
    icon.textContent = "🌷";

    const heading = document.createElement("h3");
    heading.textContent = "No recommendations found";

    const message = document.createElement("p");
    message.textContent = "Try another category, genre or search term.";

    emptyState.appendChild(icon);
    emptyState.appendChild(heading);
    emptyState.appendChild(message);

    recommendationGrid.appendChild(emptyState);

    return;
  }

  filteredItems.forEach(function (item) {
    const card = document.createElement("article");

    card.classList.add("recommendation-card");

    const icon = document.createElement("div");

    icon.classList.add("recommendation-icon");
    icon.textContent = item.icon;

    const category = document.createElement("p");

    category.classList.add("recommendation-category");
    category.textContent = item.category;

    const title = document.createElement("h3");

    title.textContent = item.title;

    const description = document.createElement("p");

    description.textContent = item.description;

    card.appendChild(icon);
    card.appendChild(category);
    card.appendChild(title);

    if (item.author) {
      const author = document.createElement("p");

      author.classList.add("recommendation-author");
      author.textContent = `By ${item.author}`;

      card.appendChild(author);
    }

    card.appendChild(description);

    // MUSIC CARD

    if (item.category === "music") {
      const playButton = document.createElement("button");

      playButton.type = "button";
      playButton.classList.add("recommendation-action");
      playButton.textContent = "▶ Play music";

      playButton.addEventListener("click", function () {
        playMusic(item);
      });

      card.appendChild(playButton);

      const youtubeLink = document.createElement("a");

      youtubeLink.href = `https://www.youtube.com/watch?v=${encodeURIComponent(item.videoId)}`;

      youtubeLink.target = "_blank";
      youtubeLink.rel = "noopener noreferrer";
      youtubeLink.classList.add("card-external-link");
      youtubeLink.textContent = "Open on YouTube ↗";

      card.appendChild(youtubeLink);
    }

    // ARTICLE, FICTION AND ACTIVITY CARDS
    else {
      const openLink = document.createElement("a");

      openLink.href = item.url;
      openLink.target = "_blank";
      openLink.rel = "noopener noreferrer";

      openLink.classList.add("recommendation-action");

      if (item.category === "fiction") {
        openLink.textContent = "Read story ↗";
      } else if (item.category === "article") {
        openLink.textContent = "Read article ↗";
      } else {
        openLink.textContent = "Explore activity ↗";
      }

      card.appendChild(openLink);
    }

    recommendationGrid.appendChild(card);
  });
}

// ==========================================
// 20. CATEGORY FILTERS
// ==========================================

categoryFilters.addEventListener("click", function (event) {
  const clickedButton = event.target.closest(".filter-btn");

  if (!clickedButton) {
    return;
  }

  activeCategory = clickedButton.dataset.category;

  activeGenre = "all";

  fictionGenreFilter.value = "all";

  categoryFilters.querySelectorAll(".filter-btn").forEach(function (button) {
    button.classList.toggle("active", button === clickedButton);
  });

  renderLibrary();
});

// ==========================================
// 21. FICTION GENRE FILTER
// ==========================================

fictionGenreFilter.addEventListener("change", function () {
  activeGenre = fictionGenreFilter.value;

  renderLibrary();
});

// ==========================================
// 22. LIBRARY SEARCH
// ==========================================

librarySearch.addEventListener("input", function () {
  renderLibrary();
});

// ==========================================
// 23. PLAY MUSIC
// ==========================================

function playMusic(item) {
  nowPlayingTitle.textContent = item.title;

  const videoUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.videoId)}?autoplay=1&rel=0`;

  musicPlayer.src = videoUrl;

  musicPlayerWrap.hidden = false;

  musicPlayerWrap.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
}

// ==========================================
// 24. CLOSE MUSIC PLAYER
// ==========================================

function closeMusicPlayer() {
  musicPlayer.src = "";

  musicPlayerWrap.hidden = true;
}

closePlayerBtn.addEventListener("click", function () {
  closeMusicPlayer();
});

// ==========================================
// 25. CONFIRM MOOD
// ==========================================

confirmMoodBtn.addEventListener("click", function () {
  if (!selectedMood || !moods[selectedMood]) {
    return;
  }

  const confirmedMood = selectedMood;

  moodResult.hidden = true;

  displayRecommendations(confirmedMood);
});

// ==========================================
// 26. INITIAL WEBSITE STATE
// ==========================================

discoverBtn.disabled = true;

nextQuestionBtn.disabled = true;

// Show the complete library when the website opens.

displayRecommendations("");
