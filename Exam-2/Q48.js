/*
Q48. Employee Salary Report: Use forEach() to display employee names, departments and salaries.
*/
const employees = [
  { name: "Alice", department: "HR", salary: 60000 },
  { name: "Bob", department: "Engineering", salary: 80000 },
  { name: "Charlie", department: "Marketing", salary: 70000 },
  { name: "David", department: "Sales", salary: 65000 },
  { name: "Eve", department: "Finance", salary: 75000 },
];

employees.forEach((employee) => {
  console.log(
    `Name: ${employee.name}, Department: ${employee.department}, Salary: ${employee.salary}`,
  );
});
