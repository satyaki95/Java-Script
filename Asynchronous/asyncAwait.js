async function getData() {
  const data = await Promise.resolve("Data received");
  console.log(data);
}

getData();
//* Data received
