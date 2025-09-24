import type { TMDBMovieVideos, TMDBVideo } from "../TMDB.interface";
import type { Trailer } from "../movie.interface";

export class VideoMapper {

  static mapTMDBVideoToTrailer(tmdbVideo: TMDBVideo): Trailer {
    return {
      id: tmdbVideo.id,
      key: tmdbVideo.key
    };
  }

  static mapTMDBVideosToTrailers(tmdbVideos: TMDBVideo[]): Trailer[] {
    return tmdbVideos.map(tmdbVideo => VideoMapper.mapTMDBVideoToTrailer(tmdbVideo));
  }

  static mapTMDBMovieVideosToTrailers(tmdbMovieVideos: TMDBMovieVideos): Trailer[] {
    return VideoMapper.mapTMDBVideosToTrailers(tmdbMovieVideos.results);
  }
}