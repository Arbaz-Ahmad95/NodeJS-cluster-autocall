import cluster from "cluster";
import os from "os";
import app from "./app";

const PORT = 3000;
const cpuCount = os.cpus().length;

if (cluster.isPrimary) {
  console.log(`Master process ${process.pid}`);

  for (let i = 0; i < cpuCount; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker) => {
    console.log(`Worker ${worker.process.pid} died`);
    cluster.fork();
  });

} else {
  app.listen(PORT, () => {
    console.log(`Worker ${process.pid} running on port ${PORT}`);
  });
}
