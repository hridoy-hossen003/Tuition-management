import { prisma } from "../lib/prisma"
import app from "./app"
import config from "./config"

const port = config.port;
const main = async () => {
    try {
     await   prisma.$connect()
      app.listen(port, () =>
        console.log(`server is running form http://localhost:${port} `),
      );
    } catch (error) {
         console.log("error is happening on server.ts", error);
         await prisma.$disconnect(); //disconnecting prisma
         process.exit(1);
    }
}

main()