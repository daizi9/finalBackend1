import multer from 'multer'

const storage = multer.diskStorage({
    destination: (req,file, cb) => {
        cb(null, path.json(process.cwd(), ' src', 'public', 'images') )
    }

    filename: (req, file, cb) =>{
        cb(null, file.originalname) //guarda el archivo dentro de imagen con el nombre original cargado ej:fiesrtaegresado quiero modif lo gace
    }
})

export const uploader = multer ({storage}) //es lo mismo que hacere {storage: storage}
//creamos nuestrra variable strorage de configuracion 