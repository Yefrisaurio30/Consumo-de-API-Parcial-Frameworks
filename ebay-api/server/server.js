const express = require("express");
const { getJson } = require("serpapi");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());

app.get("/buscar", async (req, res) => {
    try {
        const response = await getJson({
            engine: "ebay",
            _nkw: req.query.q,
            api_key: process.env.API_KEY
        });
        res.json(response.organic_results);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error consultando SerpApi eBay" });
    }
});

app.listen(3000, () => {
    console.log("Servidor eBay corriendo en http://localhost:3000");
});