const API_URL = import.meta.env.VITE_API_URL;

export async function getTasks() {
  const res = await fetch(`${API_URL}/tasks`);
  return await res.json();
}

export async function addTask(title, description) {
  const res = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });
  return await res.json();
}

export async function deleteTask(id) {
  await fetch(`${API_URL}/tasks/${id}`, { method: "DELETE" });
}