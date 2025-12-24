# 🌌 Vector Dilution Visualizer 2.0

An interactive **Vector Dilution** visualizer designed to analyze how "semantic noise" (fluff) affects the accuracy of vector search in RAG (Retrieval-Augmented Generation) systems.

![Aesthetic](https://img.shields.io/badge/Aesthetics-Premium-blueviolet)
![Next.js](https://img.shields.io/badge/Next.js-15+-black)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-blue)
![AI](https://img.shields.io/badge/Powered%20By-Gemini%202.5%20Flash-orange)

## ✨ Features

-   **Dynamic Analysis**: Compare original marketing-heavy text vs. a refined "Pure Signal" version.
-   **Signal Map**: Visual highlights of keywords that truly contribute semantic value.
-   **2D Vector Space**: An interactive chart showing semantic proximity between search intent, original text, and refined output.
-   **Premium Aesthetics**: Dark interface with vintage grain effects, animated blurs, and smooth micro-interactions.
-   **Powered by AI**: Uses `gemini-2.5-flash` for text refinement and `text-embedding-004` for vector calculations.

## 🛠️ Tech Stack

-   **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
-   **AI/Embeddings**: [Google Generative AI SDK](https://ai.google.dev/)
-   **Styling**: Tailwind CSS 4.0
-   **Animations**: Framer Motion
-   **Charts**: Recharts
-   **Typography**: Manrope (Google Fonts)

## 🚀 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/vector-dilution.git
   cd vector-dilution
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env.local` file in the root directory and add your Google AI API Key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run in development mode**:
   ```bash
   npm run dev
   ```

## 📐 Key Concepts

### Vector Dilution
In semantic search, filler words, superlative adjectives, and marketing fluff act as "noise." This noise pushes the resulting vector away from the user's true intent, lowering the cosine similarity score. The **Vector Dilution Visualizer** mathematically demonstrates how stripping away this noise brings the content significantly closer to the search target.

---

Built with ❤️ to explore the future of information retrieval.
