import bcrypt from 'bcrypt';
import fs from 'fs';


function createHash(password){
    const hashingString = bcrypt.hashSync(password, bcrypt.genSaltSync(10))
    console.log(password, '-->', hashingString)
    return hashingString
}

class UsersManager {
     

    static getInstance(){
        if (fs.existsSync('./bbddd.json')){ 
            this.bbdd = fs.readFileSync('./bbdd.json')
            return;
            }
        }

        this.bbdd ={data:[]}
        fs.writeFileSync('./bbdd.json', JSON.stringify({data: []})) //queremos recuperar el objeto

    }

    static crearUsuario({nombre, apellido, username, password}){
        this.bbdd.push({
             nombre,
             apellido,
             username,
            password: createHash(password)
        })

        fs.writeFileSync('./bbdd.json', JSON.stringify(this.bbdd))
    }

    
    static eliminarUsuario({username, newPassword}){
        //logica para meliminar la contraseña

        // fs.writeFileSync('./bbdd.json', JSON.stringify(this.bbdd))

    }

    static MostrarUsuarios(){
        console.log(this.bbdd)
    }

    static validarUsuario(username, password) { 
        const UserFinded = this.bbdd.find((usuario)=> usuario.username === username)

        if(!userFinded) return console.log("Error al logearse")

        const isValid = isValidPassaword(password, userFinded.password)

        if(!isValid) return console.log("No pudiste logearte")

        console.log("Te logueaste perfectamente")
     

    }
  
}

UsersManager.getInstance()



// nombre, es igual a nombre:nombre, pero si es name: nombre, tengo que poner
//password no puedo hacer lo mismo como no lo tengo creado, lo debo crear
//crear PROYECTO node..:npm init -y entro al de package.json pongo el "dev": node app.js y pongo npm install y pongo bcrypt el comando para la contraseña
// y se crea un package-lock.json y la carpeta node_modules (donde tiene lo necesario de bycript)
//hago un gitIgnore y pongo "node_modules"
//entro al package.json abajo de description hago un "type":module,