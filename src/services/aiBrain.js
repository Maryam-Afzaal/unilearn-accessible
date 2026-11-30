// AI Brain for Accessible Learning
// Powers Q&A, diagram spatial parsing, math speech translation, document OCR simulation & quiz generation

export const SAMPLE_TOPICS = [
  "How does photosynthesis work?",
  "Explain Newton's third law of motion",
  "What is the difference between DNA and RNA?",
  "How do black holes bend light and time?",
  "Explain supply and demand in economics",
  "How does the human heart pump blood?"
];

// Rich AI Explanation Generator with Simple Language, Analogy, and Step-by-Step
export function generateAIExplanation(query) {
  const q = query.toLowerCase().trim();

  if (q.includes("photo") || q.includes("plant") || q.includes("sunlight")) {
    return {
      title: "Photosynthesis Explained Simply",
      summary: "Photosynthesis is the miraculous process plants use to turn sunlight, water, and air into sugar for food and oxygen for us to breathe.",
      analogy: "Think of a plant leaf like a tiny kitchen. The stove is the sun, the ingredients are water from the soil and carbon dioxide from the air, and the meal cooked is delicious plant sugar (glucose).",
      steps: [
        { step: 1, title: "Catching Sunlight", text: "Leaves have green solar panels called chlorophyll that absorb photons of sunlight." },
        { step: 2, title: "Drinking Water", text: "Roots suck up water from the soil and pump it upward through the stem into the leaves." },
        { step: 3, title: "Breathing in Air", text: "Microscopic pores called stomata breathe in carbon dioxide gas from the air." },
        { step: 4, title: "The Solar Reaction", text: "Sunlight energy splits water molecules and reassembles them with carbon dioxide into glucose sugar." },
        { step: 5, title: "Releasing Oxygen", text: "As a byproduct, the leaf releases fresh oxygen into the atmosphere, allowing humans and animals to breathe." }
      ],
      keyTakeaway: "Without photosynthesis, Earth would have no free oxygen and no plant food chain.",
      audioNarration: "Photosynthesis is how plants cook their own food using sunlight. In step one, leaves use green chlorophyll like solar panels to trap light. In step two, roots drink water from soil. In step three, leaves take in carbon dioxide gas from air. In step four, sunlight combines water and carbon dioxide to make energy-rich glucose sugar. Finally in step five, the plant releases fresh oxygen for us to breathe."
    };
  }

  if (q.includes("newton") || q.includes("law") || q.includes("motion") || q.includes("force")) {
    return {
      title: "Newton's Third Law of Motion",
      summary: "For every action, there is an equal and opposite reaction.",
      analogy: "When you jump off a small boat into the water, you push forward onto the dock, but the boat pushes backward into the water with the exact same amount of force.",
      steps: [
        { step: 1, title: "Forces Always Come in Pairs", text: "A single isolated force cannot exist in nature. Forces are interactions between two objects." },
        { step: 2, title: "Equal in Magnitude", text: "The strength of the push you give is exactly equal to the strength of the push you receive." },
        { step: 3, title: "Opposite in Direction", text: "If Object A pushes Object B forward, Object B automatically pushes Object A backward." },
        { step: 4, title: "Real World Application - Rockets", text: "Rocket engines blast heavy hot exhaust gas downward at incredible speed. In reaction, the gas pushes the rocket upward into space." }
      ],
      keyTakeaway: "Pushing against the world always means the world pushes right back against you with identical strength.",
      audioNarration: "Newton's third law states that for every action, there is an equal and opposite reaction. Step one: forces always occur in pairs. Step two: the force pushing forward has the exact same strength as the force pushing backward. Step three: this is how rockets launch into space—by blasting burning gas downward, the reaction forces the rocket upward."
    };
  }

  if (q.includes("heart") || q.includes("blood") || q.includes("circulat")) {
    return {
      title: "The Human Heart & Blood Circulation",
      summary: "Your heart is a tireless muscular pump about the size of your fist that beats 100,000 times a day to supply oxygen to every cell.",
      analogy: "Think of your cardiovascular system as a city delivery highway. The heart is the central sorting warehouse, red blood cells are delivery vans, oxygen is the package, and veins and arteries are one-way streets.",
      steps: [
        { step: 1, title: "Right Atrium Receives Used Blood", text: "Dark, oxygen-depleted blood returns from the body and enters the right upper chamber." },
        { step: 2, title: "Right Ventricle Pumps to Lungs", text: "The heart contracts and sends blood into the lungs, where it exhales carbon dioxide and picks up fresh oxygen." },
        { step: 3, title: "Left Atrium Receives Oxygenated Blood", text: "Bright red, oxygen-rich blood returns from the lungs into the left upper chamber." },
        { step: 4, title: "Left Ventricle Powers the Body", text: "With the strongest contraction, the left ventricle pumps blood out through the aorta to the brain, muscles, and organs." }
      ],
      keyTakeaway: "The right side handles low-oxygen blood to the lungs; the left side handles high-oxygen blood to the rest of the body.",
      audioNarration: "Your heart has four chambers that act as a dual pump. The right side receives oxygen-tired blood from your body and sends it to the lungs to pick up fresh oxygen. The left side takes that freshly oxygenated blood and pumps it with high pressure to your brain and body."
    };
  }

  if (q.includes("black hole") || q.includes("gravity") || q.includes("space")) {
    return {
      title: "Black Holes and Warped Space-Time",
      summary: "A black hole is an astronomical object with gravity so intense that nothing—not even the fastest thing in the universe, light—can escape its grasp.",
      analogy: "Imagine a heavy bowling ball placed on a soft trampoline. It creates a deep funnel indentation. If a marble rolls too close to the funnel edge, it inevitably slides into the center.",
      steps: [
        { step: 1, title: "Birth from Collapsed Stars", text: "When a massive star runs out of nuclear fuel, it collapses under its own immense weight into an infinitely dense point." },
        { step: 2, title: "The Event Horizon", text: "This is the invisible boundary or point of no return. Once anything crosses this boundary, escape velocity exceeds the speed of light." },
        { step: 3, title: "Gravitational Time Dilation", text: "Because gravity is so extreme, time ticks noticeably slower near a black hole compared to an observer far away." },
        { step: 4, title: "Bending Light (Gravitational Lensing)", text: "Light rays passing near the black hole are bent into rings and distorted halos, allowing astronomers to detect them." }
      ],
      keyTakeaway: "Black holes are not cosmic vacuums that suck everything; they are gravity wells where spacetime itself curves infinitely inward.",
      audioNarration: "A black hole is formed when a gigantic dying star collapses into an ultra-dense point. It creates a point of no return called the Event Horizon. Inside this boundary, gravity is so strong that even light cannot escape, and time flows significantly slower."
    };
  }

  // General fallback dynamic generator
  return {
    title: `Understanding: ${query}`,
    summary: `Here is a clear, accessible breakdown of ${query} designed specifically for auditory learning.`,
    analogy: `Imagine this topic like building a bridge: you start with solid bedrock concepts, build the support arches, and then cross smoothly to complex understanding.`,
    steps: [
      { step: 1, title: "Core Definition", text: `${query} represents fundamental principles in its domain, acting as a foundational building block for deeper study.` },
      { step: 2, title: "How It Works", text: `Each component interacts systematically with the next, creating a predictable chain of causes and effects.` },
      { step: 3, title: "Practical Application", text: `Understanding this allows students and researchers to solve real-world problems and anticipate outcomes.` },
      { step: 4, title: "Step-by-Step Mastery", text: `By practicing with voice explanations and quizzes, you can build permanent auditory intuition.` }
    ],
    keyTakeaway: `${query} becomes simple when broken down into logical audio steps.`,
    audioNarration: `Here is an explanation of ${query}. At its core, this topic is built upon interconnected principles. When you understand the basic cause and effect chain, practical applications become intuitive and clear.`
  };
}

// Built-in Preset Diagrams with Spatial Decomposition (for AI Image & Diagram Explainer)
export const PRESET_DIAGRAMS = [
  {
    id: "cell",
    title: "Animal Cell Anatomy",
    category: "Biology",
    imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80",
    description: "Cross-section illustration of an animal cell showing organelles suspended in cytoplasm enclosed by a cell membrane.",
    spatialAnalysis: {
      overview: "The diagram is a spherical cross-section. The outer boundary is the cell membrane. In the dead center sits the large nucleus. Surrounding the nucleus in all directions are mitochondria, endoplasmic reticulum, and ribosomes floating in jelly-like cytoplasm.",
      orientation: "Top is labeled North, center is the core nucleus, bottom is the base membrane.",
      elements: [
        { name: "Cell Membrane", position: "Outer perimeter ring", function: "Flexible protective barrier controlling what enters and exits the cell." },
        { name: "Nucleus", position: "Dead center core (large dark sphere)", function: "The brain of the cell containing genetic blueprint DNA." },
        { name: "Mitochondria", position: "Upper right and lower left quadrants (oval shaped with zigzag inner folds)", function: "The powerhouses generating ATP chemical energy." },
        { name: "Endoplasmic Reticulum (ER)", position: "Directly hugging the outside of the central nucleus", function: "Folded membranous highway folding and transporting proteins." },
        { name: "Ribosomes", position: "Tiny speckles dotted along the rough ER and free floating", function: "Protein synthesis factories translating RNA messages." },
        { name: "Cytoplasm", position: "The entire inner space filling every quadrant", function: "Clear jelly fluid providing structural cushioning for organelles." }
      ],
      spatialRelationships: "The endoplasmic reticulum wraps tightly around the central nucleus like a scarf. The mitochondria are positioned midway between the nucleus and the outer membrane for efficient energy distribution.",
      spokenAudio: "Animal Cell Anatomy diagram. Starting at the center, you have the spherical Nucleus holding the DNA. Hugging the nucleus is the folded Endoplasmic Reticulum. In the upper-right and lower-left, you find oval-shaped Mitochondria, the powerhouses of the cell. Dotting the entire interior are microscopic protein factories called Ribosomes, all suspended within clear jelly-like Cytoplasm, sealed by the outer protective Cell Membrane."
    }
  },
  {
    id: "water-cycle",
    title: "The Water Cycle (Hydrologic Cycle)",
    category: "Earth Science",
    imageUrl: "https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=600&q=80",
    description: "Circular ecosystem diagram displaying evaporation from oceans, condensation into clouds, precipitation onto mountains, and river runoff back to sea.",
    spatialAnalysis: {
      overview: "The diagram depicts a landscape from right to left. On the lower right is a vast blue ocean. On the upper left are towering snow-capped mountains. The cycle moves continuously in a clockwise circular loop.",
      orientation: "Clockwise loop: Ocean at lower-right -> Atmosphere at top -> Mountains at upper-left -> Rivers at center-left.",
      elements: [
        { name: "Evaporation", position: "Lower right, directly above the ocean", function: "Sunlight warms ocean water, converting liquid into invisible rising water vapor." },
        { name: "Condensation", position: "Top center, high in the sky", function: "Rising vapor cools down and clumps together to form fluffy white and grey clouds." },
        { name: "Precipitation", position: "Upper left, directly above mountain peaks", function: "Heavy clouds drop liquid water as rain or frozen water as snow." },
        { name: "Surface Runoff & Ground Collection", position: "Middle left sloping down to bottom right", function: "Mountain snow melts into rushing streams and rivers, flowing back home into the ocean." }
      ],
      spatialRelationships: "Rising arrows on the right indicate upward movement of vapor. Horizontal arrows at the top show wind blowing clouds westward toward mountains. Sloping downward arrows show gravity pulling river water back to sea level.",
      spokenAudio: "The Water Cycle diagram is a continuous clockwise loop. At the lower right, ocean water evaporates upward as vapor into the sky. At top center, it condenses into rain clouds. The wind carries these clouds left over high mountains, where heavy precipitation falls as rain and snow. Finally, melting water forms rivers that flow downward from left to right, returning to the ocean to begin the cycle again."
    }
  },
  {
    id: "circuit",
    title: "Simple Electric Circuit Schematic",
    category: "Physics",
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    description: "Standard electrical schematic rectangular loop containing a DC battery source, open/close switch, resistor, and light bulb.",
    spatialAnalysis: {
      overview: "The schematic is drawn as a neat closed rectangle with wire lines. The top wire contains a switch, the right wire contains a light bulb, the bottom wire has a resistor, and the left wire has a DC voltage battery.",
      orientation: "Left wire is power source, top is the control switch, right is the electrical load, bottom is current limiting resistor.",
      elements: [
        { name: "DC Battery", position: "Left vertical branch (represented by alternating long and short parallel lines)", function: "Supplies electromotive voltage force to push electrons through the wire." },
        { name: "Toggle Switch", position: "Top horizontal branch (a hinged lever line)", function: "Opens or closes the circuit loop to interrupt or permit current flow." },
        { name: "Light Bulb (Load)", position: "Right vertical branch (circle with an interior cross filament)", function: "Converts electrical current into radiant visible light and thermal heat." },
        { name: "Resistor", position: "Bottom horizontal branch (zigzag saw-tooth pattern line)", function: "Restricts current flow to protect the light bulb from burning out." }
      ],
      spatialRelationships: "All four elements are connected in series along a single continuous perimeter loop. If the top switch opens, the entire loop breaks and the right bulb darkens immediately.",
      spokenAudio: "Simple Electric Circuit diagram. On the left vertical wire is the DC Battery creating voltage. On the top wire is a mechanical Switch that opens or closes the circuit. On the right wire is a glowing Light Bulb. On the bottom wire is a zigzag Resistor controlling current. Because they are wired in series, opening the switch instantly cuts power to the entire circuit."
    }
  }
];

// Mathematical Speech Converter & Step-by-Step Solver
export const SAMPLE_MATH_FORMULAS = [
  {
    id: "quadratic",
    name: "Quadratic Formula",
    latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
    plainText: "x = (-b ± √(b² - 4ac)) / (2a)",
    spokenTranslation: "x equals, open fraction, negative b, plus or minus, square root of, open parenthesis, b squared minus 4 a c, close parenthesis, all divided by, 2 a, close fraction.",
    explanation: "This formula calculates the exact x-intercepts or roots of any standard quadratic equation written as a x squared plus b x plus c equals zero.",
    exampleProblem: "Find the roots of 2x² - 4x - 6 = 0",
    steps: [
      { step: 1, text: "Identify coefficients: a = 2, b = -4, c = -6." },
      { step: 2, text: "Calculate discriminant: b² - 4ac = (-4)² - 4(2)(-6) = 16 + 48 = 64." },
      { step: 3, text: "Square root of discriminant: √64 = 8." },
      { step: 4, text: "Apply formula: x = (-(-4) ± 8) / (2 × 2) = (4 ± 8) / 4." },
      { step: 5, text: "Calculate two solutions: x₁ = (4 + 8)/4 = 3, and x₂ = (4 - 8)/4 = -1." }
    ]
  },
  {
    id: "einstein",
    name: "Mass-Energy Equivalence",
    latex: "E = mc^2",
    plainText: "E = m * c²",
    spokenTranslation: "Capital E equals m times c squared. Energy equals mass multiplied by the speed of light squared.",
    explanation: "Albert Einstein's famous equation showing that mass and energy are two forms of the exact same physical thing and can be converted into one another.",
    exampleProblem: "Calculate energy stored in 1 kilogram of matter",
    steps: [
      { step: 1, text: "Given mass m = 1 kilogram." },
      { step: 2, text: "Speed of light c is approximately 300,000,000 meters per second (3 × 10⁸ m/s)." },
      { step: 3, text: "Square the speed of light: c² = (3 × 10⁸)² = 9 × 10¹⁶ meters squared per second squared." },
      { step: 4, text: "Multiply mass times c squared: E = 1 × 9 × 10¹⁶ = 90 petajoules of raw energy!" }
    ]
  },
  {
    id: "pythagoras",
    name: "Pythagorean Theorem",
    latex: "a^2 + b^2 = c^2",
    plainText: "a² + b² = c²",
    spokenTranslation: "a squared, plus b squared, equals c squared. The sum of the squares of the two shorter legs of a right triangle equals the square of the hypotenuse.",
    explanation: "Fundamental geometric relation among the three sides of any right-angled triangle.",
    exampleProblem: "Find hypotenuse c when leg a = 3 and leg b = 4",
    steps: [
      { step: 1, text: "Calculate square of leg a: 3² = 9." },
      { step: 2, text: "Calculate square of leg b: 4² = 16." },
      { step: 3, text: "Sum the squares: a² + b² = 9 + 16 = 25." },
      { step: 4, text: "Take square root of both sides: c = √25 = 5 units." }
    ]
  },
  {
    id: "circle-area",
    name: "Area of a Circle",
    latex: "A = \\pi r^2",
    plainText: "A = π * r²",
    spokenTranslation: "Capital A equals pi times r squared. Area equals pi multiplied by radius squared.",
    explanation: "Calculates the total two-dimensional surface space enclosed inside a circular boundary.",
    exampleProblem: "Find area of circle with radius r = 7 cm",
    steps: [
      { step: 1, text: "Square radius: r² = 7 × 7 = 49 cm²." },
      { step: 2, text: "Multiply by pi (approximated as 22/7 or 3.14159): Area = (22/7) × 49 = 22 × 7 = 154 cm²." }
    ]
  }
];

// Smart Document Reader Sample Materials
export const SAMPLE_DOCUMENTS = [
  {
    id: "doc-1",
    title: "Chapter 1: Introduction to Cell Biology.pdf",
    type: "PDF Document",
    pages: 4,
    dateUploaded: "Nov 28, 2026",
    readingTime: "5 min",
    sections: [
      {
        heading: "1.1 The Definition of Life",
        content: "All living organisms are composed of one or more basic units called cells. The cell is the smallest structural and functional unit capable of independent reproduction and metabolic activity. Organisms range from microscopic single-celled bacteria to massive multi-trillion-celled blue whales."
      },
      {
        heading: "1.2 Prokaryotes vs. Eukaryotes",
        content: "Biologists classify all life into two broad categories based on cell architecture: Prokaryotes and Eukaryotes. Prokaryotes, such as bacteria and archaea, lack a membrane-bound nucleus and membrane-bound organelles. Their DNA floats freely in a nucleoid region. In contrast, Eukaryotic cells possess a distinct nucleus housing genetic material, alongside specialized compartments including mitochondria and endoplasmic reticulum."
      },
      {
        heading: "1.3 The Fluid Mosaic Model",
        content: "The cell membrane structure is famously described as a fluid mosaic model. A double layer of phospholipids forms a flexible sea, studded with embedded proteins that act as selective channels, receptors for hormones, and anchors to the cytoskeleton."
      }
    ]
  },
  {
    id: "doc-2",
    title: "Lecture Notes: Principles of Microeconomics.docx",
    type: "Lecture Notes",
    pages: 2,
    dateUploaded: "Nov 29, 2026",
    readingTime: "3 min",
    sections: [
      {
        heading: "The Law of Demand",
        content: "As the price of a good or service rises, the quantity demanded by consumers naturally falls, assuming all other factors remain unchanged. Conversely, when prices decrease, consumer purchasing power expands and demand increases."
      },
      {
        heading: "Market Equilibrium",
        content: "Equilibrium occurs at the precise price point where consumer demand matches supplier production. At this intersection, there is neither an excess surplus nor an unmet shortage in the economy."
      }
    ]
  }
];

// Interactive Audio Quizzes with Voice/Keyboard Answers
export const SAMPLE_QUIZZES = [
  {
    id: "quiz-biology",
    topic: "Cell Biology & Energy",
    questions: [
      {
        id: 1,
        question: "Which cellular organelle is universally known as the powerhouse of the cell?",
        options: [
          { key: "A", text: "Nucleus", isCorrect: false },
          { key: "B", text: "Mitochondria", isCorrect: true },
          { key: "C", text: "Ribosome", isCorrect: false },
          { key: "D", text: "Endoplasmic Reticulum", isCorrect: false }
        ],
        explanation: "Mitochondria produce ATP, the cellular energy currency, through oxidative phosphorylation."
      },
      {
        id: 2,
        question: "What green pigment inside leaves captures sunlight for photosynthesis?",
        options: [
          { key: "A", text: "Hemoglobin", isCorrect: false },
          { key: "B", text: "Melanin", isCorrect: false },
          { key: "C", text: "Chlorophyll", isCorrect: true },
          { key: "D", text: "Carotene", isCorrect: false }
        ],
        explanation: "Chlorophyll absorbs red and blue light while reflecting green light, giving plants their color and capturing light photons."
      },
      {
        id: 3,
        question: "What is the primary gas released into the air as a byproduct of photosynthesis?",
        options: [
          { key: "A", text: "Carbon Dioxide", isCorrect: false },
          { key: "B", text: "Nitrogen", isCorrect: false },
          { key: "C", text: "Oxygen", isCorrect: true },
          { key: "D", text: "Methane", isCorrect: false }
        ],
        explanation: "Plants split water molecules using solar energy, releasing free oxygen into the atmosphere."
      }
    ]
  },
  {
    id: "quiz-physics",
    topic: "Laws of Physics",
    questions: [
      {
        id: 1,
        question: "According to Newton's Third Law, if object A exerts a force on object B, what does object B do?",
        options: [
          { key: "A", text: "Absorbs the force and remains unaffected", isCorrect: false },
          { key: "B", text: "Exerts an equal and opposite force back on object A", isCorrect: true },
          { key: "C", text: "Exerts half the force back in the same direction", isCorrect: false },
          { key: "D", text: "Reflects the force in a 90-degree angle", isCorrect: false }
        ],
        explanation: "Forces always exist in matched pairs: equal in magnitude, opposite in direction."
      },
      {
        id: 2,
        question: "In Einstein's mass-energy equation E = mc², what does the letter 'c' stand for?",
        options: [
          { key: "A", text: "Speed of Sound", isCorrect: false },
          { key: "B", text: "Circumference of Earth", isCorrect: false },
          { key: "C", text: "Speed of Light in a vacuum", isCorrect: true },
          { key: "D", text: "Celsius Temperature", isCorrect: false }
        ],
        explanation: "The constant 'c' originates from the Latin 'celeritas' meaning swiftness, representing light's cosmic speed limit."
      }
    ]
  }
];

// Student Progress Stats
export const INITIAL_STUDENT_PROGRESS = {
  studentName: "Ali Raza",
  overallProgress: 78,
  lessonsCompleted: 14,
  quizzesTaken: 8,
  averageQuizScore: 92,
  audioStudyHours: 19.5,
  currentStreakDays: 6,
  recentActivities: [
    { type: "lesson", title: "Photosynthesis Step-by-Step", timestamp: "Today, 4:20 PM", status: "Completed" },
    { type: "quiz", title: "Cell Biology & Energy Quiz", timestamp: "Today, 5:10 PM", score: "3/3 (100%)" },
    { type: "math", title: "Quadratic Formula Speech Breakdown", timestamp: "Yesterday, 3:00 PM", status: "Completed" },
    { type: "diagram", title: "Animal Cell Spatial Audio Explainer", timestamp: "Yesterday, 6:45 PM", status: "Explored" }
  ],
  strengths: ["Cell Biology", "Photosynthesis", "Algebra & Quadratic Roots"],
  recommendations: [
    "Review Newton's second law calculation equations.",
    "Try the physics audio quiz to strengthen force vectors.",
    "Listen to Chapter 1.2 on Prokaryotic vs Eukaryotic cells."
  ]
};

// ==========================================
// ADAPTIQ MULTI-DISABILITY EXPANSION MODULES
// ==========================================

// 1. Sign Language Dictionary (ASL Signs with visual representations, motion guides & finger spelling)
export const SIGN_LANGUAGE_DICTIONARY = [
  {
    id: "hello",
    word: "Hello",
    category: "Greetings",
    handPosition: "Dominant hand touches near the forehead temple, then moves outwards and away like an open salute.",
    animationIcon: "👋",
    motionGuide: "Start at temple ➔ Extend forward with open flat palm.",
    spokenAudio: "Sign for Hello. Touch your forehead with a flat hand and push outward like a friendly salute.",
    difficulty: "Basic"
  },
  {
    id: "thank-you",
    word: "Thank You",
    category: "Politeness",
    handPosition: "Flat hand fingers touch your chin or lips, then move outward toward the other person.",
    animationIcon: "🙏",
    motionGuide: "Fingertips on chin ➔ Move forward toward person with palm facing up.",
    spokenAudio: "Sign for Thank You. Place fingers on your chin and extend hand forward with an open palm.",
    difficulty: "Basic"
  },
  {
    id: "please",
    word: "Please",
    category: "Politeness",
    handPosition: "Open flat palm rubs in a gentle clockwise circle over the center of your chest.",
    animationIcon: "🤲",
    motionGuide: "Flat palm on chest ➔ Circular rubbing motion clockwise.",
    spokenAudio: "Sign for Please. Rub your flat hand in a circle over your heart.",
    difficulty: "Basic"
  },
  {
    id: "help",
    word: "Help",
    category: "Assistance",
    handPosition: "Closed fist with thumb up (like a thumbs up) placed on top of flat horizontal palm, both moving upward together.",
    animationIcon: "🤝",
    motionGuide: "Fist on flat palm ➔ Lift both hands upward together.",
    spokenAudio: "Sign for Help. Place a thumbs-up fist onto your other flat palm and lift both up.",
    difficulty: "Important"
  },
  {
    id: "learn",
    word: "Learn",
    category: "Education",
    handPosition: "One hand acts like picking up knowledge from a flat palm book and placing it onto your forehead.",
    animationIcon: "🧠",
    motionGuide: "Fingers pick from palm ➔ Draw upward to touch forehead.",
    spokenAudio: "Sign for Learn. Pretend to pick up thoughts from your open palm and place them onto your forehead.",
    difficulty: "Academic"
  },
  {
    id: "school",
    word: "School",
    category: "Education",
    handPosition: "Clap flat hands together horizontally twice, like a teacher clapping for attention.",
    animationIcon: "🏫",
    motionGuide: "Two gentle horizontal claps with palms facing each other.",
    spokenAudio: "Sign for School. Clap your open palms together horizontally twice.",
    difficulty: "Basic"
  },
  {
    id: "teacher",
    word: "Teacher",
    category: "Education",
    handPosition: "Both hands pinch near the temples and push outward (sign for teach), then both flat hands move down (person sign).",
    animationIcon: "👩‍🏫",
    motionGuide: "Pinch from temples outward ➔ Flat hands slide down.",
    spokenAudio: "Sign for Teacher. Pinch near temples pushing outward, then move hands down to indicate a person.",
    difficulty: "Academic"
  },
  {
    id: "friend",
    word: "Friend",
    category: "Social",
    handPosition: "Index fingers of both hands hook together one way, then reverse and hook the other way.",
    animationIcon: "🤝",
    motionGuide: "Hook index fingers right over left ➔ Reverse left over right.",
    spokenAudio: "Sign for Friend. Hook your index fingers together like a chain link.",
    difficulty: "Basic"
  },
  {
    id: "yes",
    word: "Yes",
    category: "Responses",
    handPosition: "Make a fist (S-hand shape) and nod your wrist up and down like a nodding head.",
    animationIcon: "✊",
    motionGuide: "Fist nods up and down twice.",
    spokenAudio: "Sign for Yes. Make a gentle fist and nod your hand up and down.",
    difficulty: "Basic"
  },
  {
    id: "no",
    word: "No",
    category: "Responses",
    handPosition: "Index finger and middle finger snap down onto the thumb, like a bird beak snapping shut.",
    animationIcon: "👌",
    motionGuide: "Two fingers tap thumb quickly twice.",
    spokenAudio: "Sign for No. Snap your index and middle fingers down onto your thumb.",
    difficulty: "Basic"
  },
  {
    id: "water",
    word: "Water",
    category: "Essentials",
    handPosition: "Make a 'W' shape with three fingers, and tap the index finger against your chin twice.",
    animationIcon: "💧",
    motionGuide: "Three-finger 'W' taps chin twice.",
    spokenAudio: "Sign for Water. Make a W with three fingers and tap your chin twice.",
    difficulty: "Basic"
  },
  {
    id: "good-morning",
    word: "Good Morning",
    category: "Greetings",
    handPosition: "Sign 'Good' (fingers to chin then down to palm), then dominant arm rises like the sun over the other arm.",
    animationIcon: "🌅",
    motionGuide: "Hand from chin to palm ➔ Arm rises like sunrise.",
    spokenAudio: "Sign for Good Morning. Sign good from your chin, then raise your arm like the morning sun.",
    difficulty: "Compound"
  }
];

// Translates any arbitrary sentence or word into sign sequence
export function translateTextToSignSequence(text) {
  const words = text.trim().toLowerCase().split(/\s+/);
  const sequence = [];

  words.forEach(w => {
    const cleanWord = w.replace(/[^a-z0-9]/gi, '');
    const matched = SIGN_LANGUAGE_DICTIONARY.find(
      s => s.word.toLowerCase() === cleanWord || s.id === cleanWord
    );

    if (matched) {
      sequence.push({
        type: 'word',
        item: matched
      });
    } else if (cleanWord.length > 0) {
      // Finger-spelling fallback for words not in common dictionary
      sequence.push({
        type: 'spelling',
        word: cleanWord.toUpperCase(),
        letters: cleanWord.toUpperCase().split('')
      });
    }
  });

  return sequence;
}

// 2. Autism Spectrum Support Modules (Literal Explanations, Social Stories, Emotion Tools)
export const AUTISM_SOCIAL_STORIES = [
  {
    id: "raising-hand",
    title: "Raising My Hand in Class",
    situation: "When I have a question or know the answer in school.",
    steps: [
      { step: 1, text: "I lift my hand straight up into the air quietly." },
      { step: 2, text: "I keep my mouth closed and wait patiently for the teacher to call my name." },
      { step: 3, text: "Sometimes the teacher calls on someone else first. That is okay. My turn will come." },
      { step: 4, text: "When the teacher says my name, I speak in a calm, clear voice." }
    ],
    reassurance: "Waiting with my hand raised is respectful and shows I am a great listener."
  },
  {
    id: "loud-classroom",
    title: "When the Classroom Gets Loud",
    situation: "During science experiments, recess, or bell rings when sounds feel too strong.",
    steps: [
      { step: 1, text: "I take a slow, deep breath in through my nose for 4 seconds." },
      { step: 2, text: "I can put on my noise-canceling headphones or cover my ears." },
      { step: 3, text: "I can look at my visual calming card or drink water." },
      { step: 4, text: "If I still feel overwhelmed, I show my teacher my 'Break Card'." }
    ],
    reassurance: "It is normal for sounds to feel intense. I have tools to stay safe and calm."
  },
  {
    id: "group-work",
    title: "Working in a Group with Classmates",
    situation: "When the teacher assigns a project with other students.",
    steps: [
      { step: 1, text: "We sit together and agree on who does which part." },
      { step: 2, text: "I listen when others talk without interrupting." },
      { step: 3, text: "I do my assigned task carefully." },
      { step: 4, text: "If we disagree, we use a voting system or ask the teacher for guidance." }
    ],
    reassurance: "Every teammate has different ideas, and combining them makes the project stronger."
  }
];

export const EMOTION_REGULATION_CARDS = [
  {
    emotion: "Overwhelmed / Sensory Overload",
    color: "bg-red-50 border-red-300 text-red-900",
    icon: "⚡",
    sensoryAction: "4-7-8 Deep Breathing Exercise",
    guidance: "Breathe in quietly for 4 seconds, hold your breath for 7 seconds, then exhale completely through your mouth for 8 seconds. Repeat 3 times.",
    teacherCardText: "I am experiencing sensory overload. I need 3 minutes in the quiet corner."
  },
  {
    emotion: "Confused or Stuck",
    color: "bg-amber-50 border-amber-300 text-amber-900",
    icon: "🤔",
    sensoryAction: "Break Down into 1 Next Step",
    guidance: "Do not worry about the whole page. Look only at Step 1. What is the very first sentence asking you to find?",
    teacherCardText: "I am confused by this instruction. Could you please show me one example?"
  },
  {
    emotion: "Restless or Fidgety (ADHD)",
    color: "bg-blue-50 border-blue-300 text-blue-900",
    icon: "🏃",
    sensoryAction: "Physical Reset / Chair Push-Ups",
    guidance: "Place both hands flat on your chair seat next to your hips. Push down firmly to lift your body slightly for 5 seconds. Repeat 5 times.",
    teacherCardText: "I have extra physical energy. I am taking a 1-minute movement stretch."
  },
  {
    emotion: "Calm and Focused",
    color: "bg-emerald-50 border-emerald-300 text-emerald-900",
    icon: "🌱",
    sensoryAction: "Maintain Momentum & Reward",
    guidance: "Your brain is in peak learning state. Tackle the hardest problem right now while your energy is high!",
    teacherCardText: "I am ready and confident to complete this assignment."
  }
];

// 3. ADHD Chunking Engine (Transforms overwhelming walls of text into micro-bullets with bold keywords)
export function chunkTextForADHD(rawText) {
  if (!rawText || !rawText.trim()) return [];

  const rawSentences = rawText
    .split(/(?<=[.?!])\s+/)
    .map(s => s.trim())
    .filter(Boolean);

  return rawSentences.map((sentence, index) => {
    const words = sentence.split(' ');
    // Highlight first 2-3 words as high-contrast anchor
    const anchor = words.slice(0, 3).join(' ');
    const remainder = words.slice(3).join(' ');

    return {
      id: index + 1,
      anchor: anchor,
      text: remainder,
      fullText: sentence,
      estimatedSeconds: Math.max(2, Math.round(words.length * 0.35))
    };
  });
}

// ========================================================
// 4. OMNIPRESENT VOICE AI CO-PILOT & AUDIO GPS ENGINE
// Designed specifically for blind students to answer any
// question and guide them on what keyboard keys to press!
// ========================================================

export const PAGE_ORIENTATION_GUIDE = {
  home: {
    title: "Home Page",
    orientation: "You are on the Home Page of UniLearn. From here you can access all 10 accessible learning tools.",
    keyboardGuide: "Press Tab to cycle through all 10 tools, press Enter to open the selected tool, or press Alt + V to speak directly to me. To stop my voice at any time, press Alt + S."
  },
  'ai-assistant': {
    title: "AI Learning Assistant",
    orientation: "You are in the AI Learning Assistant. You can ask any question using your voice or keyboard.",
    keyboardGuide: "Press the Spacebar or say your question. Press Tab to jump to the question input box, or press Alt + S to silence my voice."
  },
  'diagram-explainer': {
    title: "AI Diagram Explainer",
    orientation: "You are in the AI Diagram Explainer. It translates visual textbook diagrams like animal cells and water cycles into spatial audio.",
    keyboardGuide: "Press Tab to choose a diagram, press Enter to listen to the spatial description, or press Spacebar to play or pause the audio breakdown."
  },
  'text-to-speech': {
    title: "Text-to-Speech Learning Reader",
    orientation: "You are in the Text-to-Speech Reader. Here you can listen to complete lessons with sentence highlighting.",
    keyboardGuide: "Press Spacebar to Play or Pause the reading. Press number keys 1 to 5 to adjust reading speed from slow to fast."
  },
  'document-reader': {
    title: "Smart Document Reader",
    orientation: "You are in the Smart Document Reader. It extracts scanned book pages and PDFs into clean vertical reading order.",
    keyboardGuide: "Press Tab to reach the Upload Document button, or press Enter to read the current loaded chapter from the top."
  },
  'math-reader': {
    title: "Math and Formula Reader",
    orientation: "You are in the Math and Formula Reader. It translates complex mathematical equations into spoken words.",
    keyboardGuide: "Press Enter to hear the current equation spoken aloud, or press Spacebar to solve it step by step."
  },
  'sign-interpreter': {
    title: "Sign Language Interpreter",
    orientation: "You are in the Sign Language Interpreter for deaf and non-verbal communication.",
    keyboardGuide: "Press 1 to switch to Voice to Sign animations, press 2 to switch to Camera Sign Recognition, or speak to translate live words into sign gestures."
  },
  'neurodivergent-hub': {
    title: "ADHD and Autism Adaptive Hub",
    orientation: "You are in the Neurodivergent Adaptive Hub featuring focus burst timers and social story guides.",
    keyboardGuide: "Press Spacebar to Start or Pause your 25-minute Pomodoro focus timer. Press Tab to switch to Autism calming tools."
  },
  'voice-nav-hub': {
    title: "Voice Navigation Command Center",
    orientation: "You are in the Voice Navigation Command Center with all voice shortcut commands.",
    keyboardGuide: "Press Alt + V to toggle the microphone. Say 'Go Home', 'Open Math', or 'Start Quiz' to navigate instantly."
  },
  'accessible-quiz': {
    title: "Accessible Audio Quiz",
    orientation: "You are in the Accessible Audio Quiz. Questions are read aloud automatically.",
    keyboardGuide: "Press key 1 for Option A, key 2 for Option B, key 3 for Option C, or key 4 for Option D. You can also simply speak your answer into the microphone!"
  },
  'progress-tracker': {
    title: "Learning Progress Tracker",
    orientation: "You are on your Student Progress Tracker showing completed lessons and quiz scores.",
    keyboardGuide: "Press Spacebar to listen to your audio progress report. Press Tab to review recommendations."
  },
  about: {
    title: "About UniLearn Platform",
    orientation: "You are on the About Page detailing our accessibility mission and WCAG AAA compliance.",
    keyboardGuide: "Press Spacebar to listen to the full overview, or press Tab to explore individual capability cards."
  },
  contact: {
    title: "Contact and Support",
    orientation: "You are on the Support and Contact Page.",
    keyboardGuide: "Press Tab to move through the form fields, press Spacebar to start voice dictation, or press Enter to submit your message."
  }
};

export function processVoiceAssistantQuery(rawQuery, currentTab = 'home') {
  const q = rawQuery.toLowerCase().trim();
  const pageInfo = PAGE_ORIENTATION_GUIDE[currentTab] || PAGE_ORIENTATION_GUIDE.home;

  // 1. Where am I / Orientation questions (English + Urdu)
  if (
    q.includes("where am i") || 
    q.includes("where i am") || 
    q.includes("kaha hu") || 
    q.includes("kahan hoon") || 
    q.includes("what page") || 
    q.includes("location") ||
    q.includes("kon sa page")
  ) {
    return {
      type: "orientation",
      action: null,
      target: null,
      reply: `${pageInfo.orientation} On your keyboard: ${pageInfo.keyboardGuide}`
    };
  }

  // 2. What key should I press / Keyboard guidance (English + Urdu)
  if (
    q.includes("what key") || 
    q.includes("which key") || 
    q.includes("keyboard") || 
    q.includes("button") || 
    q.includes("kon sa button") || 
    q.includes("kya dabau") || 
    q.includes("press") ||
    q.includes("kaha jana") ||
    q.includes("how to use")
  ) {
    return {
      type: "keyboard_guide",
      action: null,
      target: null,
      reply: `Here are the keyboard keys for this page: ${pageInfo.keyboardGuide}`
    };
  }

  // 3. Navigation Intent Recognition
  if (q.includes("quiz") || q.includes("test") || q.includes("exam")) {
    return {
      type: "navigation",
      action: "navigate",
      target: "accessible-quiz",
      reply: "Taking you to Accessible Quizzes. Questions will be read aloud. Use number keys 1 through 4 to select your answer."
    };
  }

  if (q.includes("math") || q.includes("formula") || q.includes("equation") || q.includes("algebra")) {
    return {
      type: "navigation",
      action: "navigate",
      target: "math-reader",
      reply: "Opening Math and Formula Reader. Press Enter to hear formulas spoken aloud, or press Spacebar to solve step-by-step."
    };
  }

  if (q.includes("diagram") || q.includes("image") || q.includes("cell") || q.includes("picture") || q.includes("chart")) {
    return {
      type: "navigation",
      action: "navigate",
      target: "diagram-explainer",
      reply: "Opening AI Diagram Explainer. Press Tab to choose between cell anatomy, water cycles, and circuit diagrams."
    };
  }

  if (q.includes("read lesson") || q.includes("text to speech") || q.includes("audio lesson") || q.includes("speech")) {
    return {
      type: "navigation",
      action: "navigate",
      target: "text-to-speech",
      reply: "Opening Text-to-Speech Reader. Press Spacebar to play or pause, and use keys 1 to 5 to adjust playback speed."
    };
  }

  if (q.includes("document") || q.includes("pdf") || q.includes("book") || q.includes("notes") || q.includes("ocr")) {
    return {
      type: "navigation",
      action: "navigate",
      target: "document-reader",
      reply: "Opening Smart Document Reader. Press Tab to reach the upload box, or press Enter to read current sections."
    };
  }

  if (q.includes("sign") || q.includes("deaf") || q.includes("gesture") || q.includes("hand")) {
    return {
      type: "navigation",
      action: "navigate",
      target: "sign-interpreter",
      reply: "Opening Sign Language Interpreter. Press key 1 for speech to sign animation, or press key 2 for camera recognition."
    };
  }

  if (q.includes("adhd") || q.includes("autism") || q.includes("focus") || q.includes("calm") || q.includes("timer")) {
    return {
      type: "navigation",
      action: "navigate",
      target: "neurodivergent-hub",
      reply: "Opening ADHD and Autism Adaptive Hub. Press Spacebar to start your 25-minute study focus timer."
    };
  }

  if (q.includes("home") || q.includes("main page") || q.includes("shuru")) {
    return {
      type: "navigation",
      action: "navigate",
      target: "home",
      reply: "Navigating to Home Page. Press Tab to explore all 10 accessible tools."
    };
  }

  if (q.includes("progress") || q.includes("my score") || q.includes("analytics")) {
    return {
      type: "navigation",
      action: "navigate",
      target: "progress-tracker",
      reply: "Opening your Student Progress Tracker. Press Spacebar to listen to your audio progress report."
    };
  }

  if (q.includes("about") || q.includes("who made this") || q.includes("mission")) {
    return {
      type: "navigation",
      action: "navigate",
      target: "about",
      reply: "Opening About UniLearn. Press Spacebar to hear about our accessibility standards."
    };
  }

  if (q.includes("contact") || q.includes("support") || q.includes("help desk")) {
    return {
      type: "navigation",
      action: "navigate",
      target: "contact",
      reply: "Opening Contact and Support Page. Press Tab to navigate input fields, or press Spacebar to dictate your message."
    };
  }

  if (q.includes("stop") || q.includes("quiet") || q.includes("chup") || q.includes("silent")) {
    return {
      type: "control",
      action: "stop_audio",
      target: null,
      reply: "Silenced. Press Alt + V or Spacebar whenever you need me again."
    };
  }

  // 4. Educational & General Subject Questions (Photosynthesis, Newton, Heart, Gravity, or general)
  const explanation = generateAIExplanation(q);
  const educationalReply = `${explanation.title}. ${explanation.summary} ${explanation.analogy} ${explanation.keyTakeaway} To practice this with an audio quiz, say 'Start quiz' or press Alt + Q.`;

  return {
    type: "educational_qa",
    action: null,
    target: null,
    reply: educationalReply
  };
}


