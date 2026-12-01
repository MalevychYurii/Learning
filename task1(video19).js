let numberOfFilms = +prompt('Скільки фільмів ви вже переглянули?', '');

let personalMovieDB = {
    count: numberOfFilms,
    movies: {},
    actors: {},
    genres: [],
    privat: false
}

for (let i = 0; i < 1; i++) {
    let a = prompt('Один з останніх переглянутих фільмів?', ''),
        b = +prompt('На скільки оціните його?', ''),
        c = prompt('Один з останніх переглянутих фільмів?', ''),
        d = +prompt('На скільки оціните його?', '');
    personalMovieDB.movies[a] = b;
    personalMovieDB.movies[c] = d;
}

console.log(personalMovieDB);