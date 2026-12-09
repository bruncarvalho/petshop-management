import express from 'express';

const app = express()

app.get('/health', (req, res) => {
   res.status(200).json({mensagem: 'Ok'})
})

app.listen(3000, () => {
   console.log('Servidor rodando na porta 3000')
});

console.log('Fim do arquivo')