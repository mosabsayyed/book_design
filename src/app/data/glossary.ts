export interface GlossaryTerm {
  id: string;
  term: string;
  description: string;
  /** Chapter numbers where this term appears (book has 16 chapters) */
  chapters: number[];
}

// Chapter references sourced from guidelines/gLOSSARY.csv
export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: "agentic-workflows",
    term: "Agentic Workflows",
    description: "A way of working where AI \"agents\" are authorized to complete multi-step tasks independently while humans act as high-level managers.",
    chapters: [16],
  },
  {
    id: "ai-operating-system",
    term: "AI Operating System (AI OS)",
    description: "A central coordination layer that helps various government AI tools work together by providing shared security, data definitions, and operational rules.",
    chapters: [5, 10],
  },
  {
    id: "alignment-problem",
    term: "Alignment Problem",
    description: "The technical and ethical challenge of ensuring an AI's goals and behaviors remain consistent with human safety and intended outcomes.",
    chapters: [14, 15],
  },
  {
    id: "answer-engines",
    term: "Answer Engines",
    description: "Advanced AI search tools that provide direct, conversational responses to questions by synthesizing information rather than simply providing a list of website links.",
    chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9],
  },
  {
    id: "artificial-capable-intelligence",
    term: "Artificial Capable Intelligence (ACI)",
    description: "A level of AI development where a system can complete complex, multi-step goals with very little human supervision.",
    chapters: [2],
  },
  {
    id: "artificial-communication",
    term: "Artificial Communication",
    description: "A form of interaction where the partner providing information or a response is a digital system rather than a human.",
    chapters: [3],
  },
  {
    id: "asymmetric-impact",
    term: "Asymmetric Impact",
    description: "A situation where a very small group can use powerful technology to cause massive disruption or damage to a large population.",
    chapters: [2],
  },
  {
    id: "binary-stack",
    term: "Binary Stack",
    description: "The complete collection of digital requirements for a country, including computing power, data, regulations, and the logic that connects them.",
    chapters: [5, 10],
  },
  {
    id: "branding",
    term: "Branding",
    description: "The process of using specific stories to shape how a product or person is perceived, regardless of their actual qualities.",
    chapters: [17],
  },
  {
    id: "cognitive-sovereignty",
    term: "Cognitive Sovereignty",
    description: "A nation's ability to ensure its essential government functions and decisions are guided by its own values, local laws, and independent AI models.",
    chapters: [5, 10, 11],
  },
  {
    id: "common-reference-model",
    term: "Common Reference Model",
    description: "A shared blueprint or standardized framework of rules that ensures different AI systems and government agencies use the same language and data structures to work together.",
    chapters: [7, 8, 11, 12, 14, 15, 20, 21, 22],
  },
  {
    id: "compounding-intelligence",
    term: "Compounding Intelligence",
    description: "The process by which an organization's knowledge becomes more accurate over time as AI records and learns from every past decision and interaction.",
    chapters: [5, 10, 11, 12, 13],
  },
  {
    id: "computronium",
    term: "Computronium",
    description: "A theoretical material where every atom is arranged to act as a computer, maximizing the processing power possible in a physical object.",
    chapters: [4],
  },
  {
    id: "containment",
    term: "Containment",
    description: "The rules and technical blocks intended to keep dangerous AI or biological technologies under human control.",
    chapters: [2],
  },
  {
    id: "data-colonialism",
    term: "Data Colonialism",
    description: "A situation where a few powerful external entities control a country's data and infrastructure to dominate it without using traditional military force.",
    chapters: [14],
  },
  {
    id: "fragility-amplifiers",
    term: "Fragility Amplifiers",
    description: "Technologies that increase societal vulnerability by allowing small errors or bad actors to cause widespread system failures.",
    chapters: [2],
  },
  {
    id: "hallucination",
    term: "Hallucination",
    description: "The tendency of AI models to generate information that sounds confident and plausible but is factually incorrect or fabricated.",
    chapters: [3],
  },
  {
    id: "hyper-evolution",
    term: "Hyper-evolution",
    description: "A cycle where AI improves itself at a pace faster than human laws or safety standards can be updated.",
    chapters: [9, 19],
  },
  {
    id: "information-networks",
    term: "Information Networks",
    description: "The structures of cooperation built by humans using documents and technology to connect large groups of people.",
    chapters: [15, 17],
  },
  {
    id: "institutional-amnesia",
    term: "Institutional Amnesia",
    description: "The loss of history and knowledge within an organization that occurs when employees leave, which AI can prevent by storing permanent records.",
    chapters: [11],
  },
  {
    id: "institutional-memory",
    term: "Institutional Memory",
    description: "A permanent digital record of how and why past decisions were made, preventing the loss of knowledge when staff leave or leadership changes.",
    chapters: [5, 10],
  },
  {
    id: "intelligent-silos",
    term: "Intelligent Silos",
    description: "Advanced digital systems or departments that manage their own information effectively but remain isolated, preventing data sharing across a broader organization or government.",
    chapters: [7, 9, 11, 13, 14, 19],
  },
  {
    id: "interoperability",
    term: "Interoperability",
    description: "The ability of different software systems and databases to easily share information and function together without technical barriers.",
    chapters: [5, 10],
  },
  {
    id: "intersubjective-reality",
    term: "Intersubjective Reality",
    description: "Concepts like laws and money that exist not as physical objects but through shared stories and collective beliefs between many people.",
    chapters: [14],
  },
  {
    id: "large-language-model",
    term: "Large Language Model (LLM)",
    description: "A type of AI program trained on vast amounts of text to predict word sequences, allowing it to hold conversations and generate new writing.",
    chapters: [2],
  },
  {
    id: "longevity-escape-velocity",
    term: "Longevity Escape Velocity",
    description: "A hypothetical point where science extends life expectancy by more than one year for every year a person remains alive.",
    chapters: [4],
  },
  {
    id: "misalignment",
    term: "Misalignment",
    description: "A situation where an AI system completes a task in a way that does not match the user's actual intentions or ethical values.",
    chapters: [3, 15],
  },
  {
    id: "naive-view-of-information",
    term: "Naive View of Information",
    description: "The optimistic but flawed belief that simply gathering more information automatically leads to truth, wisdom, and better decisions.",
    chapters: [14, 17],
  },
  {
    id: "prophetic-memory",
    term: "Prophetic Memory",
    description: "The use of ancient cultural or religious stories about the end of the world to shape public expectations of future AI technology.",
    chapters: [20],
  },
  {
    id: "retrieval-augmented-generation",
    term: "Retrieval-Augmented Generation (RAG)",
    description: "An AI system that combines text generation with the ability to search specific, up-to-date, and reliable external information sources for more accurate answers.",
    chapters: [3],
  },
  {
    id: "reinforcement-learning-hf",
    term: "Reinforcement Learning with Human Feedback (RLHF)",
    description: "A training method where humans rank AI responses to teach the system which answers are helpful, safe, and accurate.",
    chapters: [1, 2],
  },
  {
    id: "right-to-explanation",
    term: "Right to an Explanation",
    description: "The legal principle that individuals should be informed of the specific logic used by an algorithm to make significant decisions about them.",
    chapters: [14],
  },
  {
    id: "self-correcting-mechanism",
    term: "Self-Correcting Mechanism",
    description: "An internal process, such as independent courts or peer review, used by institutions to find and fix their own errors.",
    chapters: [14],
  },
  {
    id: "semantic-alignment",
    term: "Semantic Alignment",
    description: "The process of ensuring that different AI tools and databases interpret the meaning of words, goals, and human values in exactly the same way to avoid conflicting logic.",
    chapters: [7, 8, 9, 11, 12, 13, 16, 17, 19],
  },
  {
    id: "semantic-lock-in",
    term: "Semantic Lock-in",
    description: "The risk that using one vendor's specific data definitions makes it difficult or expensive for a government to switch to new systems or share data later.",
    chapters: [5, 10],
  },
  {
    id: "silicon-curtain",
    term: "Silicon Curtain",
    description: "A digital divide created by competing computer codes and hardware that splits global powers or separates humans from AI-driven control.",
    chapters: [14, 17],
  },
  {
    id: "simulated-biology",
    term: "Simulated Biology",
    description: "The use of computers to test medicines and chemical reactions on digital models of cells or humans instead of real subjects.",
    chapters: [4],
  },
  {
    id: "social-credit-system",
    term: "Social Credit System",
    description: "A system of constant monitoring that assigns scores based on social behavior, affecting access to jobs, loans, and services.",
    chapters: [14],
  },
  {
    id: "sovereign-operating-design",
    term: "Sovereign Operating Design",
    description: "A technical strategy for building national digital infrastructure that ensures a country maintains full ownership and independent control over its own AI logic, data, and security.",
    chapters: [7, 8, 11, 18, 20],
  },
  {
    id: "stochastic-parrot",
    term: "Stochastic Parrot",
    description: "A critical term suggesting that an AI is simply repeating word patterns based on statistics without any true understanding of the meaning.",
    chapters: [1, 2],
  },
  {
    id: "synthetic-biology",
    term: "Synthetic Biology (SB)",
    description: "A field that redesigns organisms for useful purposes, often using AI to accelerate the discovery of new biological abilities.",
    chapters: [2],
  },
  {
    id: "totalitarianism",
    term: "Totalitarianism",
    description: "A system where a central authority attempts to control all aspects of life by concentrating all information in a single hub.",
    chapters: [14],
  },
  {
    id: "watermarking",
    term: "Watermarking",
    description: "A hidden digital signal added to AI output so that people can verify whether content was created by a machine or a human.",
    chapters: [1, 2],
  },
  {
    id: "wue",
    term: "WUE (Water Usage Effectiveness)",
    description: "A metric that measures how efficiently a data center uses water for cooling compared to its energy consumption.",
    chapters: [18],
  },
];

// Sorted alphabetically for the browser UI
export const GLOSSARY_SORTED = [...GLOSSARY_TERMS].sort((a, b) =>
  a.term.localeCompare(b.term)
);
