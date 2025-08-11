export async function getReminders() {
  const response = await fetch('http://10.0.2.2:3000/reminders');

  if (!response.ok) {
    throw new Error('Failed to fetch reminders');
  }

  return response.json();
}
