import fs, { existsSync } from 'fs'

fs.writeFileSync('./ejemplo.txt', 'Buenas noches coder')

//otros metodos para saber si existe el documento
if(fs,existsSync('./ejemplo.txt')){
    console.log('existe el archivo')

    const contenido = fs.readFileSync('./ejemplo.txt', 'utf-8')

    console.log(contenido)

    fs.appendFileSync('./ejemplo.txt', 'conteniudo esxtra agregado if')

    const contenidoAgregado = fs.readFileSync('/ejemplo.txt', 'utf-8')
    console.log(contenidoAgregado)

    fs.unlinkSync('./ejemplo.txt') //elimina el archivo de ejemplot.xt


}