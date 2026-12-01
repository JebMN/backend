export const validateMovie = (schema) => (req, res, next) => {
    // Express 5: req.body is undefined when no body was sent
    const { error, value } = schema.validate(req.body ?? {}, {
        abortEarly: false   // 3. collect ALL errors, not just the first
    });

    // 4. fail with 400
    if (error) {
        return res.status(400).json({
            error: {
                code: "VALIDATION_ERROR",
                message: "Movie data is invalid",
                details: error.details.map((d) => d.message)
            }
        });
    }

    req.body = value;   // 5. store the cleaned, normalized copy (trimmed strings, converted numbers)
    next();             // 6. continue to the controller
};