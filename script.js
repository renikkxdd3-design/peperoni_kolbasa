const form = document.querySelector("form");
const tableBody = document.getElementById("tableBody");
const errorMessage = document.getElementById("errorMessage");
let state = [];
form.addEventListener("submit", function (e) {
  e.preventDefault();
  errorMessage.textContent = "";
  const name = document.getElementById("name").value.trim();
  const proff = document.getElementById("proff").value.trim();
  const ageInput = document.getElementById("age").value.trim();
  const age = Number(ageInput);
  if (name === "" || proff === "" || ageInput === "") {
    errorMessage.textContent = "Поля не могут быть пустыми";
    return;
  }
  if (isNaN(age) || age <= 0) {
    errorMessage.textContent = "Возраст должен быть числом больше 0";
    return;
  }
  if (!isNaN(name)) {
    errorMessage.textContent = "Имя введено неправильно (не должно быть числом)";
    return;
  }
  if (!isNaN(proff)) {
    errorMessage.textContent = "Профессия введена неправильно (не должна быть числом)";
    return;
  }
  const newEmployee = {
    id: Date.now(),
    name: name,
    proff: proff,
    age: age
  };
  state.push(newEmployee);
  form.reset();
  renderTable();
});
function renderTable() {
  tableBody.innerHTML = "";
  state.forEach(employee => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.proff}</td>
            <td>${employee.age}</td>
            <td><button onclick="deleteEmployee(${employee.id})">Удалить</button></td>
        `;
    tableBody.appendChild(row);
  });
}
function deleteEmployee(id) {
  state = state.filter(x => x.id !== id);
  renderTable();
}