const API_URL = import.meta.env.VITE_API_URL || '/api/chat';

export async function callClaude({ system, messages, max_tokens = 1000 }) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ system, messages, max_tokens }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error || `API error ${response.status}`);
  }

  const data = await response.json();
  const text = data.content?.find(b => b.type === 'text')?.text || '';
  return text;
}
