
fs = require("fs")


function cleanupFile(file, cb) {
    return new Promise((resolve, reject) => {
        fs.readFile(file, "utf-8", (err, data) => {
            if(err) {
                reject(err)
            } else {
                fs.writeFile(file, data.trim(), () => {
                    cb()
                    resolve(file)
                })
            }
        })
    });
}

async function main() {
    let filename1 = "a.txt"
    let filename2 = "b.txt"
    let filename3 = "c.txt"

    // using then(), catch()
    // cleanupFile(filename1)
    //     .then((file) => {
    //         console.log(file, "file cleaned")
    //     })
    //     .catch((err) => {
    //         console.log("ERROR: error cleaning file", err)
    //     })
    // cleanupFile(filename2)
    //     .then((file) => {
    //         console.log(file, "file cleaned")
    //     })
    //     .catch((err) => {
    //         console.log("ERROR: error cleaning file", err)
    //     })
    // cleanupFile(filename3)
    //     .then((file) => {
    //         console.log(file, "file cleaned")
    //     })
    //     .catch((err) => {
    //         console.log("ERROR: error cleaning file", err)
    //     })

    try {
        await cleanupFile(filename1, () => {
            console.log(filename1, " file cleaned")
        })
        .then(()=> console.log("resolve", filename1))

        console.log(filename1)
        
        await cleanupFile(filename2, () => {
            console.log(filename2, " file cleaned")
        })
        
        console.log(filename2)
        
        await cleanupFile(filename3, () => {
            console.log(filename3, " file cleaned")
        })
        console.log(filename3)
    }
    catch {
        console.log("error while cleaning files")
    }

    
}

main()