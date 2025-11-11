
import { GoogleGenAI, Type } from "@google/genai";
import type { StockAnalysis } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    companyName: { type: Type.STRING },
    ticker: { type: Type.STRING },
    overview: { type: Type.STRING, description: "A brief overview of the company." },
    historicalPerformance: {
      type: Type.ARRAY,
      description: "Simulated year-end stock prices and performance change from 2016 to the most recent full year.",
      items: {
        type: Type.OBJECT,
        properties: {
          year: { type: Type.INTEGER },
          price: { type: Type.NUMBER, description: "Simulated end-of-year stock price in USD." },
          performanceChange: { type: Type.NUMBER, description: "Percentage change from the previous year." },
        },
        required: ["year", "price", "performanceChange"],
      },
    },
    profitAndLossAnalysis: { type: Type.STRING, description: "A paragraph analyzing the company's profit and loss trends since 2016." },
    futureOutlook: { type: Type.STRING, description: "An expected profit and loss outlook and future stock performance prediction." },
    recommendation: { type: Type.STRING, enum: ["BUY", "SELL", "HOLD"] },
    recommendationReasoning: { type: Type.STRING, description: "A paragraph explaining the 'buy', 'sell', or 'hold' recommendation, including potential buy/sell price points." },
    confidenceScore: { type: Type.NUMBER, description: "A score from 0.0 to 1.0 indicating confidence in the prediction." },
  },
  required: [
    "companyName",
    "ticker",
    "overview",
    "historicalPerformance",
    "profitAndLossAnalysis",
    "futureOutlook",
    "recommendation",
    "recommendationReasoning",
    "confidenceScore",
  ],
};

export const fetchStockAnalysis = async (companyName: string): Promise<StockAnalysis> => {
  const prompt = `
    Analyze the stock for ${companyName}.
    Provide a comprehensive analysis including:
    1. A company overview.
    2. A summary of its profit and loss history since 2016.
    3. A simulated, realistic year-end stock price history from 2016 to the most recent full year.
    4. An expected profit and loss outlook.
    5. A future prediction on stock performance.
    6. A clear 'BUY', 'SELL', or 'HOLD' recommendation with reasoning, including when to potentially buy or sell.
    7. A confidence score for your prediction.

    Return the analysis in a structured JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.5,
      },
    });
    
    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText) as StockAnalysis;

    // Ensure historical data is sorted by year
    if (parsedData.historicalPerformance) {
      parsedData.historicalPerformance.sort((a, b) => a.year - b.year);
    }

    return parsedData;
  } catch (error) {
    console.error("Error fetching or parsing stock analysis:", error);
    throw new Error("Failed to get a valid analysis from the AI model.");
  }
};
