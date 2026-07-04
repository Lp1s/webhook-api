const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Webhook funcionando correctamente 🚀");
});

// Verificación del webhook (Meta)
app.get("/webhook", (req, res) => {
    const VERIFY_TOKEN = "MiTokenSeguro123";

    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
        console.log("Webhook verificado");
        return res.status(200).send(challenge);
    }

    res.sendStatus(403);
});

// Recepción de mensajes
app.post("/webhook", (req, res) => {

    console.log("Mensaje recibido:");
    console.log(JSON.stringify(req.body, null, 2));

    // Aquí después guardaremos el mensaje en Firestore

    res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor iniciado en el puerto ${PORT}`);
});