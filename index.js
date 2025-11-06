const { MongoClient, ServerApiVersion } = require('mongodb');
const express = require('express')
const cors = require('cors');
const app = express()
const port = process.env.PORT || 3000 ;

app.use(cors ())
app.use(express.json());


const uri = "mongodb+srv://simpleDbUser:jRM3JeyNSAMhFCNi@cluster1.h19g7bt.mongodb.net/?appName=Cluster1";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get('/', (req, res) => {
  res.send('Simple Crud Server is running')
})

async function run() {
  try {
   
    await client.connect()
    
    await client.db('admin').command({ ping: 1 })
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  }
   finally {
   
    
  }
}
run().catch(console.dir);


app.listen(port, () => {
  console.log(`Simple Crud Server is running on port ${port}`)
})