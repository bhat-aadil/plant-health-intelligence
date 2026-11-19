import { httpServerHandler } from "cloudflare:node";
import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import multer from 'multer';
import { GoogleGenAI, Type } from '@google/genai';
import FormData from 'form-data';
import fetch from 'node-fetch';
import dotenv from 'dotenv';



 

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });  

// Pl@ntNet JSON response layout
interface PlantNetSpecies { 
  scientificNameWithoutAuthor: string;
  family: { scientificNameWithoutAuthor: string };
  genus: { scientificNameWithoutAuthor: string };
  commonNames?: string[];
}

interface PlantNetResult {
  score: number;
  species: PlantNetSpecies;
}
 
interface PlantNetResponseData {
  results?: PlantNetResult[];
}

app.post('/api/analyze', upload.array('images', 5), async (req: Request, res: Response): Promise<any> => {
  try {
    const files = req.files as Express.Multer.File[];
    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No specimen images uploaded.' });
    }

    // optional textual user description from form fields
    const userDescription = req.body.description || "No historical context provided by user.";

    const geminiKey = process.env.GEMINI_API_KEY;
    const plantnetKey = process.env.PLANTNET_API_KEY;

    if (!geminiKey) {
      return res.status(500).json({ error: 'Server configuration error: Missing Gemini API Key.' });
    }

    let plantNetDataStr = "No data returned from identification register.";
    let plantNetScore = 0;

    // ENGINE 1: PL@NTNET TAXONOMY INTERACTION
    if (plantnetKey) {
      try {
        const formData = new FormData();
        formData.append('images', files[0].buffer, { filename: files[0].originalname });

        const plantNetUrl = `https://my-api.plantnet.org/v2/identify/all?api-key=${plantnetKey}`;
        const plantNetResponse = await fetch(plantNetUrl, {
          method: 'POST',
          body: formData as any, // Cast due to minor node-fetch / form-data type differences
          headers: formData.getHeaders() 
        });

        if (plantNetResponse.ok) {
          // Explicitly type the parsed JSON response object data
          const data = (await plantNetResponse.json()) as PlantNetResponseData;
          
          if (data.results && data.results.length > 0) {
            const topMatch = data.results[0];
            plantNetScore = Math.round(topMatch.score * 100);
            plantNetDataStr = `
              Top Pl@ntNet Hit: ${topMatch.species.scientificNameWithoutAuthor} 
              Family: ${topMatch.species.family.scientificNameWithoutAuthor}
              Genus: ${topMatch.species.genus.scientificNameWithoutAuthor}
              Common Names Found: ${topMatch.species.commonNames?.join(', ') || 'N/A'}
              Confidence Value: ${plantNetScore}%
            `;
          }
        }
      } catch (netErr) {
        console.warn("Pl@ntNet verification failed. Falling back strictly to Gemini.", netErr);
      }
    }

    // ENGINE 2: GEMINI COMPREHENSIVE REASONING
    const ai = new GoogleGenAI({ apiKey: geminiKey });
    
     // Map all uploaded image buffers into Gemini inline base64 components
    const base64ImagePayloads = files.map(file => ({
      inlineData: {
        data: file.buffer.toString('base64'),
        mimeType: file.mimetype,
      },
    }));

    const systemPrompt = `You are the absolute elite botanical diagnostic engine in the world. Your task is to perform an exhaustive, multi-point evaluation of a plant, vegetable, or fruit specimen image.
    To help you verify taxonomic data, the Pl@ntNet engine ran against this image and returned these hints:
    [PL@NTNET DATA SUMMARY]: ${plantNetDataStr}
    Use the Pl@ntNet taxonomic framework data if it aligns with your visual inspection.

    CRITICAL RULES:
    1. Evaluate image quality across all shots. Set 'isValidPlant' to false or 'unclearOrInsufficient' to true if the frame contains humans, random items, or is too blurry to diagnose leaf pores/spots. Detail this inside 'rejectionReason'.

    2. If verified, generate a structurally deep report mapping taxonomics, structural vigor, pathogenic classifications, and layered remedial treatments.`;

    // Construct content array passing all base64 elements alongside the optional text description context
    const contentPayload = [
      ...base64ImagePayloads, 
      `User-Provided Historical Context/Notes: "${userDescription}". Execute deep multi-view diagnostic reporting now.`
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',  
      contents: contentPayload,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isValidPlant: { type: Type.BOOLEAN },
            unclearOrInsufficient: { type: Type.BOOLEAN },
            rejectionReason: { type: Type.STRING },
            identification: {
              type: Type.OBJECT,
              properties: {
                scientificName: { type: Type.STRING },
                commonNames: { type: Type.ARRAY, items: { type: Type.STRING } },
                family: { type: Type.STRING },
                genus: { type: Type.STRING },
                confidenceScore: { type: Type.INTEGER },
                varietyCultivar: { type: Type.STRING },
                nativeRange: { type: Type.STRING },
                idealGrowingConditions: { type: Type.STRING }
              },
              required: ['scientificName', 'family', 'confidenceScore']
            },
            analysis: {
              type: Type.OBJECT,
              properties: {
                overallVigorScore: { type: Type.INTEGER },
                foliageCondition: { type: Type.STRING },
                stemOrFruitCondition: { type: Type.STRING },
                environmentalStressors: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ['overallVigorScore', 'foliageCondition']
            },
            diagnosis: {
              type: Type.OBJECT,
              properties: {
                hasDiseaseOrPest: { type: Type.BOOLEAN },
                primaryConditionName: { type: Type.STRING },
                pathogenType: { type: Type.STRING, enum: ['Fungal', 'Bacterial', 'Viral', 'Pest Infestation', 'Nutritional', 'None'] },
                severityLevel: { type: Type.STRING, enum: ['None', 'Mild', 'Moderate', 'Severe'] },
                observedSymptomsText: { type: Type.ARRAY, items: { type: Type.STRING } },
                transmissionRisk: { type: Type.STRING }
              },
              required: ['hasDiseaseOrPest', 'primaryConditionName']
            },
            remediation: {
              type: Type.OBJECT,
              properties: {
                immediateActions: { type: Type.ARRAY, items: { type: Type.STRING } },
                longTermCareAdjustments: { type: Type.ARRAY, items: { type: Type.STRING } },
                organicTreatmentOptions: { type: Type.ARRAY, items: { type: Type.STRING } },
                chemicalTreatmentOptions: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ['immediateActions', 'longTermCareAdjustments']
            }
          },
          required: ['isValidPlant', 'unclearOrInsufficient']
        }
      }
    });

    if (response.text) {
      const finalJsonReport = JSON.parse(response.text);
      if (finalJsonReport.identification && finalJsonReport.identification.confidenceScore === 0) {
        finalJsonReport.identification.confidenceScore = plantNetScore;
      }
      return res.json(finalJsonReport);
    } else {
      throw new Error("Empty response received from AI engine.");
    }

  } catch (error: unknown) {
    // Safely parse errors using an unknown/instance check
    let errorMessage = "An unresolved network disruption broke the analytical pipeline.";
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    console.error(error);
    res.status(500).json({ error: errorMessage });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Secure FlanZen AI proxy server executing on port ${PORT}`));

export default httpServerHandler({ port: 5000 });