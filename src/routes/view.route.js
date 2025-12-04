import { Router} from 'express';

const route = Router();

route.get('/perfil', (req,res)=>{

    res.render('perfil',{
        name: 'Juan',

    } )
      //primer param define la vista index.handlebars
      //seg info o data que recibe la vista un objeto

})
route.get('/socket',(req,res)=>{
    res.render('chat', {})
})

export default route;