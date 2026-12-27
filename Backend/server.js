const app = require('./src/app.js')
const connectDb = require('./src/db/db.js')

app.use(async (req, res, next) => {
    await connectDb();
    next();
});

app.listen(3000, ()=>{
    console.log("Listening at port 3000...")
})