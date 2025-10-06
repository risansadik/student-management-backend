import express from 'express';
import { connectDB } from './utils/db.ts';
import router from './routes/student.routes.ts';

const app = express();
app.use(express.json());

// app.get('/',(req,res) => {
//     res.send(`hello maaan`);
// })

connectDB();

app.use('/students',router);


app.listen(4000,() => {
    console.log(`Server running`)
})

