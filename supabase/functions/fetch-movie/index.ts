import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface MovieData {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: Array<{ Source: string; Value: string }>;
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
  Error?: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { imdbId } = await req.json();

    if (!imdbId) {
      return new Response(
        JSON.stringify({ error: 'IMDb ID is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate IMDb ID format
    const imdbIdRegex = /^tt\d{7,}$/;
    if (!imdbIdRegex.test(imdbId)) {
      return new Response(
        JSON.stringify({ error: 'Invalid IMDb ID format. Expected format: tt followed by 7+ digits (e.g., tt0133093)' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const omdbApiKey = Deno.env.get('OMDB_API_KEY');
    if (!omdbApiKey) {
      return new Response(
        JSON.stringify({ error: 'OMDb API key not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Fetch movie data from OMDb API
    const omdbUrl = `https://www.omdbapi.com/?apikey=${omdbApiKey}&i=${imdbId}&plot=full`;
    const response = await fetch(omdbUrl);
    
    if (!response.ok) {
      throw new Error(`OMDb API request failed: ${response.statusText}`);
    }

    const movieData: MovieData = await response.json();

    if (movieData.Response === 'False') {
      return new Response(
        JSON.stringify({ error: movieData.Error || 'Movie not found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({ data: movieData }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in fetch-movie function:', error);
    return new Response(
      JSON.stringify({ error: error.message || 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
