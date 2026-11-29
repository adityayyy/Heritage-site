import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static("."));

app.get("/", (_req, res) => res.redirect("/go-heritage.html"));

app.listen(3000, () => {

    console.log(
        "Server running on port 3000"
    );

});
