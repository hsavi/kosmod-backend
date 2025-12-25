const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

let overlays = [];

app.post("/overlay", (req, res) => {
    const { player, type } = req.body;

    overlays.push({
        player,
        type,
        time: Date.now()
    });

    overlays = overlays.filter(o => Date.now() - o.time < 5000);

    res.json({ ok: true });
});

app.get("/overlay", (req, res) => {
    res.json(overlays);
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Kosmod backend running");
});
