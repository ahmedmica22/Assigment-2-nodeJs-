const path = require("node:path");

// Q1
// function logCurrentFileAndDir() {
//   return {
//     File: __filename,
//     Dir: __dirname
//   };
// }
// console.log(logCurrentFileAndDir());

// ==============================================================

// Q2
// function getFileName(filePath) {
//   return path.basename(filePath);
// }
//  console.log(getFileName("D:\\BackEnd\\week2\\main.js"));

// ==============================================================
// Q3
// const mypath = pathname({
//   dir: "D:",
//   name: "ahmed",
//   ext: "jpg",
// });
// function pathname(obj) {
//   return path.format({
//     dir: obj.dir,
//     name: obj.name,
//     ext: obj.ext,
//   });
// }
// console.log(mypath);

// ==============================================================
// Q4
// function getExtFile(filePath) {
//   return path.extname(filePath);
// }
//  console.log(getExtFile("D:\\BackEnd\\week2\\main.js"));

// ==============================================================
// Q5
// const myFilePath="/home/app/main.js"
// function parsePath(filePath) {
//   const parsed = path.parse(filePath);
//   return { Name: parsed.name, Ext: parsed.ext };
// }
// console.log(parsePath(myFilePath));

// ==============================================================
// Q6
// const myFilePath="/home/app/main.js"

// function isAbsolutePath(p) {
//   return path.isAbsolute(p);
// }
// console.log(isAbsolutePath(myFilePath));

// ==============================================================
// Q7

//   const mypath = joinSegments("home", "user", "docs");
//   function joinSegments(...segments) {
//   return path.join(...segments);
// }
// console.log(joinSegments(mypath));

// ==============================================================
// Q8

//   const myFile ="main.js"
//   function resolvePath(relativePath){
// return path.resolve(relativePath);
//   }
//   console.log(resolvePath(myFile));

// ==============================================================
// Q9
// const folder1 = "/folder1";
// const folder2 = "folder2/file.txt";

// function joinTwoPaths(path1, path2) {
//   return path.join(path1, path2);
// }

// console.log(joinTwoPaths(folder1, folder2));

// =============================================================
// Q10
// const fs = require("node:fs");
// const filepath = path.resolve("./images/image.jpg");
// if (fs.existsSync(filepath)) {
//   fs.unlink(filepath, (error) => {
//     if (error) {
//       console.log({ error });
//     } else {
//       console.log("file deleted successfully");
//     }
//   });
// } else {
//   console.log("File does not exist");
// }

//  =============================================================
// Q11
// const fs = require("node:fs");
// const filepath = path.resolve("./Folder1");
// if (!fs.existsSync(filepath)) {
// fs.mkdir(filepath, { recursive: true }, (error) => {
//   if (error) {
//     console.log({ error });
//   } else {
//     console.log(" success");
//   }
// });
// }
// console.log("file exist");

//  =============================================================
// Q12
// const { EventEmitter } = require("node:events");
// const myEmitter = new EventEmitter();
// myEmitter.on("my event", (data) => {
//   console.log(data);
// });

// myEmitter.emit("my event", "Welcome event triggered!");
//  =============================================================
// Q13
// const {EventEmitter} = require("node:events");
// const event = new EventEmitter();
// event.on("login" , (username) =>{
// console.log(`"User logged in :" ${username}`);

// });

// event.emit("login" , "Ahmed");
//  =============================================================
// Q14
// const filePath = path.resolve("./note.txt");
// const fs = require("node:fs");
// fs.readFile(filePath, { encoding: "utf-8" }, (error, data) => {
//   if (error) {
//     console.log({ error });
//     return;
//   }

//   console.log({ data });
// });
//  =============================================================
// Q15
// const destPath = path.resolve("./dest.txt");
// const fs = require("node:fs");
// const { log } = require("node:console");
// try {
//     const result =fs.writeFileSync(destPath ,"Hi Ahmed" , {encoding: "utf-8" , flag : "w"}
//     );
//     console.log("File written successfully");

// } catch (error) {
//     console.log({error});

// }

//  =============================================================
// Q16
// const filepath = path.resolve("./tst.txt");
// const fs = require("node:fs");
// if (fs.existsSync(filepath)) {
//   console.log("File exists");
// } else {
//   console.log("File does not exist");
// }
//  =============================================================
// Q17
// const os = require("os");

// function getOSInfo() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch()
//   };
// }
// console.log(getOSInfo());
//  =============================================================
