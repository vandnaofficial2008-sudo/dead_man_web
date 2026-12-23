const app = require('./src/app.js')
const connectDb = require('./src/db/db.js')

connectDb()

app.listen(3000, "0.0.0.0", ()=>{
    console.log("Listening at port 3000...")
})