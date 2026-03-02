// import apollo server
const apollo = require('apollo-server');
const { ApolloServer, gql } = apollo;

// database records for pizza

const toppings = [
    {id: 1, name: "Pepperoni"},
    {id: 2, name: "Mushrooms"},
    {id: 3, name: "Onions"},
    {id: 4, name: "Sausage"},
    {id: 5, name: "Bacon"},
    {id: 6, name: "Extra cheese"}
]

const pizza = [
    {id: 1, name: "Pepperoni", price: 10, toppings: [toppings[0]]},
    {id: 2, name: "Veggie", price: 12, toppings: [toppings[1], toppings[2]]},
    {id: 3, name: "Meat Lovers", price: 15, toppings: [toppings[0], toppings[3], toppings[4]]},
    {id: 4, name: "Detroit Pizza", price: 18, toppings: [toppings[0], toppings[1], toppings[3], toppings[4]]},
    {id: 5, name: "St. Louis Pizza", price: 20, toppings: [toppings[2], toppings[3], toppings[4], toppings[5]]},

]


// define the server 
const server = new ApolloServer({
    typeDefs: gql`
        # schema type
        type Topping {
            id: ID!
            name: String!
        }

        type Pizza {
            id: Int!
            name: String!
            price: Int!
            toppings: [Topping!]!
        }

        type Query {
        pizzas: [Pizza!]!
        pizza(id: Int!): Pizza
        pizzaByTopping(topping: String!): [Pizza!]
        pizzaByName(name: String!): [Pizza!]
}
    `,

    resolvers: {
        Query: {
            pizzas: ()=> {
                return pizza;
            },

            pizza: (_, {id}) => {
                return pizza.find(x => x.id === id)
            },

            pizzaByTopping: (_, {topping}) => {
                return pizza.filter(
                    x => x.toppings.some(t=>t.name===topping)
                )
            }
        }
    }
        
});
    

// Start server
server.listen({port: 4000}).then(({url}) => 
{
    console.log("The server is running at ${url}");
});

// server.listen({ port: 4002 }).then(({ url }) => {
//     console.log(`Server running at ${url}`);
// });