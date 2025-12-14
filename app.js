const { log, error } = require('console');
const fs = require('fs');

// // question 1.1
// function getUserName(callback1){
//     setTimeout(()=>{
//         let userName = "Moshe";
//         callback1(userName);
//     }, 1000);
// };
// getUserName((name)=>{console.log(`user name is ${name}`)})

// // qustion 1.2
// function loadScore(callback2){
//     setTimeout(()=>{
//         let score = 85;
//         callback2(score);
//     }, 1500);
// };
// loadScore((x)=>{console.log(`loaded score: ${x}`)});
// console.log("End of script");

// // qusetion 1.3
// function checkLogin(callback3){
//     setTimeout(()=>{
//         let isLoggedIn = true;
//         callback3(isLoggedIn);
//     }, 2000);
// };
// checkLogin((logg)=>{
//     if (logg){
//         console.log("User is logged in");
//     } else {
//         console.log("user is not logged in");
//     }
// })

// // quetion 1.4
// function getProductPrice(productId, callback4){
//     setTimeout(()=>{
//         let price = 99.9;
//         callback4(price);
//     }, 1200);
// };
// getProductPrice(123, ()=> {console.log("Price for product 123 is: 99.9")});
// console.log("Requesting product price...");

// // question 1.5
// function loadConfig(callback5){
//     setTimeout(()=>{
//         let config = {env: "dev", debug: true};
//         callback5(config);
//     }, 500);
// };
// loadConfig((z)=> {console.log("Config loaded: " + z)});

// // question 1.6
// function addAsync(a, b, callback6){
//     setTimeout(()=>{
//     }, 1000)
//     let sum = a + b;
//     callback6(sum);
// };
// addAsync(5, 7, (x=> {console.log(`Sum is ${x}`)}))

// // qusetion 1.7
// function getFirstAsync(array, callback){
//     setTimeout(()=>{

//     }, 700);
//     const element = array[0];
//     callback(element);
// };
// getFirstAsync(["a", "b", "c"], (x)=>{console.log(`First: ${x}`)});

// // question 1.8
// function isEvenAsync(number, callback8){
//     setTimeout(()=>{
//         let isEven = ""
//         if (number % 2 === 0){
//             isEven = true
//         } else {
//             isEven = false
//         };
//         callback8(isEven);
//     }, 800);
// };
// isEvenAsync(4,(num)=> {console.log(`${num}, is even number`)});
// isEvenAsync(5,(num)=> {console.log(`${num}, is not even number`)});

// // question 1.9
// function downloadFile(url, callback9){
//     setTimeout(()=>{
//         console.log(`Downloading from: ${url}`);
//         callback9("Download finished");
//     }, 1500);
// };
// downloadFile("http://example.com/file", (x)=> console.log(x));

// // question 1.10
// function doubleAsync(value, callback10){
//     setTimeout(()=>{
//         let result = value * 2
//         callback10(result);
//     }, 300);
// };
// doubleAsync(10, (x)=> {console.log(`result is: ${x}`)});





// // question 2.1
// function writeFile(text, callback2_1){
//     callback2_1(text)
// };
// writeFile("Hello from async writeFile", (x)=> {
//     fs.writeFile('note.txt', x, 'utf8', (err) => {
//     if (err) {
//         console.error('Error writing file:', err);
//         return;
//     };
//     console.log('File written successfully!');
//     });
// });

// // question 2.2
// function readFile(url, callback2_2){
//     callback2_2(url)
// };
// readFile("note.txt", (x)=> {
//     fs.readFile(x, 'utf8', (err, data) => {
//     if (err) {
//         console.error('Error reading file:', err);
//         return;
//     }
//     console.log("Content:", data)
//     });
// })

// // question 2.3
// fs.appendFile("note.txt", "\nNew line added", (err)=> {
//     if (err) {
//         console.error('Error reading file:', err);
//         return;
//     }
//     console.log("Line appended");
// });

// // qestion 2.4
// fs.mkdir("logs", (err)=> {
//     if (err) {
//         console.error('Error reading file:', err);
//         return;
//     }
//     console.log("Directory 'logs' created");
// });

// // question 2.5
// fs.writeFile("logs/log.txt", "First log line", (err)=>{
//     if (err) {
//         console.error('Error creating log file:', err);
//         return;
//     }
//     console.log("Log file created");
// });

// // question 2.6
// fs.readdir("logs", (err, data)=>{
//     if (err) {
//         console.error('Error read dir:', err);
//         return;
//     }
//     console.log("Files in logs:", data);
// });

// // question 2.7
// fs.stat("note.txt", (err, stats)=>{
//     if (err) {
//         console.error('Error getting stats:', err);
//         return;
//     }
//     console.log("Is file: " + stats.isFile());
//     console.log("Size: " + stats.size);
// });

// // question 2.8
// fs.unlink("logs/log.txt", (err)=>{
//     if (err) {
//         console.error('Error:', err);
//         return;
//     }
//     console.log("log.txt deleted");
// });

// // question 2.9
// fs.writeFile("note.txt", "New content here", (err)=>{
//     if (err) {
//         console.error('Error creating log file:', err);
//         return;
//     }
//     console.log("note.txt overwritten");
// });

// // qestion 2.10
// fs.mkdir("data", (err)=> {
//     if (err) {
//         console.error('Error reading file:', err);
//         return;
//     }
//     console.log("Directory 'data' created");
//     fs.writeFile("data/info.txt", "Some info", (err)=>{
//     if (err) {
//         console.error('Error creating log file:', err);
//         return;
//     }
//     console.log("file data created");
//     })
// });