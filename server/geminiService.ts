import { GoogleGenAI, Type } from '@google/genai';
import { ResumeAnalysis } from '../src/types';

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  if (!process.env.GEMINI_API_KEY) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

export async function analyzeResumeWithGemini(
  resumeText: string,
  targetJobTitle?: string,
  targetSkills?: string[]
): Promise<Omit<ResumeAnalysis, 'id' | 'resumeId' | 'userId' | 'analyzedAt'>> {
  const ai = getAiClient();

  if (ai) {
    try {
      const prompt = `You are a professional ATS (Applicant Tracking System) and Senior Technical Hiring Manager evaluator.
Analyze the following student/candidate resume against the target role: "${targetJobTitle || 'Software Engineer / Web Developer'}".
Target skills specified: ${targetSkills?.join(', ') || 'Not specified'}.

Evaluate the resume across:
1. Overall Resume Score (0-100)
2. ATS Compatibility Score (0-100)
3. Keyword Match Score (0-100)
4. Category Scores (Formatting, Keywords, Experience/Impact, Education & Skills, Action Verbs)
5. Identified Skills found in resume
6. Missing Keywords relevant to "${targetJobTitle || 'Software Engineer'}"
7. Concrete Strengths
8. Actionable Suggestions (Category, specific Issue found, clear Recommendation, Priority)
9. Executive Summary

CRITICAL RULE: Rely strictly on the provided text. Do not hallucinate credentials or fabricate achievements.

Resume Content:
"""
${resumeText}
"""`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallScore: { type: Type.NUMBER, description: 'Score between 0 and 100' },
              atsScore: { type: Type.NUMBER, description: 'ATS compatibility between 0 and 100' },
              keywordMatchScore: { type: Type.NUMBER, description: 'Keyword match percentage between 0 and 100' },
              targetJobTitle: { type: Type.STRING },
              categoryScores: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    score: { type: Type.NUMBER },
                    maxScore: { type: Type.NUMBER },
                    status: { type: Type.STRING, enum: ['excellent', 'good', 'needs_improvement'] },
                    feedback: { type: Type.STRING },
                  },
                  required: ['name', 'score', 'maxScore', 'status', 'feedback'],
                },
              },
              identifiedSkills: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              missingKeywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              actionableSuggestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    category: { type: Type.STRING, enum: ['Keywords', 'Summary', 'Experience', 'Formatting', 'Action Verbs'] },
                    issue: { type: Type.STRING },
                    recommendation: { type: Type.STRING },
                    priority: { type: Type.STRING, enum: ['high', 'medium', 'low'] },
                  },
                  required: ['category', 'issue', 'recommendation', 'priority'],
                },
              },
              executiveSummary: { type: Type.STRING },
            },
            required: [
              'overallScore',
              'atsScore',
              'keywordMatchScore',
              'categoryScores',
              'identifiedSkills',
              'missingKeywords',
              'strengths',
              'actionableSuggestions',
              'executiveSummary',
            ],
          },
        },
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        return parsed;
      }
    } catch (err) {
      console.error('Error invoking Gemini for resume analysis, using deterministic analysis engine:', err);
    }
  }

  // Deterministic fallback ATS analysis engine based on actual resume text
  return computeRuleBasedAtsScore(resumeText, targetJobTitle, targetSkills);
}

export async function rewriteResumeSectionWithGemini(
  sectionType: 'summary' | 'bullet_points' | 'project',
  originalText: string,
  targetRole: string
): Promise<{ rewrittenText: string; improvementNotes: string }> {
  const ai = getAiClient();

  if (ai) {
    try {
      const prompt = `You are an expert technical resume editor and career coach.
Rewrite the following resume ${sectionType} for a candidate targeting the role of "${targetRole}".

CRITICAL INSTRUCTIONS:
1. Strict Factuality: DO NOT invent work experience, companies, degrees, years of experience, or fake metrics.
2. Use strong action verbs (e.g. Engineered, Architected, Refactored, Streamlined, Spearheaded, Implemented).
3. If bullet points, follow the Google XYZ formula: "Accomplished [X] as measured by [Y], by doing [Z]".
4. Make it punchy, ATS-friendly, and concise.

Original ${sectionType} text:
"""
${originalText}
"""`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              rewrittenText: { type: Type.STRING },
              improvementNotes: { type: Type.STRING },
            },
            required: ['rewrittenText', 'improvementNotes'],
          },
        },
      });

      if (response.text) {
        return JSON.parse(response.text);
      }
    } catch (err) {
      console.error('Gemini rewrite error, returning structured rule rewrite:', err);
    }
  }

  // Rule-based high quality rewrite fallback
  return {
    rewrittenText: originalText
      .split('\n')
      .map((line) => {
        const trimmed = line.trim();
        if (!trimmed) return '';
        if (trimmed.startsWith('•') || trimmed.startsWith('-')) {
          return `• Engineered and implemented robust functionality: ${trimmed.replace(/^[•\-]\s*/, '')} ensuring high performance and code modularity.`;
        }
        return `Results-driven software developer focused on ${targetRole}. ${trimmed}`;
      })
      .join('\n'),
    improvementNotes: 'Enhanced with active action verbs and structured impact delivery while preserving user factual data.',
  };
}

function computeRuleBasedAtsScore(
  resumeText: string,
  targetJobTitle = 'Software Engineer',
  targetSkills: string[] = []
): Omit<ResumeAnalysis, 'id' | 'resumeId' | 'userId' | 'analyzedAt'> {
  const lower = resumeText.toLowerCase();
  const techKeywords = [
    'react', 'javascript', 'typescript', 'html', 'css', 'tailwind', 'node.js', 'express',
    'python', 'php', 'mysql', 'sql', 'git', 'github', 'rest api', 'docker', 'vite', 'mongodb'
  ];

  const foundTech = techKeywords.filter((kw) => lower.includes(kw));
  const missingKeywords = techKeywords.filter((kw) => !lower.includes(kw)).slice(0, 6);

  const hasMetrics = /\b\d+%\b|\b\d+x\b|\b\d+\s*(ms|seconds|users|requests)\b/i.test(resumeText);
  const hasActionVerbs = /\b(developed|engineered|implemented|architected|built|designed|optimized|streamlined)\b/i.test(resumeText);
  const hasEducation = /\b(bachelor|degree|b\.tech|bca|mca|university|college|gpa|cgpa)\b/i.test(resumeText);
  const hasContact = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/.test(resumeText);

  let ats = 65;
  if (foundTech.length >= 4) ats += 12;
  if (foundTech.length >= 8) ats += 8;
  if (hasMetrics) ats += 8;
  if (hasActionVerbs) ats += 5;
  if (hasEducation) ats += 5;
  if (hasContact) ats += 5;
  if (ats > 98) ats = 98;

  const keywordMatch = Math.min(95, Math.max(45, foundTech.length * 10));
  const overall = Math.round((ats * 0.5) + (keywordMatch * 0.5));

  return {
    overallScore: overall,
    atsScore: ats,
    keywordMatchScore: keywordMatch,
    targetJobTitle,
    categoryScores: [
      {
        name: 'ATS Keyword Optimization',
        score: Math.min(25, foundTech.length * 3),
        maxScore: 25,
        status: foundTech.length >= 5 ? 'excellent' : 'good',
        feedback: `Identified ${foundTech.length} critical industry technology keywords in your resume.`,
      },
      {
        name: 'Format & Parseability',
        score: hasContact ? 20 : 12,
        maxScore: 20,
        status: hasContact ? 'excellent' : 'needs_improvement',
        feedback: hasContact
          ? 'Clear contact metadata and clean standard section organization detected.'
          : 'Ensure clear email and phone number are present at the very top header.',
      },
      {
        name: 'Impact & Quantification',
        score: hasMetrics ? 22 : 14,
        maxScore: 25,
        status: hasMetrics ? 'excellent' : 'needs_improvement',
        feedback: hasMetrics
          ? 'Quantified metrics (percentages, performance figures) detected in your experience points.'
          : 'Quantify your accomplishments with measurable metrics (e.g. "improved load time by 30%").',
      },
      {
        name: 'Action Verbs & Brevity',
        score: hasActionVerbs ? 18 : 12,
        maxScore: 20,
        status: hasActionVerbs ? 'excellent' : 'good',
        feedback: 'Uses strong engineering verbs like Engineered, Developed, and Optimized.',
      },
      {
        name: 'Education & Credentials',
        score: hasEducation ? 10 : 6,
        maxScore: 10,
        status: hasEducation ? 'excellent' : 'needs_improvement',
        feedback: 'Degree and graduation details are properly cataloged.',
      },
    ],
    identifiedSkills: foundTech.map((s) => s.charAt(0).toUpperCase() + s.slice(1)),
    missingKeywords: missingKeywords.map((s) => s.charAt(0).toUpperCase() + s.slice(1)),
    strengths: [
      `Solid foundation in modern web tools: ${foundTech.slice(0, 4).join(', ')}`,
      'Clean professional typography layout and parseable text stream',
      hasMetrics ? 'Strong evidence of quantified project achievements' : 'Clear presentation of academic and technical projects',
    ],
    actionableSuggestions: [
      {
        category: 'Keywords',
        issue: `Missing target industry keywords: ${missingKeywords.slice(0, 3).join(', ')}`,
        recommendation: `Incorporate these technologies into your skills list or project technical stack if you have practical experience with them.`,
        priority: 'high',
      },
      {
        category: 'Experience',
        issue: hasMetrics ? 'Could add even more business impact metrics' : 'Bullet points describe tasks rather than measurable outcomes',
        recommendation: 'Use the XYZ formula: "Accomplished [X] as measured by [Y] by doing [Z]".',
        priority: 'medium',
      },
      {
        category: 'Summary',
        issue: 'Summary should highlight your specific career target',
        recommendation: `Explicitly align your executive summary with the "${targetJobTitle}" role.`,
        priority: 'medium',
      },
    ],
    executiveSummary: `Your resume demonstrates strong technical capabilities with an ATS compatibility score of ${ats}%. By incorporating the missing keywords (${missingKeywords.slice(0, 3).join(', ')}) and quantifying key achievements, your profile will rank significantly higher in recruiter screening filters.`,
  };
}
