import express from "express"
import { authRouter } from "./routers/auth.router.js";
import { testRouter } from "./routers/test.router.js";

const server = express()

server.use(express.json())

server.use((req, res, next) => {
    console.log(`incoming: url ${req.url} method: ${req.method} body: ${req.body}, path params: ${req.params}`);
    next()
})

server.use("/api/auth", authRouter)

server.use("/test", testRouter)

server.listen(4545, () => {
    console.log(`server listening`);
})