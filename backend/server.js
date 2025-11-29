const express = require('express')
const app = express()
const mongoose = require('mongoose')
const userRoutes = require('./routes/user_routs')
const portfolioRoutes = require('./routes/portfolio_routs')
const portfolioTemplateRouts = require('./routes/portfolio_temp_routs')
const cors = require('cors');

app.use(cors());
app.use(express.json({ limit: '10mb' })); // Increase limit if needed
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

mongoose.connect('mongodb://localhost:27017/FolioFrame',{
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(()=>{
    console.log("Database connected")
}).catch((err)=>{
    console.log(err)
})

app.use('/api/users',userRoutes);
app.use('/api/portfolio',portfolioRoutes)
app.use('/api/portfolioTemplate', portfolioTemplateRouts);


app.get('/',(req,res)=>{
    res.send("Hello world")
})

const port = 3000;

app.listen(port,()=>{
    console.log("Server listening to port "+port);
})



