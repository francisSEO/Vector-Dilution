'use server';

import { GoogleGenerativeAI } from "@google/generative-ai";
import { cosineSimilarity, projectTo2D } from "@/lib/vector-math";

const API_KEY = process.env.GEMINI_API_KEY;

if (!API_KEY) {
    console.error("GEMINI_API_KEY is not set in environment variables");
}

const genAI = new GoogleGenerativeAI(API_KEY || "");

// Use the available 2.5 Flash model confirmed by query
const MODEL_NAME = "gemini-2.5-flash";
const EMBEDDING_MODEL = "text-embedding-004";

export interface ProcessResult {
    refinedText: string;
    scores: {
        original: number;
        refined: number;
    };
    vectors: {
        query: { x: number; y: number };
        original: { x: number; y: number };
        refined: { x: number; y: number };
    };
    rawVectors?: { // Optional for debugging
        query: number[];
        original: number[];
        refined: number[];
    };
}

async function retryWithBackoff<T>(fn: () => Promise<T>, retries = 3, delay = 1000): Promise<T> {
    try {
        return await fn();
    } catch (error) {
        if (retries === 0) throw error;
        console.warn(`API call failed, retrying in ${delay}ms... (${retries} retries left). Error: ${error}`);
        await new Promise(resolve => setTimeout(resolve, delay));
        return retryWithBackoff(fn, retries - 1, delay * 2);
    }
}

export async function processVectorDilution(originalText: string, query: string): Promise<ProcessResult> {
    if (!API_KEY) {
        throw new Error("API Key configuration missing on server.");
    }

    try {
        // 1. Generate Refined Text
        const model = genAI.getGenerativeModel({ model: MODEL_NAME });
        const prompt = `**TAREA: Generación de Señal Pura para Búsqueda Vectorial**

Eres un experto en optimización de contenido para sistemas de Recuperación Aumentada por Generación (RAG) y búsqueda vectorial. Tu objetivo es transformar un texto de descripción de producto orientado al marketing en una versión de "Señal Pura" (Texto Refinado).

El objetivo es maximizar la Densidad Semántica, asegurando que el vector de embedding del texto resultante esté lo más cerca posible de una consulta de búsqueda técnica, eliminando cualquier ruido innecesario.

**INSTRUCCIONES CLAVE:**

1.  **ENTRADA (Texto Original):** Analizarás el siguiente texto delimitado por tres comillas inversas (\`\`\`).
2.  **FILTRADO (Extracción):** Debes aplicar un filtro extractivo extremadamente estricto.
    * **INCLUIR** solo sustantivos, frases nominales y adjetivos que describan características funcionales, técnicas o de rendimiento esenciales.
    * **EXCLUIR y ELIMINAR COMPLETAMENTE:**
        * Adjetivos de *marketing* o superlativos ("all-new", "versatile", "maximum", "amazing", etc.).
        * Verbos de acción genéricos o frases que no describan una característica técnica ("keep you grounded", "hugs your foot", "engineered for").
        * Cualquier frase que añada "fluff" o voz de marca.
3.  **SALIDA (Texto Refinado):** El resultado debe ser **solo** el texto filtrado y concatenado en un único párrafo, sin formato adicional (sin encabezados, viñetas, comillas, etc.).

**TEXTO ORIGINAL:**
\`\`\`
${originalText}
\`\`\`
**DEVUELVE ÚNICAMENTE EL TEXTO REFINADO.**`;

        const refinementResult = await retryWithBackoff(() => model.generateContent(prompt));
        const refinedText = refinementResult.response.text().trim();

        // 2. Generate Embeddings for all 3 texts
        const embeddingModel = genAI.getGenerativeModel({ model: EMBEDDING_MODEL });

        const [vecQueryRes, vecOriginalRes, vecRefinedRes] = await Promise.all([
            retryWithBackoff(() => embeddingModel.embedContent(query)),
            retryWithBackoff(() => embeddingModel.embedContent(originalText)),
            retryWithBackoff(() => embeddingModel.embedContent(refinedText))
        ]);

        const vecQuery = vecQueryRes.embedding.values;
        const vecOriginal = vecOriginalRes.embedding.values;
        const vecRefined = vecRefinedRes.embedding.values;

        // 3. Calculate Similarity
        const scoreOriginal = cosineSimilarity(vecQuery, vecOriginal);
        const scoreRefined = cosineSimilarity(vecQuery, vecRefined);

        // 4. Project to 2D
        const coords = projectTo2D(vecQuery, vecOriginal, vecRefined);

        return {
            refinedText,
            scores: {
                original: scoreOriginal,
                refined: scoreRefined
            },
            vectors: {
                query: coords.query,
                original: coords.original,
                refined: coords.refined
            }
        };
    } catch (error: any) {
        console.error("Detailed API Error in processVectorDilution:", error);
        // Throw a user-friendly error if possible, or pass the details
        throw new Error(`AI Processing Failed: ${error.message || JSON.stringify(error)}`);
    }
}
