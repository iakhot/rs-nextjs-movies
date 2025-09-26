import { apiUrl, token } from "@/constants/apiConst";
import { ApiMovieDetails } from "@/types/movieTypes";

const getDetailsUrl = (movieId: number) => {
    return `${apiUrl}/${movieId}`;
};
export const fetchDetails = async (id: number): Promise<void | ApiMovieDetails> => {
    return fetch(getDetailsUrl(id), {
        headers: {
            'X-API-KEY': token,
        },
    })
        .then((res) => res.json() as unknown as ApiMovieDetails)
        .catch(console.log);
};