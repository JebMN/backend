export function routerNotFound(req, res) {
    res.status(404).json({
        error: { code: "ROUTE_NOT_FOUND", message: "The requested route was not found" }
    });
}

export function serverError(err, req, res, next) {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            error: { code: "INVALID_JSON", message: "Request body is not valid JSON" }
        });
    }

    console.error(err);
    res.status(500).json({
        error: { code: "INTERNAL_SERVER_ERROR", message: "An unexpected server error occurred" }
    });
}
