import React from "react";
import type { MovieWithGenres, Trailer } from '../../interfaces/movie.interface';
import { useParams } from "react-router";
import { useState, useEffect } from "react";
import { MovieMapperDetails } from '../../interfaces/mappers/movieDetails.mapper.ts';
import { VideoMapper } from '../../interfaces/mappers/video.mapper.ts';
import type { TMDBMovieVideos } from '../../interfaces/TMDB.interface';
import DOMPurify from 'dompurify';

const Movie = () => {

    const { id } = useParams<{ id: string }>();
    const [ movie, setMovie ] = useState<MovieWithGenres | null>(null);
    const [ video, setVideo ] = useState<Trailer | null>(null);
    const [ isLoading, setLoading ] = useState(true);
    const [ isError, setError ] = useState(false);
    const [ sanitizedUrl, setSanitizedUrl ] = useState<string | null>(null);

    useEffect(()=>{
        const fetchMovie = async () => {
            const url = `${import.meta.env.VITE_URL_TMDB}/movie/${id}?language=es-MX`;

            const headers = {
                'Authorization': `Bearer ${import.meta.env.VITE_TOKEN}`,
                'Content-Type': 'application/json'
            };
            const response = await fetch(url, {
                headers
            });
            
            if ( !response.ok) {
                setError(true)
                throw new Error("No se ha podido consultar las peliculas");
            }

            const data = await response.json();
            const movie: MovieWithGenres = MovieMapperDetails.mapTMDBMovieToMovieWithGenres(data);
            // console.log(movie);
            setMovie(movie);
            setLoading(false);
        }

        const fetchTrailer = async () => {
            const url = `${import.meta.env.VITE_URL_TMDB}/movie/${id}/videos?language=es-MX`;

            const headers = {
                'Authorization': `Bearer ${import.meta.env.VITE_TOKEN}`,
                'Content-Type': 'application/json'
            };
            const response = await fetch(url, {
                headers
            });
            
            if ( !response.ok) {
                setError(true)
                throw new Error("No se ha podido consultar las peliculas");
            }

            const data:TMDBMovieVideos = await response.json();

            const videos = data.results.filter(video => video.type === 'Trailer' && video.site === 'YouTube');

            if(videos.length > 0){
                const trailer: Trailer = VideoMapper.mapTMDBVideoToTrailer(videos[0]);
                setVideo(trailer);

                const url = `https://www.youtube.com/embed/${trailer.key}`;
                const sanitized = DOMPurify.sanitize(url, { USE_PROFILES: { html: false } });
                setSanitizedUrl(sanitized);
            }
            setLoading(false);

            // console.log(videos);
        }

        fetchTrailer();
        fetchMovie();

    }, []) 
    
    


   return (   
  <>

     <div className="flex justify-center items-center bg-blue-300 rounded-full ">
  <div className=" text-black px-6 py-3 text-4xl whitespace-nowrap inline-flex items-center justify-center w-auto">
    {movie?.name}
  </div>
</div>
  
<div className="flex justify-center items-center bg-base-200 gap-5">
  <div className="bg-blue-300 rounded-box mt-4 text-black px-4 py-4 text-xl whitespace-nowrap inline-flex items-center justify-center max-w-full ">
     <img src={movie?.posterImg} alt="Img va aca"/>
  </div>
 <div className="bg-blue-100  p-8 rounded-lg shadow-xl border border-blue-300 w-full max-w-md">
    <p className="text-2xl font-semibold text-center text-black mb-4">
      Descripcion
    </p>
    <p className="text-black text-center">
        {movie?.description}
    </p>
    <div className="flex flex-col md:flex-row justify-center items-start gap-4 p-4 text-black">
     
      <div>Rating: </div><div className="bg-blue-300 rounded-full p-1 justify-center">{movie?.rating.toFixed(1)}/10 </div>
      
      <div>popularity</div><div className="bg-blue-300 rounded-full p-1 justify-center">{movie?.popularity} </div>
    </div>
    <div className=" flex flex-col md:flex-row items-center gap-4 p-2 justify-center ">
      {
        movie?.genres && movie.genres.map(genre => (
          <div key={genre.id} className="text-black bg-blue-300 rounded-full p-2">
            {genre.name}
            </div>
        ))
      }
    </div>
    <iframe src={sanitizedUrl ?? undefined} width="100%" height="300px"></iframe>
    
  </div>
  </div>

</> 
     )
   
}
export default Movie