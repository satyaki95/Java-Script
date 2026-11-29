let users = JSON.parse(localStorage.getItem("managedUsers")) || [];

function save() {
  localStorage.setItem("managedUsers", JSON.stringify(users));
}

export function addUser(user) {
  const newUser = { id: Date.now(), ...user };
  users.push(newUser);
  save();
  return newUser;
}

export function getUsers() {
  return [...users];
}

export function updateUser(id, changes) {
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) return null;

  users[index] = { ...users[index], ...changes };
  save();
  return users[index];
}

export function deleteUser(id) {
  users = users.filter((user) => user.id !== id);
  save();
}
