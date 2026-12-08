const users = [
  { id: 1, name: "John" },
  { id: 2, name: "Jane" },
];

const user = users.find((u) => u.id === 2); // Returns the first  matching elements

console.log(user); //* { id: 2, name: "Jane" }
