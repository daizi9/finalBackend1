//1. entro a package json y agrego "dev:callbacks: "node filesCallbacks.js"
import fs from 'node:fs'

fs.writeFile('./callbacks.txt', 'ersto es creado con los callbacks de fs', (error) =>{
    if(error) return console.log("error al crear el archivo") //para ver si hay un error

    fs.readFile('./callbacks.txt', 'utf-8',(error, resultado) => {
        if(error) return console.log('error al leer el archivo') //aca si encontramos un error sino console.log
            console.log(resultado)

        fs.appendFile('./callbacks.txt', 'agregado desde callback appenfinel', (error) =>{
            if(error) return console.log("error al agregar contenido al archivo")
            })

            fs.appendFile('./callbacks.txt', 'utf-8', (err, data) =>{
                if(err) return console.log('Error al leer el archivo')
                    console.log(data)
                })


    })
        
})