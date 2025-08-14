// importar a biblioteca do Express
import express, {Response, Request} from "express"

//Criar a aplicação Express
const app = express()

app.get("/",(req:Request, res:Response)=>{
    res.send("Olá Mundo")
})

//Iniciar o servidor na porta definida na variável de ambiente
app.listen(8080, () => {
    console.log("Servidor iniciado na porta 8080: http://localhost:8080")
})