import type { JSX } from 'react/jsx-runtime';
import styles from './App.module.css';
import MovieFrame from './MovieFrame';

function App():JSX.Element {
    return (
        <>
            <header>
                <h1
                    id="logo-text"
                    className={styles["movie-font"]}
                >
                    MOVIE EXPLORER
                </h1>
                <button
                    id="favorite-button"
                    className={styles["movie-font"]}
                    type="button"
                >
                    My Favorites
                </button>
            </header>
            <main>
                <section>
                    <h1 className={styles["movie-font"]}>오늘은 어떤 영화를 찾아볼까요?</h1>
                    <p className={styles["movie-font"]}>새로운 이야기와 오래 기억될 장면을 만나보세요.</p>
                    <form id="movie-search-form">
                        <div>
                            <input type="search" placeholder="영화 제목을 입력하세요." />
                            <button type="submit">검색</button>
                        </div>
                    </form>
                </section>
                <section>
                    <h2 className={styles["movie-font"]}>추천 영화</h2>
                    <ul className={styles["movie-list"]}>
                        <li>
                            <MovieFrame name="movie1" />
                        </li>
                        <li>
                            <MovieFrame name="ddddd" />
                        </li>
                        <li>
                            <MovieFrame name="aaa" />
                        </li>
                        <li>
                            <MovieFrame name="asd" />
                        </li>
                        <li>
                            <MovieFrame name="moviea" />
                        </li>
                    </ul>
                </section>
            </main>
        </>
    );
}

export default App;
