let form = document.getElementById("form");

let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let ageInput = document.getElementById("age");
let cityInput = document.getElementById("city");

form.addEventListener("submit", handleSubmit);

let users = JSON.parse(localStorage.getItem("users")) || [];

function handleSubmit(event) {
  event.preventDefault();

  if (!emailValidation(emailInput.value)) {
    return;
  }

  let name = nameInput.value;
  let email = emailInput.value;
  let age = ageInput.value;
  let city = cityInput.value;
  let userId = Date.now().toString(); // Generate a unique ID based on the current timestamp

  let userData = {
    id: userId,
    name: name,
    email: email,
    age: age,
    city: city,
  };

  saveUserData(userData);
}

function saveUserData(userData) {
  users.push(userData);
  localStorage.setItem("users", JSON.stringify(users));
  location.reload();
}

if (users.length > 0) {
  let container = document.getElementById("container");
  let table = document.createElement("table");
  let caption = document.createElement("caption");
  caption.textContent = "User Data";
  table.appendChild(caption);

  let tableHeader = document.createElement("thead");
  let headerRow = document.createElement("tr");
  let headers = ["ID", "Name", "Email", "Age", "City", "Actions"];

  headers.forEach((headerText) => {
    let header = document.createElement("th");
    header.textContent = headerText;
    headerRow.appendChild(header);
  });
  tableHeader.appendChild(headerRow);
  table.appendChild(tableHeader);
  container.appendChild(table);

  let tableBody = document.createElement("tbody");
  let tableRows = users.map((user) => {
    let row = document.createElement("tr");
    row.innerHTML = `
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.age}</td>
        <td>${user.city}</td>
        <td>
          <button onclick="updateData('${user.id}')">Update</button>
          <button onclick="deleteData('${user.id}')">Delete</button>
        </td>
      `;
    return row;
  });
  tableBody.append(...tableRows);
  table.appendChild(tableBody);
}

function updateData(id) {
  let submitButton = document.getElementById("submit");
  submitButton.textContent = "Update User";
  let user = users.find((user) => user.id === id);
  if (user) {
    nameInput.value = user.name;
    emailInput.value = user.email;
    ageInput.value = user.age;
    cityInput.value = user.city;
  }
  updateUserData(id);
}

function updateUserData(id) {
  form.removeEventListener("submit", handleSubmit);
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let updatedName = nameInput.value;
    let updatedEmail = emailInput.value;
    let updatedAge = ageInput.value;
    let updatedCity = cityInput.value;

    let updatedUserData = {
      id: id,
      name: updatedName,
      email: updatedEmail,
      age: updatedAge,
      city: updatedCity,
    };

    users = users.map((user) => (user.id === id ? updatedUserData : user));
    localStorage.setItem("users", JSON.stringify(users));
    location.reload();
  });
}

function deleteData(id) {
  if (!confirm("Are you sure you want to delete this user?")) {
    return;
  }
  users = users.filter((user) => user.id !== id);
  localStorage.setItem("users", JSON.stringify(users));
  location.reload(); // Reload the page to reflect changes
}

function emailValidation(email) {
  if (users.find((user) => user.email === email)) {
    alert("Email already exists. Please use a different email.");
    return false;
  }
  return true;
}
