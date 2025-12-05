import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Encodes a File object to a Base64 string.
 */
const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * Generates a chaotic abstract header image based on the uploaded logo and chaos level.
 * @param imageFile The uploaded logo file.
 * @param chaosLevel A number between 0 and 100 representing the desired chaos.
 */
export const generateHeaderImage = async (imageFile: File, chaosLevel: number = 50): Promise<string> => {
  try {
    const imagePart = await fileToGenerativePart(imageFile);

    // Map chaos level (0-100) to temperature (0.0 - 2.0)
    // 0 = 0.0 (very deterministic)
    // 50 = 1.0 (balanced)
    // 100 = 2.0 (very random)
    const temperature = (chaosLevel / 100) * 2.0;

    // Determine prompt adjectives based on chaos level
    let styleKeywords = "";
    let compositionKeywords = "";

    if (chaosLevel < 30) {
      styleKeywords = "Structured abstract art, clean geometric patterns, symmetry, minimalist, elegant, orderly";
      compositionKeywords = "Arranged in a pleasing grid or radial pattern, maintaining clear space and definition, balanced";
    } else if (chaosLevel < 70) {
      styleKeywords = "Chaotic abstract art, dynamic fractals, energetic strokes, modern digital art";
      compositionKeywords = "Deconstruct the logo elements into many different sizes, scatter them across the canvas, dynamic flow";
    } else {
      styleKeywords = "Total entropy, glitch art, explosive, wild, extreme complexity, heavy noise, psychedelic";
      compositionKeywords = "Completely fragmented, shattered into thousands of pieces, unpredictable, dense and overwhelming visually";
    }

    // Prompt engineered for the specific "chaotic abstract" request with variable intensity
    const prompt = `
      Create a stunning LinkedIn header image (wide aspect ratio). 
      Use the provided logo/image as the core inspiration.
      
      INTENSITY LEVEL: ${chaosLevel}/100
      
      Style: ${styleKeywords}.
      Composition: ${compositionKeywords}.
      
      The background should be dark and moody to make the abstract elements pop.
      Ensure the image looks high-resolution and suitable for a professional yet creative profile header.
      Do not include any text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [imagePart, { text: prompt }],
      },
      config: {
        temperature: temperature,
        imageConfig: {
          aspectRatio: '16:9', // Closest standard wide aspect ratio for headers
        },
      },
    });

    // Parse the response to find the image
    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      for (const part of candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image data found in the response.");

  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};
