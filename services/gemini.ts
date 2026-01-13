
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, FaceShape } from "../types";

export const analyzeFaceShape = async (
  base64Image: string, 
  persona: string, 
  lensType: string, 
  lensColor: string
): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Analyze the person's face shape in the provided image. 
    Classify it into EXACTLY ONE: Round, Oval, Square, Heart, Diamond, Rectangle, Triangle, Pear, Long Oval.
    
    The user's preferences are:
    - Identity/Persona: "${persona || 'Modern Classic'}"
    - Lens Category: "${lensType}" (Transparent or Shades)
    - Preferred Lens Color/Tint: "${lensColor || 'Any'}"
    
    CRITICAL STYLE GUIDE:
    If the persona suggests a bold or iconic look, do not hesitate to recommend dramatic styles:
    - For high-authority or retro-edgy (e.g., Gangster, Boss): "Toad Glasses" (Oversized Aviators/Shields).
    - For eccentric or intellectual (e.g., Artist, Scholar): "Fortune Teller Rounds" (Perfectly circular, vintage frames).
    - For futuristic or high-energy (e.g., Cyberpunk, Fashionista): "Aggressive Triangular Frames" or sharp geometric shapes.
    
    In your reasoning, explain how the face shape AND their identity combine with the lens choice. 
    Provide a specific frame type that matches this bold vision, emphasizing the ${lensColor} lenses.

    Provide the result in JSON format with:
    - 'detectedShape'
    - 'confidence' (0-1)
    - 'reasoning' (facial geometry details)
    - 'personaAnalysis' (how the eyewear fits the "${persona}" identity and "${lensColor}" lens choice)
    - 'suggestedSpecificFrame' (a concrete model/style description incorporating the lens color and type)
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: base64Image.split(',')[1] || base64Image
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detectedShape: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            reasoning: { type: Type.STRING },
            personaAnalysis: { type: Type.STRING },
            suggestedSpecificFrame: { type: Type.STRING },
          },
          required: ["detectedShape", "confidence", "reasoning", "personaAnalysis", "suggestedSpecificFrame"],
        },
      },
    });

    return JSON.parse(response.text || '{}') as AnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze face. Please try again.");
  }
};

export const generateStylePreview = async (
  userImageBase64: string, 
  shape: string, 
  persona: string, 
  frame: string,
  lensType: string,
  lensColor: string
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `Based on the photo, generate a professional, high-quality editorial portrait of THIS person wearing iconic, high-character glasses.
    
    IDENTITY: Embody a "${persona}" aesthetic. 
    IF GANGSTER/BOSS: Use bold "Toad" style oversized aviators/shades.
    IF ARTIST/SCHOLAR: Use perfectly circular "Fortune Teller" frames.
    IF CREATIVE/EDGY: Use aggressive, sharp triangular or geometric frames.
    
    LENS & FRAME DETAILS:
    - Recommended Frame Structure: ${frame}
    - Lens Color/Tint: ${lensColor}. If "Clear", lenses must be transparent. If a color is specified, the lenses must have a distinct ${lensColor} hue/tint.
    - Lens Type: ${lensType}
    
    Face Shape: ${shape}. 
    
    AESTHETIC ENHANCEMENT & BEAUTIFICATION: 
    - Apply professional high-end beauty retouching.
    - The subject should have flawless, glowing, healthy, and smooth skin.
    - Subtly refine facial contours and features for a more photogenic, slim, elegant, and attractive appearance.
    - The subject should appear as the most beautiful, "best-version" of themselves, like a high-fashion magazine cover model.
    - CRITICAL: Carefully maintain the core facial identity and likeness so the person is clearly recognizable.
    
    Cinematic studio lighting, editorial style, photorealistic. The glasses must be the focal point.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: userImageBase64.split(',')[1] || userImageBase64
            }
          },
          { text: prompt }
        ]
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image generated");
  } catch (error) {
    console.error("Image Generation Error:", error);
    return `https://picsum.photos/seed/${shape}${persona}${lensType}${lensColor}/800/1000`;
  }
};
