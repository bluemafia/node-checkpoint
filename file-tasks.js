const fs = require("fs");

fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) throw err;
  console.log("welcome.txt has been created!");
});

fs.readFile("hello.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log("Data from hello.txt:", data);
});
