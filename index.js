import express from "express";
import { buscarUfsPorId, buscarUfs, buscarUfsPorNome, buscarUfsPorSigla } from "../Servicos/servico.js";

const app = express();

// Rota para buscar todas as UFs ou por nome
app.get('/ufs', (req, res) => {
    const nomeUf = req.query.nome;
    let resultado = nomeUf ? buscarUfsPorNome(nomeUf) : buscarUfs();

    if (resultado.length > 0) {
        res.json(resultado);
    } else {
        res.status(404).json({ "erro": "Nenhuma UF encontrada!" });
    }
});

// Rota para buscar UF por ID
app.get('/ufs/id/:iduf', (req, res) => {
    const id = parseInt(req.params.iduf);

    if (isNaN(id)) {
        return res.status(400).json({ "erro": "ID inválido. O ID deve ser um número." });
    }

    const uf = buscarUfsPorId(id);

    if (uf) {
        res.json(uf);
    } else {
        res.status(404).json({ "erro": `Nenhuma UF encontrada com o ID ${id}` });
    }
});

// Rota para buscar UF por sigla
app.get('/ufs/sigla/:sigla', (req, res) => {
    const sigla = req.params.sigla.toUpperCase();
    const resultado = buscarUfsPorSigla(sigla);

    if (resultado) {
        res.json(resultado);
    } else {
        res.status(404).json({ "erro": `Nenhuma UF encontrada com a sigla ${sigla}` });
    }
});

// Inicialização do servidor
app.listen(8080, () => {
    console.log(`🚀 Servidor rodando na porta 8080 - ${new Date().toLocaleString()}`);
});
