// This file is used to start the server from the root of the project
console.log("Starting server...");

// Register ts-node for TypeScript support
require("ts-node/register");

// Import and start the server
require("./src/server/start.ts");
