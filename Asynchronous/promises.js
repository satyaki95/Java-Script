const dataPromise = new Promise((resolve) => {
  setTimeout(() => resolve("Data received"), 100);
});

dataPromise.then((data) => console.log(data));
//* Data received
