const MAX_PG_INT = 2147483647; 

export function validateId(req, res, next) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1 || id > MAX_PG_INT) {
        return res.status(400).json({
            error: { code: "INVALID_ID", message: "Movie id must be a positive integer" }
        });
    }

    req.movieId = id; 
    next();
}
