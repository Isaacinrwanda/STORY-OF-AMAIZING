import { GoogleGenAI } from "@google/genai";
import type { StoryPart } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const textModel = 'gemini-2.5-flash';
const imageModel = 'imagen-3.0-generate-002';

export async function generateTitle(prompt: string, language: string): Promise<string> {
    const titlePrompt = `Based on this children's story idea, create a short, catchy, and fun title in ${language}. The title should be 3 to 5 words long. Do not use quotes. Just return the text of the title. Story Idea: "${prompt}"`;
    const response = await ai.models.generateContent({
        model: textModel,
        contents: titlePrompt,
        config: {
            temperature: 0.7,
            topK: 40,
        }
    });
    return response.text.replace(/"/g, '').trim();
}

async function generateText(prompt: string, existingStory: string, language: string): Promise<string> {
    const fullPrompt = existingStory 
        ? `Here is the story so far:\n\n"${existingStory}"\n\nNow, please continue the story with the next part.`
        : prompt;

    let languageInstruction = `Write in simple, easy-to-understand ${language}.`;
    if (language === 'Pirate Speak') {
        languageInstruction = 'Write in the style of a classic, fun pirate storyteller, savvy? Use plenty of "Ahoy, matey!" and "Shiver me timbers!" type phrases.';
    }

    const response = await ai.models.generateContent({
        model: textModel,
        contents: fullPrompt,
        config: {
            systemInstruction: `You are a world-class children's author, specializing in funny and whimsical stories for kids aged 4-8. Your writing is simple, engaging, and creates vivid, imaginative scenes. ${languageInstruction} Each response should be a short, single scene of about 2-4 paragraphs. End the scene naturally, without cliffhangers like 'To be continued...'.`,
            temperature: 0.8,
            topK: 40,
        }
    });
    
    return response.text;
}


async function generateImage(storyText: string): Promise<string> {
    const imagePrompt = `A whimsical, colorful children's book illustration for this scene: "${storyText}". The style should be playful and vibrant, like a modern storybook. Do not include any letters, words, or text in the image. The characters should be cute and friendly.`;
    
    const response = await ai.models.generateImages({
        model: imageModel,
        prompt: imagePrompt,
        config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: '16:9',
        },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
        throw new Error('Image generation failed.');
    }

    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
}

export const generateStoryPart = async (prompt: string, existingStory: string = "", language: string): Promise<StoryPart> => {
    try {
        const generatedText = await generateText(prompt, existingStory, language);
        if (!generatedText) {
            throw new Error('Failed to generate story text. The response was empty.');
        }

        const generatedImageUrl = await generateImage(generatedText);
        
        return {
            text: generatedText,
            imageUrl: generatedImageUrl,
        };
    } catch (error) {
        console.error("Error in Gemini service:", error);
        if (error instanceof Error) {
           throw new Error(`Failed to generate story part: ${error.message}`);
        }
        throw new Error("An unknown error occurred during story generation.");
    }
};
