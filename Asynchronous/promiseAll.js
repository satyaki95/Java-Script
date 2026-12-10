const firstPromise = Promise.resolve("First result");
const secondPromise = Promise.resolve("Second result");

Promise.all([firstPromise, secondPromise]).then((results) => console.log(results));
//* [ 'First result', 'Second result' ]
