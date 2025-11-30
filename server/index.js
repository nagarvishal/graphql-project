

const express = require("express");
const {ApolloServer} = require("@apollo/server");
const {expressMiddleware} = require("@apollo/server/express4");
const cors = require("cors");
const typeDefs = require("./graphql/typedef");
const resolvers = require("./graphql/resolvers");
const edatabase = require("./database/employee.data");
const JWT_SECRET = "sklfhslfjosieoislfslfj";
const jwt = require("jsonwebtoken");



async function startServer(){

    const app = express();
    
    const server = new ApolloServer({ typeDefs, resolvers });
    await server.start();

    app.use(cors());
    app.use(express.json()); 

    app.use("/graphql", expressMiddleware(server, {
        context : async ({ req }) => {
            const operationName = req.body.operationName;
            
            if (operationName === "Login") {
                return {};
            }

            const authHeader = req.headers.authorization || "";
            console.log("authHeader",authHeader);
            if (authHeader.startsWith("Bearer ")) {
                const token = authHeader.split(" ")[1];
                try {
                    const decoded = jwt.verify(token, JWT_SECRET);
                    console.log("decoded=>",decoded);
                    console.log("edatabase.employees",edatabase.employees);
                    const employee = edatabase.employees.find((u) => u.id == decoded.id);
                    if(employee){
                        return {...employee};
                    }
                    else{
                        throw new Error("Token User is Not present in database");
                    }

                }catch(err){
                     throw new Error("Invalid or expired token");
                }
            }
            return {};
        }
    }));
        app.listen(8000, () => {
        console.log("server started at port 8000");
    });

}

startServer();