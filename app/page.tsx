'use client';

import { useState } from 'react';

interface Question {
  q: string;
  options: string[];
  answer: number;
}

export default function QuizMaker() {
  const [text, setText] = useState('');
  const [count, setCount] = useState(5);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);
  const [error, setError] = useState('');

  const generateQuiz = async () => {
    if (!text.trim()) {
      setError('텍스트를 입력해주세요.');
      return;
    }
    setError('');
    setLoading(true);
    setShowAnswers(false);

    try {
      const res = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, count }),
      });
      const data = await res.json();
      setQuestions(data.questions || []);
    } catch {
      setError('퀴즈 생성에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1a3a 100%)',
      color: '#e0e0ff',
      padding: '40px 20px',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '8px', textAlign: 'center' }}>
          🧠 AI 퀴즈 메이커
        </h1>
        <p style={{ textAlign: 'center', color: '#888', marginBottom: '32px' }}>
          텍스트를 입력하면 AI가 자동으로 퀴즈를 만들어줍니다
        </p>

        <div style={{
          background: 'rgba(255,255,255,0.05)',
          borderRadius: '20px',
          padding: '24px',
          marginBottom: '24px',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="퀴즈 만들 텍스트를 입력하세요..."
            style={{
              width: '100%',
              height: '150px',
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '12px',
              padding: '16px',
              color: '#fff',
              fontSize: '14px',
              resize: 'vertical',
              marginBottom: '16px'
            }}
          />
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              문제 수:
              <select
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  color: '#fff'
                }}
              >
                {[3, 5, 7, 10].map(n => <option key={n} value={n}>{n}개</option>)}
              </select>
            </label>
            <button
              onClick={generateQuiz}
              disabled={loading}
              style={{
                flex: 1,
                padding: '14px 24px',
                background: loading ? '#444' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                border: 'none',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? '생성 중... ✨' : '퀴즈 생성하기 🚀'}
            </button>
          </div>
          {error && <p style={{ color: '#f87171', marginTop: '12px' }}>{error}</p>}
        </div>

        {questions.length > 0 && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '1.5rem' }}>📝 Generated Questions</h2>
              <button
                onClick={() => setShowAnswers(!showAnswers)}
                style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                  color: '#fff',
                  cursor: 'pointer'
                }}
              >
                {showAnswers ? '정답 숨기기' : '정답 보기'}
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {questions.map((q, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '16px',
                  padding: '20px',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}>
                  <p style={{ fontWeight: 'bold', marginBottom: '12px', fontSize: '1.1rem' }}>
                    {i + 1}. {q.q}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {q.options.map((opt, j) => (
                      <div key={j} style={{
                        padding: '10px 14px',
                        background: showAnswers && j === q.answer
                          ? 'rgba(34, 197, 94, 0.3)'
                          : 'rgba(255,255,255,0.05)',
                        border: showAnswers && j === q.answer
                          ? '2px solid #22c55e'
                          : '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      }}>
                        <span style={{
                          width: '24px', height: '24px',
                          background: 'rgba(255,255,255,0.1)',
                          borderRadius: '50%',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '12px', fontWeight: 'bold'
                        }}>
                          {String.fromCharCode(65 + j)}
                        </span>
                        <span>{opt}</span>
                        {showAnswers && j === q.answer && (
                          <span style={{ marginLeft: 'auto', color: '#22c55e' }}>✅</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <footer style={{
          marginTop: '48px',
          paddingTop: '24px',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          textAlign: 'center',
          color: '#666',
          fontSize: '13px'
        }}>
          © 2026 LightOn Plus Lab | 라이트온 플러스 랩
        </footer>
      </div>
    </div>
  );
}
