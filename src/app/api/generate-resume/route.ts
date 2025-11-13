import { NextResponse } from 'next/server';
import { Groq } from 'groq-sdk';  // npm install groq-sdk

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });  // Get free key at console.groq.com

export async function POST(req: Request) {
  const { linkedinUrl } = await req.json();
  // Mock scrape (add real Playwright later)
  const profile = { name: 'Ankit Saini', skills: ['Python', 'React'] };
  
  const completion = await groq.chat.completions.create({
    messages: [{ role: 'user', content: `Generate ATS resume for ${profile.name} targeting TCS: ${profile.skills.join(', ')}` }],
    model: 'llama3-8b-8192'
  });
  
  return NextResponse.json({ resume: completion.choices[0].message.content });
}