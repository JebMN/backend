const SORT_KEYS = ["id", "year", "title"];

const bad = (res, message) =>
    res.status(400).json({ error: { code: "INVALID_QUERY", message } });

const isIntString = (v) =>
    typeof v === "string" && v !== "" && Number.isInteger(Number(v));

export function validateMovieQuery(req, res, next) {
    const { director, year, minYear, sortBy } = req.query;
    const filters = {};

    if (director !== undefined) {
        if (typeof director !== "string" || director.trim() === "")
            return bad(res, "director must be a single non-empty string");
        filters.director = director;
    }
    if (year !== undefined) {
        if (!isIntString(year)) return bad(res, "year must be an integer");
        filters.year = Number(year);
    }
    if (minYear !== undefined) {
        if (!isIntString(minYear)) return bad(res, "minYear must be an integer");
        filters.minYear = Number(minYear);
    }
    if (sortBy !== undefined) {
        if (typeof sortBy !== "string" || !SORT_KEYS.includes(sortBy))
            return bad(res, 'Invalid sortBy. Use "id", "year" or "title"');
        filters.sortBy = sortBy;
    }

    req.filters = filters; // not req.query: it is read-only in Express 5
    next();
}
