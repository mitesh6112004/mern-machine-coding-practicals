import connectDB from "./src/config/db.js";
import app from "./src/app/app.js";
import config from "./src/config/config.js";

await connectDB();

const PORT = config.PORT || 5000; 

app.listen(PORT, () => {
    console.log("Server is running at PORT", PORT);
    
})