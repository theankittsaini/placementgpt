// app/api/linkedin-import/route.ts
import { NextResponse } from 'next/server';

type ParsedProfile = {
  id?: string;
  full_name?: string;
  headline?: string;
  summary?: string;
  skills?: string[];
  education?: Array<{ institution?: string; degree?: string; year?: string }>;
  projects?: Array<{ title?: string; desc?: string }>;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) ?? {};
    const linkedinUrl = body.linkedinUrl;
    const userId = body.userId;

    if (!linkedinUrl || typeof linkedinUrl !== 'string') {
      return NextResponse.json(
        { error: 'linkedinUrl (string) is required in request body' },
        { status: 400 }
      );
    }

    // --- Simple mock parser ---
    // Deterministic fake parser for testing. Replace with real parser later.
    const parsedProfile: ParsedProfile = mockParseLinkedInUrl(linkedinUrl);

    // attach a userId if provided (nice for testing)
    if (userId && typeof userId === 'string') parsedProfile.id = userId;

    return NextResponse.json({ parsedProfile }, { status: 200 });
  } catch (err: any) {
    console.error('linkedin-import error', err);
    return NextResponse.json({ error: String(err?.message ?? err) }, { status: 500 });
  }
}

/** Helper: mock parse a LinkedIn profile URL into a profile object */
function mockParseLinkedInUrl(url: string): ParsedProfile {
  // Heuristic: if url contains `/in/first-last` try to create a name
  const clean = url.replace(/^https?:\/\//, '').replace(/^www\./, '');
  const nameMatch = clean.match(/in\/([a-zA-Z0-9\-._]+)/i);

  let full_name = 'John Doe';
  if (nameMatch && nameMatch[1]) {
    const token = nameMatch[1].replace(/[._-]/g, ' ');
    full_name = token
      .split(' ')
      .filter(Boolean)
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(' ');
  }

  // Fake headline / summary / skills
  const headline = `${full_name} — Aspiring Software Engineer`;
  const summary =
    'Experienced in academic projects and internships. Passionate about building web and backend systems. Open to entry-level roles.';
  const skills = ['JavaScript', 'TypeScript', 'React', 'Node.js', 'SQL'];
  const education = [
    { institution: 'ABC Institute of Technology', degree: 'B.Tech Computer Science', year: '2026' },
  ];
  const projects = [
    { title: 'PlacementGPT — Resume optimizer', desc: 'Built a resume optimizer using AI to improve ATS scores.' },
  ];

  return {
    full_name,
    headline,
    summary,
    skills,
    education,
    projects,
  };
}
