import { useState } from 'react';
import { Search, Film, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { fetchMovieData, analyzeSentiment } from '@/services/movieService';
import type { MovieData, SentimentData } from '@/types/movie';

export default function MovieSearchPage() {
  const [imdbId, setImdbId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [movieData, setMovieData] = useState<MovieData | null>(null);
  const [sentimentData, setSentimentData] = useState<SentimentData | null>(null);

  const handleSearch = async () => {
    if (!imdbId.trim()) {
      setError('Please enter an IMDb ID');
      return;
    }

    // Validate IMDb ID format
    const imdbIdRegex = /^tt\d{7,}$/;
    if (!imdbIdRegex.test(imdbId.trim())) {
      setError('Invalid IMDb ID format. Expected format: tt followed by 7+ digits (e.g., tt0133093)');
      return;
    }

    setLoading(true);
    setError(null);
    setMovieData(null);
    setSentimentData(null);

    try {
      // Fetch movie data
      const movie = await fetchMovieData(imdbId.trim());
      setMovieData(movie);

      // Analyze sentiment
      const sentiment = await analyzeSentiment(movie);
      setSentimentData(sentiment);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching movie data');
      setMovieData(null);
      setSentimentData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'Positive':
        return 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20';
      case 'Negative':
        return 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20';
      case 'Mixed':
        return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <Film className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Movie Insight Builder</h1>
              <p className="text-sm text-muted-foreground">Discover movies with AI-powered sentiment analysis</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <Card className="mx-auto max-w-2xl shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search Movie
            </CardTitle>
            <CardDescription>
              Enter an IMDb movie ID (e.g., tt0133093 for The Matrix) to get comprehensive movie information and AI sentiment analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input
                placeholder="Enter IMDb ID (e.g., tt0133093)"
                value={imdbId}
                onChange={(e) => setImdbId(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
                disabled={loading}
              />
              <Button onClick={handleSearch} disabled={loading} className="min-w-24">
                {loading ? 'Searching...' : 'Search'}
              </Button>
            </div>
            {error && (
              <Alert variant="destructive" className="mt-4">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* Loading State */}
        {loading && (
          <div className="mx-auto mt-8 max-w-6xl space-y-6 animate-fade-in-up">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col gap-6 md:flex-row">
                  <Skeleton className="h-96 w-full bg-muted md:w-64 shrink-0" />
                  <div className="flex-1 space-y-4">
                    <Skeleton className="h-8 w-3/4 bg-muted" />
                    <Skeleton className="h-4 w-1/2 bg-muted" />
                    <Skeleton className="h-20 w-full bg-muted" />
                    <Skeleton className="h-32 w-full bg-muted" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Movie Results */}
        {movieData && !loading && (
          <div className="mx-auto mt-8 max-w-6xl space-y-6 animate-fade-in-up">
            {/* Movie Information Card */}
            <Card className="overflow-hidden shadow-hover">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  {/* Poster */}
                  <div className="shrink-0 md:w-80">
                    <img
                      src={movieData.Poster !== 'N/A' ? movieData.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}
                      alt={movieData.Title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Movie Details */}
                  <div className="flex-1 p-6 space-y-4">
                    <div>
                      <h2 className="text-3xl font-bold tracking-tight">{movieData.Title}</h2>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        <span>{movieData.Year}</span>
                        <span>•</span>
                        <span>{movieData.Rated}</span>
                        <span>•</span>
                        <span>{movieData.Runtime}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {movieData.Genre.split(', ').map((genre) => (
                        <Badge key={genre} variant="secondary">
                          {genre}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-6">
                      <div>
                        <div className="text-sm text-muted-foreground">IMDb Rating</div>
                        <div className="text-2xl font-bold text-primary">{movieData.imdbRating}/10</div>
                      </div>
                      {movieData.Metascore !== 'N/A' && (
                        <>
                          <Separator orientation="vertical" className="h-12" />
                          <div>
                            <div className="text-sm text-muted-foreground">Metascore</div>
                            <div className="text-2xl font-bold text-secondary">{movieData.Metascore}/100</div>
                          </div>
                        </>
                      )}
                    </div>

                    <div>
                      <h3 className="font-semibold mb-1">Plot</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{movieData.Plot}</p>
                    </div>

                    <div className="grid gap-3 text-sm">
                      <div>
                        <span className="font-semibold">Director:</span>{' '}
                        <span className="text-muted-foreground">{movieData.Director}</span>
                      </div>
                      <div>
                        <span className="font-semibold">Writer:</span>{' '}
                        <span className="text-muted-foreground">{movieData.Writer}</span>
                      </div>
                      <div>
                        <span className="font-semibold">Cast:</span>{' '}
                        <span className="text-muted-foreground">{movieData.Actors}</span>
                      </div>
                      {movieData.Awards !== 'N/A' && (
                        <div>
                          <span className="font-semibold">Awards:</span>{' '}
                          <span className="text-muted-foreground">{movieData.Awards}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Sentiment Analysis Card */}
            {sentimentData && (
              <Card className="shadow-hover">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                      AI Sentiment Analysis
                    </CardTitle>
                    <Badge className={getSentimentColor(sentimentData.sentiment)} variant="outline">
                      {sentimentData.sentiment}
                    </Badge>
                  </div>
                  <CardDescription>AI-generated audience insight based on movie information</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm dark:prose-invert max-w-none">
                    <p className="whitespace-pre-line text-muted-foreground leading-relaxed">
                      {sentimentData.analysis}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Additional Ratings */}
            {movieData.Ratings && movieData.Ratings.length > 0 && (
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Ratings from Other Sources</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                    {movieData.Ratings.map((rating) => (
                      <div key={rating.Source} className="rounded-lg border border-border bg-muted/50 p-4">
                        <div className="text-sm font-medium text-muted-foreground">{rating.Source}</div>
                        <div className="mt-1 text-xl font-bold">{rating.Value}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Example IDs */}
        {!movieData && !loading && (
          <div className="mx-auto mt-8 max-w-2xl">
            <Card className="bg-muted/50">
              <CardHeader>
                <CardTitle className="text-lg">Try These Examples</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <button
                    type="button"
                    onClick={() => setImdbId('tt0133093')}
                    className="block w-full rounded-md border border-border bg-card p-3 text-left transition-colors hover:bg-accent"
                  >
                    <div className="font-medium">The Matrix</div>
                    <div className="text-muted-foreground">tt0133093</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setImdbId('tt0111161')}
                    className="block w-full rounded-md border border-border bg-card p-3 text-left transition-colors hover:bg-accent"
                  >
                    <div className="font-medium">The Shawshank Redemption</div>
                    <div className="text-muted-foreground">tt0111161</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setImdbId('tt0468569')}
                    className="block w-full rounded-md border border-border bg-card p-3 text-left transition-colors hover:bg-accent"
                  >
                    <div className="font-medium">The Dark Knight</div>
                    <div className="text-muted-foreground">tt0468569</div>
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-border bg-card/50 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 Movie Insight Builder. Powered by OMDb API and OpenAI.</p>
        </div>
      </footer>
    </div>
  );
}
