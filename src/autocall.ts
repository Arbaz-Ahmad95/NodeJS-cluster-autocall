import axios from "axios";

const URL = "http://localhost:3000/api/test";

console.log("Autocall started");

setInterval(async () => {
 
  for (let i = 0; i < 5; i++) {
    axios.get(URL).then(res => {
      console.log("PID:", res.data.pid);
    });
  }
}, 1000);
