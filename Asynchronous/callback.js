function getData(callback) {
  setTimeout(() => callback("Data received"), 100);
}

getData((data) => console.log(data));
//* Data received
