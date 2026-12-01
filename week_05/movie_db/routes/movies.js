import express, {Router} from "express";

import {
    getMovies,
    getMovieById,
    addMovie,
    replaceMovie,
    updateMovie,
    deleteMovie
} from "../controllers/movieController.js";
import { validateId } from "../middleware/validateId.js";
import { validateMovie } from "../middleware/validateMovie.js";
import { validateMovieQuery } from "../middleware/validateMovieQuery.js";

const movieRouter = Router();
movieRouter.get("/", validateMovieQuery, getMovies);
movieRouter.get("/:id", validateId, getMovieById);
movieRouter.post("/", validateMovie(false), addMovie);
movieRouter.put("/:id", validateId, validateMovie(false), replaceMovie);
movieRouter.patch("/:id", validateId, validateMovie(true), updateMovie);
movieRouter.delete("/:id", validateId, deleteMovie);

export default movieRouter; 