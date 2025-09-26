import { ApiMovie, ApiMovieDetails, Movie } from "@/types/movieTypes";

export const convertData = (results: ApiMovie[]): Movie[] => {
    return results.map((movie) => {
        return {
            id: movie.id,
            name: movie.name ? movie.name : movie.alternativeName,
            description: movie.description
                ? movie.description
                : movie.shortDescription,
        } as Movie;
    });
};

export const convertMovieDetails = (
    movie: ApiMovieDetails
): ApiMovieDetails => {
    return {
        id: movie.id,
        name: movie.name ? movie.name : movie.alternativeName,
        description: movie.description ? movie.description : movie.shortDescription,
        rating: movie.rating,
        genres: movie.genres,
        year: movie.year,
        movieLength: movie.movieLength,
    } as ApiMovieDetails;
};