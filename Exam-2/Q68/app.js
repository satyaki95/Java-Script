import { addUser, getUsers, updateUser, deleteUser } from "./user.js";

const form = document.getElementById("userForm");
const list = document.getElementById("userList");
let editingId = null;

function render() {
  list.replaceChildren();
  getUsers().forEach((user) => {
    const item = document.createElement("li");
    item.textContent = `${user.name} - ${user.email} `;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => {
      editingId = user.id;
      document.getElementById("name").value = user.name;
      document.getElementById("email").value = user.email;
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      deleteUser(user.id);
      render();
    });

    item.append(editButton, " ", deleteButton);
    list.append(item);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const user = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
  };

  if (editingId === null) {
    addUser(user);
  } else {
    updateUser(editingId, user);
    editingId = null;
  }

  form.reset();
  render();
});

render();
