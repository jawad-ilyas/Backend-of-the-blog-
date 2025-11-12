import { app } from "./src/app.js";
import dotenv from "dotenv"
import ConnectDb from "./src/db/index.js";

dotenv.config()



ConnectDb()
    .then(() => {
        app.listen(3000, () => {
            console.log("app is listeing on the port", 3000);

        })
    })
    .catch()
