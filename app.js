// loading libraries
const express = require("express")  // Express web framework
const cors = require("cors");       // Middleware for enabling CORS
const Pool = require("pg").Pool;    // PostgreSQL connection pool
const url = require('url');         // URL parsing library

require('dotenv').config()          // Load environment variables from .env file


// Database connection configuration
const params = url.parse(process.env.DATABASE_URL); // Parse the database URL from environment variables
const auth = params.auth.split(':');                // Split the auth part into username and password
const config = {                                    // Database connection configuration object
    user: auth[0],
    password: auth[1],
    host: params.hostname,
    port: params.port,
    database: params.pathname.split('/')[1],
    ssl: true
}

const pool = new Pool(config)                       // Create a new PostgreSQL connection pool

const app = express();                              // Initialize Express application
app.use(cors())                                     // Enable CORS for all routes
app.use(express.json())                             // Middleware to parse JSON request bodies

const port = process.env.PORT || 3000;              // Define the port to run the server on

app.get("/", async (req, res) => {                  // Root endpoint
    try{
        res.json({
            status: "success", 
            message: "Welcome. \n \
            Go to /api/gettime to get the current time from the database."
        })
    }catch(err){
        console.error(err.message)
        res.json({status: "error"})
    }
})

// to get current time from the database
// also a test to check if the database connection is working
app.get("/api/gettime", async (req, res) => {
    try{
        const result = await pool.query("SELECT NOW()", []);
        res.json({status: "success", time: result.rows[0].now})
    }catch (error){
        console.log(error.message);
        res.json({status: "error", message: error.message})
    }
})

// Start the server and listen on the specified port
app.listen(port, () => {
    console.log("Server has started on port: " + port)
})
