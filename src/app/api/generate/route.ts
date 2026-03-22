import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { contentType, contentTopic, targetAudience, conversionGoal, incentiveType } = await req.json();
    if (!contentTopic?.trim()) {
      return NextResponse.json({ error: "Content topic is required." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are an expert conversion strategist and copywriter specializing in lead generation and gated content strategies. Generate compelling welcome mat overlays that maximize lead capture conversions.`,
        },
        {
          role: "user",
          content: `Generate a complete welcome mat / gated content strategy for the following:

**Content Type:** ${contentType || "Ebook"}
**Content Topic:** ${contentTopic}
**Target Audience:** ${targetAudience || "Small business owners"}
**Conversion Goal:** ${conversionGoal || "Get email subscribers"}
**Incentive Type:** ${incentiveType || "Free download"}

Generate a comprehensive welcome mat strategy including:

## Welcome Mat Overlay Copy
- **Headline:** (Short, compelling, benefit-driven headline)
- **Subheadline:** (Supporting copy that reinforces the value)
- **Form Field Labels:** (Name, Email, Company, Role fields)
- **Form Placeholder Text:** (Helpful placeholder text for each field)
- **CTA Button Text:** (Action-oriented button text)
- **Privacy Assurance Copy:** (Reassurance about data privacy)
- **Follow-up Email Trigger Copy:** (Email subject and preview text for the follow-up delivery email)

## Conversion Psychology Notes
- Why this headline works
- Recommended overlay timing (seconds after arrival)
- Recommended form field order (progressive disclosure)
- A/B test ideas for the headline and CTA

Format everything clearly with ### headers.`,
        },
      ],
      max_tokens: 1200,
      temperature: 0.8,
    });

    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed." }, { status: 500 });
  }
}
