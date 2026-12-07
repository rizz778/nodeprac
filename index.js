import express from "express"
import dotenv from "dotenv"

// configure dotenv
dotenv.config();

// setup db connection

const app = express();

// json encoder

app.use(express.json());

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`listening on port ${PORT}`)
});

