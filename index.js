import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import { logger } from "./middlewares/logger.js";
import { authMiddleware } from "./middlewares/authenticat.js";
import { errorHandler } from "./middlewares/errorHandler.js";
// configure dotenv
dotenv.config();

// setup db connection

const app = express();

// cors enabler

app.use(cors())
// json encoder

// basically a middleware for parsing json request body
app.use(express.json());

// middlewares are executed during request, response cycle
// next() gives controller to next middleware or route handler
// middleware order matters alot
// first json parser
// then logger that logs the request
// then routes then error handler 



//route parameters
// /users/123
// /users?limit=10

// GLOBAL MIDDLEWARE
// app.use((req, res, next) => {
//     console.log("Request logged");
//     next();
// });

// route level middleware

app.get("/testing/:id", authMiddleware, (req, res) => {
    const id = req.params.id;
    console.log(`Request endpoint ${id}`);
    res.status(200).json({
        id: id
    });
})

// Health endpoint
app.get("/health", (req, res) => {
    console.log("Server is healthy");
    res.status(200).json({
        health: "healthy"
    });
})

app.use(errorHandler);
const PORT = process.env.PORT;


app.listen(PORT, () => {
    console.log(`listening on port ${PORT}`)
});


