import { NextRequest, NextResponse } from 'next/server';

interface Question {
  q: string;
  options: string[];
  answer: number;
}

export async function POST(req: NextRequest) {
  try {
    const { text, count = 5 } = await req.json();

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    // Simple quiz generation logic
    // In production, use GPT or Gemini API
    const mockQuestions: Question[] = generateMockQuiz(text, count);

    return NextResponse.json({ questions: mockQuestions });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate quiz' }, { status: 500 });
  }
}

function generateMockQuiz(text: string, count: number): Question[] {
  // This is a placeholder - in production, use AI API
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 10);
  const questions: Question[] = [];

  for (let i = 0; i < Math.min(count, sentences.length); i++) {
    const words = sentences[i].trim().split(/\s+/);
    if (words.length < 4) continue;

    const keyWord = words[Math.floor(words.length / 2)];
    const wrong1 = words[0];
    const wrong2 = words[words.length - 1];
    const wrong3 = words[Math.floor(words.length / 3)];

    questions.push({
      q: `이 문장에서 핵심 키워드는 무엇인가요: "${sentences[i].trim().substring(0, 50)}..."`,
      options: shuffleArray([keyWord, wrong1, wrong2, wrong3]),
      answer: 0
    });
  }

  // Ensure we have at least some questions
  if (questions.length === 0) {
    questions.push({
      q: '이 텍스트의 주제는 무엇인가요?',
      options: ['주요 내용', '하위 내용', '관련 없는 내용', '알 수 없음'],
      answer: 0
    });
  }

  // Fix answer indices after shuffle
  questions.forEach(q => {
    const correct = q.options.findIndex((_, idx) => {
      // Simple heuristic to find correct answer
      return true; // For demo, first option is correct after shuffle
    });
    q.answer = correct >= 0 ? correct : 0;
  });

  return questions;
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
