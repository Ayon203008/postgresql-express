import express, { Request, Response } from "express"
import {Pool} from "pg"

const app = express()
const port = 3000
app.use(express.json()) // this is the middleware to post data


//Db
const pool = new Pool({
    connectionString:`postgresql://neondb_owner:npg_vokRD6TjUc2O@ep-orange-meadow-ahwkojry-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require`
})



const initDB = async()=>{
    await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            emial VARCHAR(100) UNIQUE NOT NULL,
            age INT,
            phoneNumber VARCHAR(20),
            address TEXT,
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            )
        `)
}

initDB()
// app.use(express.urlencoded())

app.get('/', (req:Request, res:Response) => {
  res.send('Hello World!')
})

app.post("/",(req:Request,res:Response)=>{
    console.log(req.body)
    res.status(201).json({
        success:true,
        message:"API is working perfectly"
    })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
