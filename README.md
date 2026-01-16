
This project demonstrates how Node.js, which is single-threaded by default,
can handle heavy traffic using a multi-threaded-like approach with the Cluster module.

Multiple worker processes are created to handle API requests in parallel.
An autocall script is used to automatically send requests and verify load balancing.


  How Node.js handles heavy traffic
  How load balancing works using Cluster
  How multiple workers handle requests
  How Node.js behaves like multi-threaded using processes


cluster-api/
src/
     server.ts     Cluster and server setup
     app.ts         Express API
     autocall.ts    Automatic API request script

     package.json
     tsconfig.json
     README.md


The following packages are used in this project:

  node.js
  typescript
  express
  axios
  ts-node
  @types/node
  @types/express


After cloning the repository run

bash
npm install
