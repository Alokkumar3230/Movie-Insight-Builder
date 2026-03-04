import { supabase } from '@/db/supabase';
import type { MovieData, SentimentData } from '@/types/movie';

export async function fetchMovieData(imdbId: string): Promise<MovieData> {
  const { data, error } = await supabase.functions.invoke('fetch-movie', {
    body: { imdbId },
  });

  if (error) {
    const errorMsg = await error?.context?.text();
    throw new Error(errorMsg || error?.message || 'Failed to fetch movie data');
  }

  if (!data || !data.data) {
    throw new Error('No movie data returned');
  }

  return data.data;
}

export async function analyzeSentiment(movieData: MovieData): Promise<SentimentData> {
  const { data, error } = await supabase.functions.invoke('analyze-sentiment', {
    body: {
      title: movieData.Title,
      year: movieData.Year,
      genre: movieData.Genre,
      plot: movieData.Plot,
      imdbRating: movieData.imdbRating,
      director: movieData.Director,
    },
  });

  if (error) {
    const errorMsg = await error?.context?.text();
    throw new Error(errorMsg || error?.message || 'Failed to analyze sentiment');
  }

  if (!data || !data.data) {
    throw new Error('No sentiment data returned');
  }

  return data.data;
}
