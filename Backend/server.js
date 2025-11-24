import app from "./app.js";
import dotenv from "dotenv";

dotenv.config({ path: "Backend/config/config.env" });

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server is Running on PORT : ${port}`);
});
