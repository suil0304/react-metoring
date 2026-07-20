import type { JSX } from "react/jsx-runtime";
import styles from "./MovieFrame.module.css";

interface MovieFrameProps {
    readonly name:string;
}

function MovieFrame({ name="movie" }:MovieFrameProps):JSX.Element {
    return (
        <article
            className={styles["movie-frame"]}
        >
            <img src="" alt="" />
            <div>
                <p
                    className={styles["movie-name-name"]}
                >
                    {name}
                </p>
            </div>
        </article>
    )
}

export default MovieFrame;