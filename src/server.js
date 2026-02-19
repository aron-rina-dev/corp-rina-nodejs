import http from "node:http"
import { routes } from "./routes.js"


const app = http.createServer(async(req,res)=>{
    const {method,url} = req
    const route = routes.find((element)=>{
        return (element.method == method && element.path==url)
    })
    

    if(route){
        route.handler(req,res)
    }else{
        res.writeHead(404).end()
    }

    

})

app.listen(3334)