"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// importar a biblioteca do Express
const express_1 = __importDefault(require("express"));
//Criar a aplicação Express
const app = (0, express_1.default)();
app.get("/", (req, res) => {
    res.send("Olá Mundo");
});
//Iniciar o servidor na porta definida na variável de ambiente
app.listen(8080, () => {
    console.log("Servidor iniciado na porta 8080: http://localhost:8080");
});
