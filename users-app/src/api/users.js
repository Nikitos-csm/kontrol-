const STORAGE_KEY = 'users-cache';
const API_URL = 'https://randomuser.me/api/?results=100';

function mapUser(u) {
  return {
    id: u.login.uuid,
    name: `${u.name.first} ${u.name.last}`,
    gender: u.gender,
    age: u.dob.age,
    email: u.email,
    phone: u.phone,
    cell: u.cell,
    country: u.location.country,
    state: u.location.state,
    address: `${u.location.street.number} ${u.location.street.name}, ${u.location.city}, ${u.location.state}, ${u.location.postcode}, ${u.location.country}`,
    registered: new Date(u.registered.date).toLocaleDateString('ru-RU'),
    photo: u.picture.large,
  };
}

async function getData() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Ошибка запроса: ${response.status}`);
  }
  const result = await response.json();
  return result.results.map(mapUser);
}

export async function fetchUsers(force = false) {
  if (!force) {
    try {
      const cached = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(cached) && cached.length > 0) return cached;
    } catch {
     
    }
  }
  const users = await getData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  return users;
}
