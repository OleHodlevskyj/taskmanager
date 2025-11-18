export async function fetchTasks() {
  const res = await fetch('http://localhost:3001/tasks');
  return res.json();
}

export async function createTask(data:any) {
  const res = await fetch('http://localhost:3001/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function updateTask(id:any, data:any) {
  const res = await fetch(`http://localhost:3001/tasks/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deleteTask(id:any) {
  await fetch(`http://localhost:3001/tasks/${id}`, { method: 'DELETE' });
}