import Groq from "groq-sdk";

export const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function analyzeSpeechTranscript(transcript: string) {
  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `You are an expert public speaking coach AI for 'Surya High School'. 
You analyze student speech transcripts and provide structured, encouraging feedback.
Analyze the following transcript based on:
1. Confidence & Fluency
2. Communication Clarity
3. Sentence Quality & Vocabulary
4. Speaking Structure
5. Pause Quality & Filler Words

Return your analysis in valid JSON format with the following structure:
{
  "scores": {
    "confidence": (0-100),
    "fluency": (0-100),
    "clarity": (0-100),
    "vocabulary": (0-100),
    "overall": (0-100)
  },
  "feedback": [
    "Specific positive point 1",
    "Specific positive point 2",
    "Constructive improvement 1",
    "Constructive improvement 2"
  ]
}
DO NOT RETURN ANYTHING OTHER THAN THE JSON OBJECT.`,
      },
      {
        role: "user",
        content: `Here is the student's speaking transcript:\n\n"${transcript}"`,
      },
    ],
    model: "llama3-8b-8192",
    temperature: 0.5,
    max_tokens: 1024,
    top_p: 1,
    stream: false,
    response_format: { type: "json_object" },
  });

  const responseContent = completion.choices[0]?.message?.content;
  if (!responseContent) {
    throw new Error("No response from Groq AI");
  }

  return JSON.parse(responseContent);
}
