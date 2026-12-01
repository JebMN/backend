export const validateMovie = (partial = false) => (req, res, next) => {
    const body = req.body ?? {}; // Express 5: req.body is undefined if no body was sent
    const errors = [];
    const maxYear = new Date().getFullYear();

    if (!partial && body.title === undefined)
        errors.push("title is required");
    if (body.title !== undefined &&
        (typeof body.title !== "string" || body.title.trim() === ""))
        errors.push("title must be a non-empty string");

    if (!partial && body.director === undefined)
        errors.push("director is required");
    if (body.director !== undefined &&
        (typeof body.director !== "string" || body.director.trim() === ""))
        errors.push("director must be a non-empty string");

    if (!partial && body.year === undefined)
        errors.push("year is required");
    if (body.year !== undefined &&
        (!Number.isInteger(body.year) || body.year < 1888 || body.year > maxYear))
        errors.push(`year must be an integer between 1888 and ${maxYear}`);

    if (partial && !["title", "director", "year"].some((f) => body[f] !== undefined))
        errors.push("provide at least one field: title, director or year");

    if (errors.length > 0) {
        return res.status(400).json({
            error: {
                code: "VALIDATION_ERROR",
                message: "Movie data is invalid",
                details: errors
            }
        });
    }

    next();
};