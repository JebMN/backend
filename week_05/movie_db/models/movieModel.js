import pool from "../db.js";

const MOVIE_COLUMNS = "id, title, director, release_year AS year";

// The client never supplies SQL text, only keys that are looked up here
const allowedFields = {
    title: "title",
    director: "director",
    year: "release_year"
};

const allowedSorts = {
    id: "id",
    year: "release_year",
    title: "title"
};

export async function findAll({ director, year, minYear, sortBy } = {}) {
    const conditions = [];
    const values = [];

    if (director !== undefined) {
        values.push(director);
        conditions.push(`LOWER(director) = LOWER($${values.length})`);
    }
    if (year !== undefined) {
        values.push(year);
        conditions.push(`release_year = $${values.length}`);
    }
    if (minYear !== undefined) {
        values.push(minYear);
        conditions.push(`release_year >= $${values.length}`);
    }

    const orderBy = Object.hasOwn(allowedSorts, sortBy)
        ? allowedSorts[sortBy]
        : allowedSorts.id;
    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    const { rows } = await pool.query(
        `SELECT ${MOVIE_COLUMNS}
         FROM movies
         ${where}
         ORDER BY ${orderBy}, id`,
        values
    );
    return rows;
}

export async function findById(id) {
    const { rows } = await pool.query(
        `SELECT ${MOVIE_COLUMNS} FROM movies WHERE id = $1`,
        [id]
    );
    return rows[0] ?? null; 
}

export async function insert({ title, director, year }) {
    const { rows } = await pool.query(
        `INSERT INTO movies (title, director, release_year)
         VALUES ($1, $2, $3)
         RETURNING ${MOVIE_COLUMNS}`,
        [title, director, year]
    );
    return rows[0];
}

export async function replace(id, { title, director, year }) {
    const { rows } = await pool.query(
        `UPDATE movies
         SET title = $1, director = $2, release_year = $3
         WHERE id = $4
         RETURNING ${MOVIE_COLUMNS}`,
        [title, director, year, id]
    );
    return rows[0] ?? null;
}

export async function update(id, data) {
    const setClauses = [];
    const values = [];

    for (const [field, column] of Object.entries(allowedFields)) {
        if (data[field] !== undefined) {
            values.push(data[field]);
            setClauses.push(`${column} = $${values.length}`);
        }
    }

    values.push(id); 
    const { rows } = await pool.query(
        `UPDATE movies
         SET ${setClauses.join(", ")}
         WHERE id = $${values.length}
         RETURNING ${MOVIE_COLUMNS}`,
        values
    );
    return rows[0] ?? null;
}

export async function remove(id) {
    const { rowCount } = await pool.query(
        "DELETE FROM movies WHERE id = $1",
        [id]
    );
    return rowCount > 0; 
}