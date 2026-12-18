export interface Quote {
  text: string;
  author: string;
}

// Short, widely attributed quotes only — no invented attribution.
export const quotes: Quote[] = [
  {
    text: "Do what you love, love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
  },
  {
    text: "Whether you think you can or you think you can't, you're right.",
    author: "Henry Ford",
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela",
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "What we achieve inwardly will change outer reality.",
    author: "Plutarch",
  },
];
