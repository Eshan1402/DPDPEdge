import { createApp } from "./app.js";
import { connectDb } from "./config/db.js";

// API_PORT wins in dev, where PORT may belong to the Vite dev server; hosts like Render/Railway set PORT in production
const port = Number(process.env.API_PORT || process.env.PORT) || 5050;

await connectDb(process.env.MONGODB_URI);
createApp().listen(port, () => console.log(`API listening on http://localhost:${port}`));
