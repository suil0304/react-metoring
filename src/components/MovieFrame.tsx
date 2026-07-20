import type { JSX } from "react/jsx-runtime";
import styles from "./MovieFrame.module.css";
import type { Movie } from "../types/Movie";

interface MovieFrameProps {
    readonly movieData:Movie;
}

function MovieFrame(props:MovieFrameProps):JSX.Element {
    const movieData = props.movieData;

    return (
        <article
            className={styles["movie-frame"]}
        >
            <img src={movieData.posterUrl} alt={`${movieData.title} image`} />
            <div
                className={styles["movie-frame-bottom"]}
            >
                <div>
                    <p>
                        {movieData.title}
                    </p>
                    <p>
                        {movieData.originalTitle}
                    </p>
                    <p>
                        {movieData.releaseDate.slice(0, 4)}
                    </p>
                    <p>
                        {movieData.genres.join(", ")}
                    </p>
                </div>
                <p>
                    *: {movieData.rating}
                </p>
            </div>
        </article>
    )
}

export default MovieFrame;