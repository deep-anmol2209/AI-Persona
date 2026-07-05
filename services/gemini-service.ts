import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY environment variable is missing");
}

const ai = new GoogleGenAI({
  apiKey,
});

export const geminiService = {
  async generateResponse(
    messages: {
      role: "user" | "assistant" | "system";
      content: string;
    }[],
    model = "gemini-2.5-flash"
  ): Promise<string> {
    try {
      // Convert your chat history into a single prompt
      const prompt = messages
        .map((m) => {
          switch (m.role) {
            case "system":
              return `System:\n${m.content}`;

            case "user":
              return `User:\n${m.content}`;

            case "assistant":
              return `Assistant:\n${m.content}`;

            default:
              return m.content;
          }
        })
        .join("\n\n");

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });

      const text = response.text;

      if (!text) {
        throw new Error("Gemini returned an empty response.");
      }

      return text;
    } catch (error: any) {
      console.error("========== GEMINI ERROR ==========");

      if (error?.status) {
        console.error("Status:", error.status);
      }

      if (error?.message) {
        console.error("Message:", error.message);
      }

      if (error?.error) {
        console.error("Error:", error.error);
      }

      console.error(error);
      console.error("==================================");

      throw error;
    }
  },
};