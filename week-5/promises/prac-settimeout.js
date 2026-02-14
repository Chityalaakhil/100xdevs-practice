

// normal settimeout
// function main() {
//     console.log("initial log")
    
//     setTimeout(() => {
//         console.log("after 2 seconds")
//     }, 2000);
// }

// promisified settimeout
function promisifiedSetTimeout(timeout) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(timeout);
        }, timeout);

        // no reject here
    });
}

function main() {
    let timeout = 2000;
    console.log("initial log")
    promisifiedSetTimeout(timeout)
        .then((_timeout) => {
            console.log(_timeout, " milliseconds passed")
        })
}



main()