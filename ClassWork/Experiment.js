console.log("1.start");

setTimeout(() => {
    console.log("2.setTimeout");
}, 0);

setImmediate(() => {
    console.log("3.setImmediate");
});

process.nextTick(() => {
    console.log("4. nextTick");
});

//summary : This code demonstrates the order of execution of different asynchronous functions in Node.js. It logs "1.start" first, then schedules a setTimeout and a setImmediate, and finally schedules a process.nextTick. The expected output order is: "1.start", "4. nextTick", "2.setTimeout", and "3.setImmediate".