function addTask() {
  const table = document.getElementById("todo-table").getElementsByTagName('tbody')[0];
  const newRow = table.insertRow();

  for (let i = 0; i < 7; i++) {
    let cell = newRow.insertCell(i);

    if (i === 0) {
      // Priority: dropdown
      cell.innerHTML = `
        <select>
          <option value="">Select</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      `;
    } else if (i === 1) {
      // Finish By: text input
      cell.innerHTML = '<input type="text" placeholder="Status">';
    } else if (i === 2) {
      // To Do
      cell.innerHTML = '<input type="text" placeholder="Task details">';
    } else if (i === 3) {
      // In Progress
      cell.innerHTML = '<input type="text" placeholder="Status...">';
    } else if (i === 4) {
      // Date: date picker
      cell.innerHTML = '<input type="date">';
    } else if (i === 5) {
      // Done
      cell.innerHTML = '<input type="checkbox">';
    } else if (i === 6) {
      // Delete
      cell.innerHTML = '<button class="delete-btn" onclick="deleteTask(this)">🗑</button>';
    }
  }
}