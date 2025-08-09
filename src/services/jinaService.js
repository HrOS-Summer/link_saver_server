import fetch from 'node-fetch';

export const generateSummary = async (url) => {
  try {
    const response = await fetch('https://r.jina.ai/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.JINA_API_KEY}`
      },
      body: JSON.stringify({
        url,
        options: { summary: true, max_length: 200 }
      })
    });
    const data = await response.json();
    return data.summary || 'Summary not available';
  } catch {
    return null;
  }
};

export const extractMetadata = async (url) => {
  try {
    const response = await fetch(url);
    const html = await response.text();
    const titleMatch = html.match(/<title>(.*?)<\/title>/i);
    return {
      title: titleMatch ? titleMatch[1].trim() : new URL(url).hostname,
      favicon: `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=64`
    };
  } catch {
    return {
      title: new URL(url).hostname,
      favicon: `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=64`
    };
  }
};
