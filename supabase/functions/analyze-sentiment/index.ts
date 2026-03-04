const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface SentimentRequest {
  title: string;
  year: string;
  genre: string;
  plot: string;
  imdbRating: string;
  director: string;
}

interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { title, year, genre, plot, imdbRating, director }: SentimentRequest = await req.json();

    if (!title || !genre || !plot) {
      return new Response(
        JSON.stringify({ error: 'Missing required movie information' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
    if (!openaiApiKey) {
      return new Response(
        JSON.stringify({ error: 'OpenAI API key not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create prompt for sentiment analysis
    const prompt = `Analyze the audience sentiment for the movie "${title}" (${year}) directed by ${director}.

Genre: ${genre}
IMDb Rating: ${imdbRating}/10
Plot: ${plot}

Based on this information, generate a realistic audience sentiment analysis that includes:
1. Overall sentiment (Positive, Mixed, or Negative)
2. A 2-3 paragraph summary of what audiences generally think about this movie
3. Key themes that resonate with viewers
4. Common praise or criticism points

Write in a professional, analytical tone as if summarizing real audience reviews. Be specific to this movie's genre, themes, and rating.`;

    const messages: OpenAIMessage[] = [
      {
        role: 'system',
        content: 'You are a film critic and sentiment analyst who summarizes audience opinions on movies. Provide insightful, balanced analysis based on the movie information provided.'
      },
      {
        role: 'user',
        content: prompt
      }
    ];

    // Call OpenAI API
    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: messages,
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!openaiResponse.ok) {
      const errorData = await openaiResponse.text();
      console.error('OpenAI API error:', errorData);
      throw new Error(`OpenAI API request failed: ${openaiResponse.statusText}`);
    }

    const openaiData = await openaiResponse.json();
    const sentimentText = openaiData.choices[0]?.message?.content || '';

    // Determine sentiment category based on IMDb rating and AI response
    let sentimentCategory = 'Mixed';
    const rating = parseFloat(imdbRating);
    
    if (rating >= 7.5) {
      sentimentCategory = 'Positive';
    } else if (rating < 6.0) {
      sentimentCategory = 'Negative';
    }

    // Override if AI response contains strong sentiment indicators
    const lowerText = sentimentText.toLowerCase();
    if (lowerText.includes('overwhelmingly positive') || lowerText.includes('highly praised')) {
      sentimentCategory = 'Positive';
    } else if (lowerText.includes('largely negative') || lowerText.includes('poorly received')) {
      sentimentCategory = 'Negative';
    }

    return new Response(
      JSON.stringify({
        data: {
          sentiment: sentimentCategory,
          analysis: sentimentText,
        }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in analyze-sentiment function:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
