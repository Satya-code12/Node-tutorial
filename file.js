const fs = require("fs");

//Sync
// fs.writeFileSync('./test.txt','Radha Radha');

//Async
// fs.writeFile('./test.txt', "Radha Shyam", (err)=>{});

const result = fs.readFileSync('./contact.txt', "utf-8");
console.log(result);

//Async file reading
fs.readFile('./contact.txt', 'utf-8', (err, res)=>{
 if(err){
  console.log("Error :", err);
 }else{
  console.log("Result is: ",res);
 }
})

fs.appendFileSync('./test.txt', `Hey there what's up \n`);

// fs.cpSync('./contact.txt', './copyOfFile.txt');

fs.copyFileSync('./test.txt', './copyTwo.txt');
