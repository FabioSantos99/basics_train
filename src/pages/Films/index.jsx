import { useEffect, useState } from "react";
import './style.css';

const FILTERS = [
    { value: "all", label: "All" },
    { value: "toWatch", label: "To watch" },
    { value: "watched", label: "Watched" },
    { value: "favorite", label: "Favorites" },
];

const useLocalStorage = (key, initialValue) => {

    const [value, setValue] = useState(() => {

        try {
            const save = window.localStorage.getItem(key);
            return save !== null ? JSON.parse(save) : initialValue;
        } catch (error) {
            console.error("Error to read locaStorage:", error);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error("Error to save localStorage:", error);
        }
    }, [key, value]);

    return [value, setValue];
}

const Films = () => {
    const [movieList, setMovieList] = useLocalStorage("moviesCheck", []);

    const [text, setText] = useState("");
    const [year, setYear] = useState("");
    const [error, setError] = useState("");
    const [filtered, setFiltered] = useState("all");


    const yearNow = new Date().getFullYear();

    const total = movieList.length;
    const watchedCount = movieList.filter(movie => movie.watched).length;
    const percent = total === 0 ? 0 : Math.round((watchedCount / total) * 100);

    const visibleMovies = movieList.filter(film => {
        if (filtered === "toWatch") return ! film.watched;
        if (filtered === "watched") return film.watched;
        if (filtered === "favorite") return film.favorite;
        return true;
    })

    function add (e) {
        e.preventDefault();

        if(!text.trim() && !year) return setError("Inform title and Year")
        if(!text.trim()) return setError("Inform the title")
        if(!year) return setError("Inform the year")
        if(Number(year) < 1888) return setError("Invalid year")
        if(Number(year) > yearNow) return setError('The year goes beyond the current year')

        setMovieList(prev => [...prev,
            {id: crypto.randomUUID(),
                title: text.trim(),
                year: Number(year),
                watched: false,
                favorite: false
            }
        ]);

        setError("");
        setText("");
        setYear("");
    }

    function remove(id) {
        setMovieList(prev => prev.filter(film => film.id !== id));
    }

    function toggle(id, prop) {
        setMovieList(prev =>
            prev.map(film =>
                film.id === id ? {...film, [prop]: !film[prop]} : film
            )
        );
    };

    return (
        <div className="filmsContainer">
            <h2>Movie List</h2>
            
            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={add}>
                <input 
                type="text" 
                name="title" 
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="movie title"
                />

                <input 
                type="number" 
                name="year" 
                value={year}
                onChange={e => setYear(e.target.value)}
                placeholder="year"
                />

                <button>Add</button>
            </form>

            <div className="filterBtn">
                {FILTERS.map(f => (
                    <button
                    key={f.value}
                    type="button"
                    className={filtered === f.value ? "active" : ""}
                    aria-pressed={filtered === f.value}
                    onClick={() => setFiltered(f.value)}
                    >
                        {f.label}
                    </button>
                ))
               }
            </div>

            {total > 0 && visibleMovies.length === 0 ? (
                <p style={{padding: 20, textAlign: "center", color: "#767474"}}>no movies in this filter</p>
            ) : (
                <ul>
                {visibleMovies.map(film => (
                    <li key={film.id}>
                        <label style={{ textDecoration: film.watched ? "line-through" : "none", color: film.watched ? "#767474" : "black" }}>
                            <input type="checkbox" checked={film.watched} onChange={() => toggle(film.id, "watched")} />
                            {film.title} ({film.year})
                        </label>

                        <button
                        className="favoriteBtn"
                        onClick={()=> toggle(film.id, "favorite")}
                        aria-label={`Favorite ${film.title}`}
                        aria-pressed={film.favorite}
                        >
                            {film.favorite ? '💜' : '🖤' }
                        </button>

                        <button 
                        className="removeBtn"
                        onClick={() => remove(film.id)}
                        aria-label={`Remove ${film.title}`}
                        >
                          X
                        </button>
                    </li>
                ))
                }
            </ul>
            )}

            {total === 0 ? (
                <p>no movies yet</p>
            ) : (
                <>
                    <div style={{ background: "#ddd", height: 12, width: "100%", maxWidth: "500px", borderRadius: 6 }}>
                        <div style={{ width: percent + "%", background: "purple", height: "100%", borderRadius: 6 }} />
                    </div>
                    <p>{`${watchedCount}/${total} ${percent}%`}</p>

                    {watchedCount === total && <p style={{ fontSize: 20, fontWeight: 800}}>All movies watched! 🎉</p>}
                </>
            )}
        </div>
    )
}

export default Films;

