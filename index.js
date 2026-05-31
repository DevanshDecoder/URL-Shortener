const express= require("express")
const {connectToMongoDB}= require("./connect");
const urlRoute= require("./routes/url")

const app=express();
const PORT=8001;

app.use(express.json());

connectToMongoDB('mongodb://localhost:27017/short-url')
.then(()=>console.log("mongoDB connected"));

// app.get('/:shortId',urlRoute)
// app.get('/Analytics/:shortId',urlRoute)
app.use("/url",urlRoute);
app.listen(PORT,()=>console.log(`server started at PORT:${PORT}`));

