import { toGraphQLTypeDefs } from "@neo4j/introspector";
import neo4j from "neo4j-driver";
import 'dotenv/config';

const driver = neo4j.driver(
    "neo4j://localhost:7687",
    neo4j.auth.basic(process.env.NEO4J_USERNAME, process.env.NEO4J_PASSWORD)
);

async function testIntrospection() {
    const sessionFactory = () => driver.session({ defaultAccessMode: neo4j.session.READ });
    try {
        const typeDefs = await toGraphQLTypeDefs(sessionFactory);
        console.log(typeDefs, typeof(typeDefs))
        if (typeDefs) {
            console.log("Generated typeDefs:", typeDefs);
        } else {
            console.error("No typeDefs generated. Check your schema.");
        }
    } catch (error) {
        console.error("Introspection failed:", error);
    } finally {
        await driver.close();
    }
}

testIntrospection();

// import neo4j from "neo4j-driver";
// import 'dotenv/config';

// const driver = neo4j.driver(
//     "neo4j://localhost:7687",
//     neo4j.auth.basic(process.env.NEO4J_USERNAME, process.env.NEO4J_PASSWORD)
// );

// async function testConnection() {
//     const session = driver.session();
//     try {
//         const result = await session.run("RETURN 1");
//         console.log("Connection successful:", result.records[0]);
//     } catch (error) {
//         console.error("Connection failed:", error);
//     } finally {
//         await session.close();
//         await driver.close();
//     }
// }

// testConnection();
