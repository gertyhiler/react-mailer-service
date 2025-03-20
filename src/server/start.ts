import app from "./index";
// This file is only used to start the server
// Importing the server from index.ts and starting it
// This allows index.ts to be used as a module in other parts of the application

// We explicitly start the server
const PORT = Number(process.env.PORT || 5424);

app
  .listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(
      `OpenAPI documentation is available at http://localhost:${PORT}/api/v1/docs`
    );
  })
  .on("error", (err) => {
    console.error("Server startup error:", err);
    if (err instanceof Error) {
      console.error(err.stack);
    }
  });
