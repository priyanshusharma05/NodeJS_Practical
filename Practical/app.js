const express = require('express');
const app = express();
const port = 5000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

const movies = [
    {
        name: '3 Idiots',
        actor: 'Aamir Khan',
        rating: 8.4
    },
    {
        name: 'Dhurandhar',
        actor: 'Ranveer Singh',
        rating: 8.3
    },
    {
        name: 'Sholey',
        actor: 'Amitabh Bachchan',
        rating: 7
    }
];

app.get('/', (req, res) => {
    res.render('home');
});

app.get('/movies', (req, res) => {
    res.render('movies', { movies: movies });
});

app.get('/moviesnew',(req,res)=>{
    res.render('moviesnew');

})
app.post('/movies', (req, res) => {
    const newMovie = {
        name: req.body.name,
        actor: req.body.actor,
        rating: req.body.rating
    };

    movies.push(newMovie);
    res.redirect('/movies');
});

app.get('/edit/:id', (req, res) => {
    const id = req.params.id;
    const movie = movies[id];

    res.render('moviesedit', { movie: movie, id: id });
});

app.post('/edit/:id', (req, res) => {
    const id = req.params.id;

    movies[id].name = req.body.name;
    movies[id].actor = req.body.actor;
    movies[id].rating = req.body.rating;

    res.redirect('/movies');
});

app.get('/delete/:id', (req, res) => {
    const id = req.params.id;
    const movie = movies[id];

    res.render('moviesdelete', { movie: movie, id: id });
});

app.post('/delete/:id', (req, res) => {
    const id = req.params.id;

    movies.splice(id, 1);
    res.redirect('/movies');
});

app.listen(port,()=>{
    console.log("Server is running on port "+port);
})
