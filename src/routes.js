export const routes = [
    {
        method:'GET',
        path:'/',
        handler(req,res){
            res.end('<h1> Hello World from Node JS ! </h1>')
        }
    },
    {
        method:'POST',
        path:'/',
        async handler(req,res){
            const buffers = []
            for await(const chunk of req){
            buffers.push(Buffer.from(chunk))
            }
            req.body = JSON.parse(Buffer.concat(buffers).toString())
            res.setHeader("content-type","application/json")
            res.end(JSON.stringify(req.body))
        }

    },
]