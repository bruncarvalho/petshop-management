import express from 'express';

const app = express();

app.get('/health', (req, res) => {
   res.status(200).json({"Status": 'Ok'});
})

const PORT = process.env.PORT
app.listen(PORT, () => {
   console.log(`Servidor rodando em http://localhost:${PORT}`)
});