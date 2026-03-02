import express from 'express';
import { graphqlHTTP } from 'express-graphql';
import { buildSchema } from "graphql";


//Your schema (lines 6-11 in your file) defines what data is available - like a menu at a restaurant
// Resolvers define how to get that data - like the kitchen that prepares the food

/*
When interacting with REST APIs, data is fetched from multiple endpoints. Each endpoint has a defined 
structure of the information that it returns.

In GraphQL, instead of fetching multiple endpoints that return fixed data structures, 
GraphQL APIs typically only exposes a single endpoint.

This works because the data is completely flexible, so the client decides what is needed. 
This means that the client needs to send more information to the server to express its data needs - 
this information is called a query.

*/


// Construct a schema, using GraphQL schema language
const schema = buildSchema(`
    type Query {
        hello: String
        date: String
        }`
)

// resolver
const root = {
    hello: () => {
        return 'Hello world!';
    },

    date: ()=> {
        return Math.floor(Date.now()/1000);
    }
}

// defining the server
const app = express();
app.use("/graphql", graphqlHTTP(
    {
        schema: schema,
        rootValue: root,
        graphiql: true

    }
))

app.listen(4001)
console.log("Running the server at localhost:4001/graphql")