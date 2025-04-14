
export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: 'kingdoms' | 'troph' | 'molecular';
}

export const quizQuestions: QuizQuestion[] = [
  // Five Kingdoms of Life
  {
    id: 1,
    question: "Which kingdom contains organisms that are multicellular and have cell walls made of chitin?",
    options: ["Plantae", "Animalia", "Fungi", "Protista", "Monera"],
    correctAnswer: 2,
    explanation: "Fungi are characterized by their chitin cell walls, which distinguish them from plants (which have cellulose cell walls) and animals (which lack cell walls).",
    category: 'kingdoms'
  },
  {
    id: 2,
    question: "Which kingdom includes unicellular prokaryotic organisms without a defined nucleus?",
    options: ["Plantae", "Animalia", "Fungi", "Protista", "Monera"],
    correctAnswer: 4,
    explanation: "Monera (now often classified as Bacteria and Archaea) consists of prokaryotic organisms that lack a membrane-bound nucleus.",
    category: 'kingdoms'
  },
  {
    id: 3,
    question: "Members of which kingdom are characterized by having chloroplasts and cell walls made of cellulose?",
    options: ["Plantae", "Animalia", "Fungi", "Protista", "Monera"],
    correctAnswer: 0,
    explanation: "Plantae (plants) are characterized by having chloroplasts for photosynthesis and cellulose cell walls.",
    category: 'kingdoms'
  },
  {
    id: 4,
    question: "Which kingdom contains multicellular organisms that lack cell walls and develop from an embryo?",
    options: ["Plantae", "Animalia", "Fungi", "Protista", "Monera"],
    correctAnswer: 1,
    explanation: "Animalia (animals) are multicellular organisms that lack cell walls and typically develop from an embryo.",
    category: 'kingdoms'
  },
  {
    id: 5,
    question: "Which kingdom is considered the most diverse and includes both unicellular and multicellular eukaryotes?",
    options: ["Plantae", "Animalia", "Fungi", "Protista", "Monera"],
    correctAnswer: 3,
    explanation: "Protista is a diverse kingdom that includes eukaryotic organisms that don't fit into other kingdoms. They can be unicellular or multicellular.",
    category: 'kingdoms'
  },
  
  // Autotrophs vs. Heterotrophs
  {
    id: 6,
    question: "Organisms that make their own food through photosynthesis or chemosynthesis are called:",
    options: ["Heterotrophs", "Autotrophs", "Mixotrophs", "Decomposers"],
    correctAnswer: 1,
    explanation: "Autotrophs are organisms that can produce their own food through processes like photosynthesis or chemosynthesis.",
    category: 'troph'
  },
  {
    id: 7,
    question: "Which of the following is NOT an example of an autotroph?",
    options: ["Algae", "Cyanobacteria", "Mushroom", "Grass"],
    correctAnswer: 2,
    explanation: "Mushrooms are fungi that obtain nutrients by decomposing organic matter, making them heterotrophs, not autotrophs.",
    category: 'troph'
  },
  {
    id: 8,
    question: "Organisms that must consume other organisms to obtain energy are called:",
    options: ["Producers", "Autotrophs", "Heterotrophs", "Photosynthesizers"],
    correctAnswer: 2,
    explanation: "Heterotrophs cannot produce their own food and must consume other organisms to obtain energy.",
    category: 'troph'
  },
  {
    id: 9,
    question: "What is the primary energy source for most autotrophs on Earth?",
    options: ["Chemical energy", "Heat energy", "Electrical energy", "Sunlight"],
    correctAnswer: 3,
    explanation: "Most autotrophs on Earth use sunlight as their primary energy source through the process of photosynthesis.",
    category: 'troph'
  },
  {
    id: 10,
    question: "Which of these organisms can be both autotrophic and heterotrophic?",
    options: ["Euglena", "Lions", "Pine trees", "Mushrooms"],
    correctAnswer: 0,
    explanation: "Euglena can perform photosynthesis when light is available (autotrophic) but can also consume organic compounds in the absence of light (heterotrophic).",
    category: 'troph'
  },
  
  // Molecular Taxonomy
  {
    id: 11,
    question: "Which molecule is most commonly used in molecular taxonomy for determining evolutionary relationships?",
    options: ["Proteins", "Lipids", "DNA/RNA", "Carbohydrates"],
    correctAnswer: 2,
    explanation: "DNA and RNA sequences are most commonly used in molecular taxonomy because they directly reflect the genetic information of organisms.",
    category: 'molecular'
  },
  {
    id: 12,
    question: "What is the primary advantage of using molecular data in taxonomy compared to morphological data?",
    options: ["It's less expensive", "It's not affected by environmental factors", "It requires less specialized equipment", "It's faster to analyze"],
    correctAnswer: 1,
    explanation: "Molecular data is generally not affected by environmental factors, unlike morphological characteristics which can vary based on environmental conditions.",
    category: 'molecular'
  },
  {
    id: 13,
    question: "Which ribosomal RNA gene is commonly used for bacterial identification in molecular taxonomy?",
    options: ["5S rRNA", "16S rRNA", "18S rRNA", "28S rRNA"],
    correctAnswer: 1,
    explanation: "16S rRNA gene sequencing is widely used for bacterial identification because it contains both conserved and variable regions, useful for taxonomic classification.",
    category: 'molecular'
  },
  {
    id: 14,
    question: "What technique allows scientists to amplify specific DNA sequences for molecular taxonomy?",
    options: ["Gel electrophoresis", "DNA hybridization", "Polymerase Chain Reaction (PCR)", "Protein sequencing"],
    correctAnswer: 2,
    explanation: "Polymerase Chain Reaction (PCR) is a technique used to amplify specific DNA sequences, making it possible to analyze even small samples for molecular taxonomy.",
    category: 'molecular'
  },
  {
    id: 15,
    question: "Which approach to classification is most closely aligned with molecular taxonomy?",
    options: ["Phenetic classification", "Artificial classification", "Cladistic classification", "Traditional classification"],
    correctAnswer: 2,
    explanation: "Cladistic classification (phylogenetic systematics) is most closely aligned with molecular taxonomy as both focus on evolutionary relationships and common ancestry.",
    category: 'molecular'
  }
];
