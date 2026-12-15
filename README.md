🇺🇸 [English](#english) · 🇧🇷 [Português](#português)

## MOVIE LIST / LISTA DE FILMES

![website printscreen](images/printList.png)


## English

Technologies: React, Vite, CSS

**MOVIES LIST**

A movie list app built with **React**. You can add movies, mark them as watched, favorite them, and remove them.

- **Filters:** view all movies, only the ones left to watch, the watched ones, or your favorites.
- **Progress bar:** tracks how many movies you have watched and shows the message "All movies watched!" once every movie is checked.
- **Saved in the browser:** the list is still there after reloading the page, thanks to a custom hook, `useLocalStorage`.

*------------------------------------------*

## Português

Tecnologias: React, Vite, CSS

**LISTA DE FILMES**

Aplicação de lista de filmes feita com **React**. Você pode adicionar filmes, marcá-los como assistidos, favoritar e remover.

- **Filtros:** veja todos os filmes, só os que faltam assistir, os assistidos ou os favoritos.
- **Barra de progresso:** acompanha quantos filmes já foram assistidos e mostra a mensagem "All movies watched!" quando todos estão marcados.
- **Dados salvos no navegador:** a lista continua lá depois de recarregar a página, graças a um hook próprio, o `useLocalStorage`.


## Code

__How to run/Como rodar__
```bash
git clone https://github.com/seu-usuario/seu-repositorio.git
cd seu-repositorio
npm install
npm run dev
```

The state remains saved with the hook `useLocalStorage` using
`useState` and `useEffect` 

O estado fica salvo com o hook `useLocalStorage`, usando `useState` e `useEffect`.

```jsx
const [movieList, setMovieList] = useLocalStorage("moviesCheck", []);
```

```jsx
const useLocalStorage = (key, initialValue) => {

    const [value, setValue] = useState(() => {

        try {
            const save = window.localStorage.getItem(key);
            return save !== null ? JSON.parse(save) : initialValue;
        } catch (error) {
            console.error("Error reading locaStorage:", error);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error("Error reading localStorage:", error);
        }
    }, [key, value]);

    return [value, setValue];
}

```

Adding movies/
Para adicionar filmes:

```jsx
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
```
Remove/
Remover
``` jsx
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

```

 Filtros de assistidos, para assistir e favoritos/
 Filters by watched, to watch and favorites.
```jsx
const total = movieList.length;
    const watchedCount = movieList.filter(movie => movie.watched).length;
    const percent = total === 0 ? 0 : Math.round((watchedCount / total) * 100);

    const visibleMovies = movieList.filter(film => {
        if (filtered === "toWatch") return ! film.watched;
        if (filtered === "watched") return film.watched;
        if (filtered === "favorite") return film.favorite;
        return true;
    })
```

*Created by Fabio Santos Leite*

Link github: *https://github.com/FabioSantos99/basics_train*

website: *https://basicstrain.vercel.app/*