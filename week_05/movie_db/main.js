import "dotenv/config";
import express from "express";
import morgan from "morgan";
import pool from "./db.js";
import movieRouter from "./routes/movies.js";
import {routerNotFound, serverError } from "./middleware/errorHandlers.js"
//crete a server using express
const app = express();
const PORT = 3000;

//JSON parsing middleware +set up morgan
app.use(express.json());
app.use(morgan('dev'));

app.use(express.json());
app.use('/movies', movieRouter)

app.get("/health/database", async (req, res, next) => {
    try {
        const result = await pool.query(
            "SELECT NOW() AS database_time"
        );
        res.json({
            status: "ok",
            databaseTime: result.rows[0].database_time
        });
    } catch (error) {
        next(error);
    }
});

app.use(routerNotFound);
app.use(serverError);

async function startServer() {
    try {
        const result = await pool.query(
            "SELECT NOW () AS database_time"
        );
        console.log("Connected: ", result.rows[0].database_time)
        app.listen(PORT, () => {
            console.log("Server listening at port 3000")
        });
    }
    catch(error){
        console.error("DB connection failed", error.message);
        process.exit(1);
    }
}

startServer();
