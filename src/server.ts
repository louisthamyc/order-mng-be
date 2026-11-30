import "dotenv/config";
import app from "./app";

const port = Number(process.env.PORT);

app.listen(port, "0.0.0.0", () => {
    console.log(`server is running on port ${port}`)
})