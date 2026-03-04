import MovieSearchPage from './pages/MovieSearchPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Movie Search',
    path: '/',
    element: <MovieSearchPage />
  }
];

export default routes;
