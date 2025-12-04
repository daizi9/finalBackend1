import express from 'express'
import {v4 as uuidv4} from 'uuid'
//import UseRoute from './routes/user.route.js'
import PetsRoute from './routes/pets.route.js'
import viewRoutes from './routes/view.route.js'
import handlebars from 'express-handlebars'

const app = express ()



app.use(express.json()) //vamos a soportar poder recibir json en las peticiones

//array de productos
const productos = [
  { id: 'dfsgdsgdsgdsgd', descripcion: 'Laptop HP 15 pulgadas', stock: 5, precio: 599.99, esDescuento: true },
  { id: 'dsfgsdgsdgsdg', descripcion: 'Mouse inalámbrico Logitech', stock: 25, precio: 29.99, esDescuento: false },
  { id: 'dsfsgcvvsfd', descripcion: 'Teclado mecánico RGB', stock: 12, precio: 89.99, esDescuento: true },
  { id: 'dfgvfdvbdsgd', descripcion: 'Monitor LG 24 pulgadas', stock: 8, precio: 199.99, esDescuento: false },
  { id: 'dsgvbfcdedges', descripcion: 'Auriculares Sony WH-1000XM4', stock: 3, precio: 349.99, esDescuento: true },
  { id: 'fdvdgredsfwsd', descripcion: 'Webcam HD 1080p', stock: 15, precio: 59.99, esDescuento: false },
  { id: 'dfsdve', descripcion: 'SSD Samsung 500GB', stock: 20, precio: 69.99, esDescuento: true },
  { id: 'dfvsdsrewrr', descripcion: 'Memoria RAM DDR4 8GB', stock: 30, precio: 39.99, esDescuento: false },
  { id: 'vfdvsdds', descripcion: 'Fuente de poder 650W', stock: 10, precio: 79.99, esDescuento: true },
  { id: 'vdfdswwee', descripcion: 'Refrigerante para CPU', stock: 18, precio: 44.99, esDescuento: false }
];

//http://miapi.con/
app.get('/', (req, res)=>{

    res.send('Hola esto es una repsuesta /')
})
//http://miapi.con/perfiil
app.get('/perfil', (req, res)=>{

    res.send('Hola esto es perfil /')
})
//verificar el ID del usuario: //https//localhost:8080/perfil/1
app.get('/perfil/:id' , (req, res)=> {
    const idUser =  req.params.id
    res.send('Consultaste elk perfil del usuario con ID:' + idUser)
})

app.post('/product', (req, rest)=>{
    const newProduct = req.body
    //guardar producto

    productos.push(newProduct)


    res.json({payload: productos})
})

//endpoint que devuelve la lista de productos
app.get('/product', (req, res)=>{
    res.status(200).json({ payload: productos})
})
//endpoint que devcuelve informacion de un producto especifico
app.get('/product/:productId', (req, res)=> {
    const productId = req.params.productId
    
    //busqueda

   const productoFinded =productos.find( prod => prod.id ===productId)
   if(!productoFinded) { return res.status(404).json({payload: null, message: "not found"} ) }

   res.status(200).json({payload:productoFinded})
})



//res.json(payload : productoFinded)


//TRABAJO 5
//si le especifica a use el primer parametro, la aplicara siempre a la misma
app.use('/api/users', UseRouter)
app.use('/api/pets', PetsRoute)
app.use('/'. viewRoutes)


//si al use no le especifico la ruta como primer parametro, lo tomara en '/'
//como quiero disponibilizar cosas en el cliente(navegador)
app.use(express.static(path.join(process.cwd(), 'src', 'public'))) //esto es igual a: c:/users/escritorio/dekstop/proyecto final backend1/src/public

console.log(path.join(process.cwd(), 'src', 'public'))

//configurar el handlebars 1er paso
app.engine('handlebars', handlebars.engine()) //defino a express que va a usar el motor de plantilla con la extension handlebars
app.set('views', path.join(process.cwd(), 'src','views'))
app.set('view engine', 'handlebars')
//2.paso hacemos el import de handlebars


//clase 6: socket.io
import {Server} from socket.io
const serverHttp =app.listen (8080, ()=>{
    console.log("server on")
})

const serverSocket = new Server (serverHttp)

serverSocket.on('connection', (socket) =>{
    console.log('nuevo cliente conectado')
})