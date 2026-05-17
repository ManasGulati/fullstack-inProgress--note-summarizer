import axios from 'axios';

// callGemini: if OPENAI_API_KEY is set, call OpenAI chat completions API and ask for
// a JSON response. Otherwise fall back to a simple local mock.
export async function callGemini(noteText: string) {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || 'gpt-3.5-turbo';

  if (!noteText) return { summary: '', action_items: [], suggested_title: '' };

  if (!apiKey) {
    // Fallback mock when no API key is configured
    const summary = noteText.slice(0, 200) || 'No content';
    const action_items = noteText ? ['Review note', 'Extract action items'] : [];
    const suggested_title = noteText.split('\n')[0]?.slice(0, 60) || 'Untitled';
    return { summary, action_items, suggested_title };
  }

  try {
    const systemPrompt = `You are an assistant that converts meeting notes or free-form notes into a concise JSON summary. Respond ONLY with a single valid JSON object (no additional text) with the following fields:\n- summary: a short human-readable summary (max 200 words)\n- action_items: an array of short action items (strings)\n- suggested_title: a short suggested title (string)`;

    const userPrompt = `Notes:\n\n${noteText}`;

    const resp = await axios.post('https://api.openai.com/v1/chat/completions', {
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      max_tokens: 500,
      temperature: 0.2
    }, {
      headers: { Authorization: `Bearer ${apiKey}` }
    });

    const content = resp?.data?.choices?.[0]?.message?.content;
    if (!content) throw new Error('Empty response from LLM');

    // Try to extract JSON from the assistant content
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          summary: parsed.summary || '',
          action_items: parsed.action_items || [],
          suggested_title: parsed.suggested_title || ''
        };
      } catch (_e) {
        // fallthrough to return raw content as summary
      }
    }

    // If we couldn't parse JSON, return the raw content as summary
    return { summary: content, action_items: [], suggested_title: '' };
  } catch (err) {
    console.error('callGemini error', err?.response?.data ?? err.message ?? err);
    // On error, fallback to basic mock so caller can continue
    const summary = noteText.slice(0, 200) || 'No content';
    const action_items = noteText ? ['Review note', 'Extract action items'] : [];
    const suggested_title = noteText.split('\n')[0]?.slice(0, 60) || 'Untitled';
    return { summary, action_items, suggested_title };
  }
}
