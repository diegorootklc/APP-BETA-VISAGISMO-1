import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize client
// Note: We create a new instance each call if needed, or re-use.
// The guidance says "Assume this variable is pre-configured".
const ai = new GoogleGenAI({ apiKey });

export interface GenerationRequest {
  prompt: string;
  image: string; // Base64 string (data:image/jpeg;base64,...)
}

export const generateImageTransformation = async ({ prompt, image }: GenerationRequest): Promise<string> => {
  try {
    // Extract base64 data and mimeType
    const matches = image.match(/^data:(.+);base64,(.+)$/);
    let mimeType = 'image/jpeg';
    let base64Data = image;

    if (matches && matches.length === 3) {
      mimeType = matches[1];
      base64Data = matches[2];
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // Adhering to system guidance for image tasks
      contents: {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          }
        ]
      },
      // Config matching the user's intent to get an image back.
      // Note: gemini-2.5-flash-image typically returns text or image.
      // If the model generates an image, it's usually in the response parts.
    });

    // Check response structure for image
    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
           return part.inlineData.data;
        }
      }
    }
    
    throw new Error("No image data found in response");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};