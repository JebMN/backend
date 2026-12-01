import * as Movie from "../models/movieModel.js";

const movieNotFound = (res) =>
    res.status(404).json({
        error: { code: "MOVIE_NOT_FOUND", message: "Movie was not found" }
    });

// Express 5 forwards errors from async handlers to the error middleware,
// so no try/catch is needed here.

export const getMovies = async (req, res) => {
    res.json(await Movie.findAll(req.filters));
};

export const getMovieById = async (req, res) => {
    const movie = await Movie.findById(req.movieId);
    if (!movie) return movieNotFound(res);
    res.json(movie);
};

export const addMovie = async (req, res) => {
    const movie = await Movie.insert(req.body);
    res.status(201).json(movie);
};

export const replaceMovie = async (req, res) => {
    const movie = await Movie.replace(req.movieId, req.body);
    if (!movie) return movieNotFound(res);
    res.json(movie);
};

export const updateMovie = async (req, res) => {
    const movie = await Movie.update(req.movieId, req.body);
    if (!movie) return movieNotFound(res);
    res.json(movie);
};

export const deleteMovie = async (req, res) => {
    const deleted = await Movie.remove(req.movieId);
    if (!deleted) return movieNotFound(res);
    res.status(204).send();
};