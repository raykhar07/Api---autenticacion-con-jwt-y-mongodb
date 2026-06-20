import mongoose from 'mongoose';

const uri = 'mongodb://localhost:27017/proyecto_jwt';
const db = mongoose.connection;

mongoose.connect(uri).catch(err => console.log('Error de conexión: ', err))

db.once('open', ()=> {
    console.log('Conexión exitosa a: ', uri);
})

db.on('error', (err) => {
    console.log('Error de conexión: ', err);
})