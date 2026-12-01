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
import { movieCreateSchema, movieUpdateSchema } from "../validation/movieValidation.js";

const movieRouter = Router();
movieRouter.get("/", validateMovieQuery, getMovies);
movieRouter.get("/:id", validateId, getMovieById);
movieRouter.post("/", validateMovie(movieCreateSchema), addMovie);
movieRouter.put("/:id", validateId, validateMovie(movieUpdateSchema), replaceMovie);
movieRouter.patch("/:id", validateId, validateMovie(movieUpdateSchema), updateMovie);
movieRouter.delete("/:id", validateId, deleteMovie);

export default movieRouter; 