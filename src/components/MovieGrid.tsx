import type { JSX } from "react/jsx-runtime";
import styles from "./MovieGrid.module.css";
import type { Movie } from "../types/Movie.d.ts";
import MovieFrame from "./MovieFrame";

interface MovieGridProps {
    readonly movies: Movie[];
}

function MovieGrid(props: MovieGridProps): JSX.Element {
    const movieElements = props.movies.map((value) => {
        return (
            <MovieFrame key={value.id} movieData={value} />
        );
    });

    return (
        <div
            className={styles["movie-grid"]}
        >
            {movieElements}
        </div>
    );
}

export default MovieGrid;