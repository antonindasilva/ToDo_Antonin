import express from "express"
import dotenv from "dotenv"
import { createClient } from "@supabase/supabase-js"
const app = express()
const port = 3000



//lit le fichier .env
dotenv.config()

// on utilise le moteru de template ejs
app.set("view engine","ejs");


//mes assets et mon style sont dans le dossier public
app.use(express.static("public"))

//permet de lire les données envoyé par le formulaire
app.use(express.urlencoded({extended:true}))


//base de donnée
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)


app.get('/', async (req,res)=>{

    const { data, error } = await supabase
        .from('Todo Antonin')
        .select('*')


    res.send(data)
})

app.get('/', (req, res) => {

    const user = {
        nom: "Da Silva",
        prenom:"Antonin"
    }
  res.render("home.ejs", {"user":user})
})


// Route qui affiche le formulaire pour créer une tache
app.get("/ajouter", (req,res)=>{
    res.render("ajouter.ejs")
})

// Route qui reçois les données de formulaire
app.post("/ajouter", async(req,res)=>{

    await supabase.from("Todo Antonin"). insert(req,body)
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})