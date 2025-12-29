import { Router } from "express"

export const authRouter = Router()


authRouter.post("/register", (req, res) => {
    const { username, password } = req.body
    if (!(username || password)) {
        res.status(400).json({ msg: "missining username or password values" }).end()
        return
    }
})
