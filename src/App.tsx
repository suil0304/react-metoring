import type { JSX } from 'react/jsx-runtime';
import styles from './App.module.css';
import clsx from 'clsx';
import MovieGrid from './components/MovieGrid';
import { movies } from './data/movies';

const DEFAULT_FONT = clsx(styles["movie-font"], styles["text-center"]);
function App(): JSX.Element {
    return (
        <>
            <header className={styles["movie-header"]}>
                <h1
                    className={clsx(DEFAULT_FONT, styles["logo-text"])}
                >
                    MOVIE EXPLORER
                </h1>
                <button
                    className={clsx(DEFAULT_FONT, styles["favorite-button"])}
                    type="button"
                >
                    My Favorites
                </button>
            </header>
            <main className={styles["main"]}>
                <section>
                    <h1 className={DEFAULT_FONT}>오늘은 어떤 영화를 찾아볼까요?</h1>
                    <p className={DEFAULT_FONT}>새로운 이야기와 오래 기억될 장면을 만나보세요.</p>
                    <form
                        id="movie-search-form"
                        className={styles["movie-header"]}
                    >
                        <div>
                            <input type="search" placeholder="영화 제목을 입력하세요." />
                            <button type="submit">검색</button>
                        </div>
                    </form>
                </section>
                <section>
                    <h2 className={styles["movie-font"]}>추천 영화</h2>
                    <MovieGrid movies={movies} />
                </section>
            </main>
        </>
    );
}

export default App;
