/*Q51. Student Attendance Report: Use forEach() to report present and absent students from an array of student
objects.*/
const students = [
  { name: "Alice", isPresent: true },
  { name: "Bob", isPresent: false },
  { name: "Charlie", isPresent: true },
  { name: "David", isPresent: false },
  { name: "Eve", isPresent: true },
];

students.forEach((student) => {
  const status = student.isPresent ? "Present" : "Absent";
  console.log(`Name: ${student.name}, Status: ${status}`);
});
