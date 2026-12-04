import { getAuth } from "@react-native-firebase/auth";

const API_URL = "https://habit-api-production-a4ea917a.up.railway.app";

export async function fetchHabits() {
  const auth = getAuth();
  const user = auth.currentUser;
  if (!user) throw new Error("Not logged in");

  const token = await user.getIdToken();
  const res = await fetch(`${API_URL}/habits`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

export async function addHabit(name) {
  const auth = getAuth();
  const user = auth.currentUser;
  if (!user) throw new Error("Not logged in");

  const token = await user.getIdToken();
  const res = await fetch(`${API_URL}/habits`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });
  return res.json();
}

export async function checkInHabit(id) {
  const auth = getAuth();
  const user = auth.currentUser;
  if (!user) throw new Error("Not logged in");

  const token = await user.getIdToken();
  await fetch(`${API_URL}/habits/${id}/checkins`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function deleteHabit(id) {
  const auth = getAuth();
  const user = auth.currentUser;
  if (!user) throw new Error("Not logged in");

  const token = await user.getIdToken();
  await fetch(`${API_URL}/habits/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}
