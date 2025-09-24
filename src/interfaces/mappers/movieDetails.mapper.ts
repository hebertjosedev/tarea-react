import type { Movie, MovieWithGenres } from "../movie.interface";
import type { TMDBMovie, TMDBMovieDetails } from "../TMDB.interface";


export class MovieMapperDetails {

  static mapTMDBMovieToMovieWithGenres(TMDBMovie: TMDBMovieDetails): MovieWithGenres {
    return {
      id: TMDBMovie.id,
      name: TMDBMovie.title,
      genres: TMDBMovie.genres,
      rating: TMDBMovie.vote_average,
      description: TMDBMovie.overview,
      posterImg: `${import.meta.env.VITE_IMG_URL}${TMDBMovie.poster_path}`,
      popularity: TMDBMovie.popularity
    }
  }

  static mapTMDBMoviesToMovies(TMDBMovies: TMDBMovieDetails[]): MovieWithGenres[] {
    return TMDBMovies.map(TMDBMovie => MovieMapperDetails.mapTMDBMovieToMovieWithGenres(TMDBMovie));
  }
}
