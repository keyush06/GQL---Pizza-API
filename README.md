# GraphQL Server - Learning Project

A hands-on project for learning GraphQL fundamentals by building API servers with two different approaches: Express-GraphQL and Apollo Server.

## Project Structure

```
GraphQl Server/
├── GraphQL/
│   ├── server.js          # Basic GraphQL server using Express + express-graphql
│   ├── server_v2.js       # Advanced GraphQL server using Apollo Server (Pizza API)
│   ├── package.json
│   └── node_modules/
└── README.md
```

## Servers Overview

### Server 1: Express-GraphQL (`server.js`)

A minimal GraphQL server built with Express and `express-graphql`. Demonstrates basic schema definition, root resolvers, and the GraphiQL interface.

- **Schema**: Simple `Query` type with `hello` (String) and `date` (String) fields
- **Server Framework**: Express.js
- **GraphQL Library**: express-graphql
- **UI**: GraphiQL (built-in)
- **Port**: 4001
- **URL**: http://localhost:4001/graphql

### Server 2: Apollo Server (`server_v2.js`)

A more advanced GraphQL server built with Apollo Server. Features a Pizza shop API with relational data (Pizzas and Toppings), multiple query types, and filtered searches.

- **Schema**: Custom types (`Pizza`, `Topping`) with a `Query` type supporting multiple operations
- **Server Framework**: Apollo Server (standalone)
- **UI**: Apollo Sandbox
- **Port**: 4000
- **URL**: http://localhost:4000

#### Available Queries

| Query | Arguments | Returns | Description |
|-------|-----------|---------|-------------|
| `pizzas` | None | `[Pizza!]!` | Get all pizzas |
| `pizza` | `id: Int!` | `Pizza` | Get a single pizza by ID |
| `pizzaByTopping` | `topping: String!` | `[Pizza!]` | Filter pizzas by topping name |
| `pizzaByName` | `name: String!` | `[Pizza!]` | Search pizzas by name |

#### Example Queries

```graphql
# Get all pizzas with their toppings
{
  pizzas {
    id
    name
    price
    toppings {
      name
    }
  }
}

# Get a specific pizza by ID
{
  pizza(id: 1) {
    name
    price
  }
}

# Filter pizzas by topping
{
  pizzaByTopping(topping: "Pepperoni") {
    name
    price
  }
}

# Using aliases to run the same query with different arguments
{
  meat: pizzaByTopping(topping: "Bacon") {
    name
  }
  veggie: pizzaByTopping(topping: "Mushrooms") {
    name
  }
}
```

## Tech Stack

- **Node.js** - Runtime
- **Express.js** - Web framework (server.js)
- **express-graphql** - GraphQL HTTP middleware (server.js)
- **Apollo Server** - GraphQL server library (server_v2.js)
- **GraphQL** - Query language

## Getting Started

### Prerequisites

- Node.js (v18+)

### Installation

```bash
cd "GraphQl Server/GraphQL"
npm install
```

### Running the Servers

```bash
# Run the Express-GraphQL server (GraphiQL UI)
node server.js
# Open http://localhost:4001/graphql

# Run the Apollo Server (Apollo Sandbox UI)
node server_v2.js
# Open http://localhost:4000
```

## Key Concepts Covered

- **Schema / typeDefs**: Defines what data is available (the contract)
- **Resolvers**: Functions that fetch the actual data for each field
- **Query Type**: Entry points for read operations
- **Scalar Types**: String, Int, Float, Boolean, ID
- **Non-null (`!`)**: Guarantees a field will never return null
- **Arguments**: Parameters passed to queries for filtering/finding
- **Aliases**: Renaming query results when calling the same query multiple times
- **GraphiQL / Apollo Sandbox**: Built-in UIs for testing queries interactively
