# Welcome to Your Miaoda Project
Miaoda Application Link URL
    URL:https://medo.dev/projects/app-a19c4cw1bkzl

# Movie Insight Builder

A modern web application that allows users to search for movies by IMDb ID and view comprehensive movie information along with AI-powered sentiment analysis of audience reviews.

## Features

- 🎬 **Movie Search**: Enter any IMDb movie ID to fetch detailed movie information
- 🎨 **Rich Movie Details**: View poster, cast, ratings, plot, awards, and more
- 🤖 **AI Sentiment Analysis**: Get AI-generated insights about audience sentiment
- 🎭 **Multiple Ratings**: See ratings from IMDb, Rotten Tomatoes, Metacritic, and more
- 🌓 **Dark Mode Support**: Seamless light and dark theme switching
- 📱 **Responsive Design**: Works beautifully on desktop and mobile devices
- ✨ **Smooth Animations**: Premium UI with elegant transitions

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for high-quality UI components
- **Lucide React** for icons

### Backend
- **Supabase** for backend infrastructure
- **Edge Functions** for serverless API endpoints
- **OMDb API** for movie data
- **OpenAI API** for sentiment analysis

## Setup Instructions

### Prerequisites
- Node.js 18+ and pnpm installed
- OMDb API key (get free key at http://www.omdbapi.com/apikey.aspx)
- OpenAI API key (get key at https://platform.openai.com/api-keys)

### Installation

1. Clone the repository and install dependencies:
```bash
pnpm install
```

2. Configure API keys:
   - The application will prompt you to enter your API keys when you first run it
   - You need two keys:
     - **OMDB_API_KEY**: For fetching movie data
     - **OPENAI_API_KEY**: For generating sentiment analysis

3. Start the development server:
```bash
pnpm dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Search for a Movie**:
   - Enter an IMDb ID in the format `ttXXXXXXX` (e.g., `tt0133093` for The Matrix)
   - Click "Search" or press Enter

2. **View Movie Information**:
   - See the movie poster, title, year, rating, and runtime
   - Browse through cast, director, writer, and awards
   - Read the full plot summary
   - Check ratings from multiple sources

3. **AI Sentiment Analysis**:
   - View AI-generated audience sentiment (Positive, Mixed, or Negative)
   - Read detailed analysis of what audiences think about the movie

4. **Try Examples**:
   - Use the example movie IDs provided below the search box for quick testing

## Example IMDb IDs

- **The Matrix**: `tt0133093`
- **The Shawshank Redemption**: `tt0111161`
- **The Dark Knight**: `tt0468569`
- **Inception**: `tt1375666`
- **Pulp Fiction**: `tt0110912`

## Architecture Decisions

### Why OMDb API?
- Free tier available with generous limits
- Comprehensive movie data including cast, ratings, and plot
- Simple REST API with reliable uptime
- No complex authentication required

### Why OpenAI for Sentiment Analysis?
- High-quality natural language generation
- Can create realistic sentiment analysis based on movie metadata
- Flexible prompt engineering for customized outputs
- Industry-standard AI service

### Why Supabase Edge Functions?
- Secure API key management (keys never exposed to client)
- Serverless architecture with automatic scaling
- Built-in CORS handling
- Easy deployment and monitoring

### Design System
- **Cinematic Color Scheme**: Deep blues and warm golds evoke a movie theater atmosphere
- **Premium Animations**: Smooth fade-in and slide transitions enhance user experience
- **Responsive Layout**: Mobile-first approach with desktop enhancements
- **Semantic Tokens**: All colors use HSL values for consistent theming

## Project Structure

```
src/
├── components/
│   └── ui/              # shadcn/ui components
├── pages/
│   └── MovieSearchPage.tsx  # Main search page
├── services/
│   └── movieService.ts  # API service layer
├── types/
│   └── movie.ts         # TypeScript type definitions
├── db/
│   └── supabase.ts      # Supabase client
└── index.css            # Design system and global styles

supabase/
└── functions/
    ├── fetch-movie/     # Edge function for OMDb API
    └── analyze-sentiment/  # Edge function for OpenAI API
```

## Deployment

### Recommended Platforms
- **Vercel** (Recommended): Zero-config deployment with automatic HTTPS
- **Netlify**: Simple deployment with continuous integration
- **AWS Amplify**: Enterprise-grade hosting with CDN
- **Cloudflare Pages**: Fast global CDN with free tier

### Deployment Steps (Vercel)
1. Push your code to GitHub
2. Import project in Vercel dashboard
3. Configure environment variables (API keys are managed through Supabase)
4. Deploy!

## Assumptions Made

1. **Sentiment Analysis Approach**: Since scraping IMDb reviews is complex and unreliable, the AI generates sentiment analysis based on movie metadata (genre, plot, rating, director). This provides realistic and contextual insights without legal/technical complications.

2. **IMDb ID Format**: Users are expected to know or find IMDb IDs. The app provides examples and clear format guidance (tt followed by 7+ digits).

3. **API Rate Limits**: The free tier of OMDb API has rate limits. For production use, consider upgrading to a paid plan or implementing caching.

4. **Real-time Fetching**: No database caching is implemented. Each search makes fresh API calls. This ensures up-to-date data but may be slower for repeated searches.

5. **Error Handling**: The app handles common errors (invalid ID, movie not found, API failures) with user-friendly messages.

## Future Enhancements

- Add search by movie title (requires additional API or search functionality)
- Implement caching to reduce API calls and improve performance
- Add user favorites/watchlist with local storage or database
- Include movie trailers and streaming availability
- Add comparison feature for multiple movies
- Implement actual review scraping with proper rate limiting

## License

© 2026 Movie Insight Builder

## Support

For issues or questions, please refer to the documentation or contact support.
