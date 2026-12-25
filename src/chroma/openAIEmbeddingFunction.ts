import type { EmbeddingFunction } from "chromadb";
import OpenAI from "openai";

const openai = new OpenAI();

export const openAIEmbeddingFunction: EmbeddingFunction = {
    async generate(texts: string[]): Promise<number[][]> {
        const response = await openai.embeddings.create({
            model: "text-embedding-3-small",
            input: texts,
        });

        return response.data.map(({ embedding }) => embedding);
    },
};
