const mongoose=require('mongoose');
const mongoDB=()=>{
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log('db is connected')
    })
    .catch(()=>{
        console.log('db is not connected');
    })
}

module.exports=mongoDB;