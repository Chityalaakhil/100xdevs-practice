fs = require("fs");

let filename1 = "a.txt";

// let data = fs.readFile("a.txt", "utf-8", function(err, data) {
//     if (err){
//         console.log("error reading file", err)
//         return "[RETURN] error reading file"    // this wont be catched anywhere
//     }
//     console.log("inner log", data)
// })

// console.log("outer log", data)



// promisifying reading file
function readFilepromisified() {
    return new Promise(function(resolve, reject) {
        fs.readFile(filename1, "utf-8", function(err, data) {
            if(err) {
                reject("[ERROR]: error reading file "+ filename1)
            } else {
                resolve(data)
            }
        })
    });
}


function main() {
    readFilepromisified()
        .then(function(data) {
            console.log("Read a.txt \n", data)
        })
        .catch(function(err) {
            console.log("error caught in promise catch while reading file \n", err)
        })
        .finally(function() {
            console.log("finally block")
        })
}

main()