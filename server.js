require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/import', async (req, res) => {
  const { rawData } = req.body;
  if (!rawData) return res.status(400).json({ error: 'No data provided' });

  const prompt = `You are a CRM data parser. Extract every distinct client/contact from the raw data below and return ONLY a JSON array (no markdown, no explanation, no backticks) where each object has:
- name (string)
- company (string)
- email (string or "")
- phone (string or "")
- role (string job title or "")
- status (one of: "Active", "Prospect", "Inactive" — infer from context, default "Prospect")
- value (integer dollar amount if mentioned, else 0)
- notes (string, any extra context, or "")

Raw data:
${rawData.slice(0, 4000)}`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const data = await response.json();
    if (data.error) return res.status(500).json({ error: data.error.message });

    const text = data.content.map(b => b.text || '').join('').replace(/```json|```/g, '').trim();
    const contacts = JSON.parse(text);
    res.json({ contacts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to process data. Please try again.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`ClientBase running on port ${PORT}`));
