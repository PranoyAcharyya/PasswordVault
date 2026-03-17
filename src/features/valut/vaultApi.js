import CryptoJS from "crypto-js";

const KEY = "vault";
const SECRET = "secret-key";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const getVault = async (userId) => {
  await delay(300);
  const data = JSON.parse(localStorage.getItem(KEY) || "[]");
  return data.filter((item) => item.userId === userId);
};

export const addVault = async (entry) => {
  await delay(300);

  const data = JSON.parse(localStorage.getItem(KEY) || "[]");

  const encrypted = CryptoJS.AES.encrypt(
    entry.password,
    SECRET
  ).toString();

  const newEntry = {
    id: Date.now(),
    ...entry,
    password: encrypted,
  };

  localStorage.setItem(KEY, JSON.stringify([...data, newEntry]));

  return newEntry;
};

export const updateVault = async (updatedEntry) => {
  await delay(300);

  const data = JSON.parse(localStorage.getItem(KEY) || "[]");

  const updated = data.map((item) =>
    item.id === updatedEntry.id ? updatedEntry : item
  );

  localStorage.setItem(KEY, JSON.stringify(updated));

  return updatedEntry;
};

export const deleteVault = async (id) => {
  await delay(300);

  const data = JSON.parse(localStorage.getItem(KEY) || "[]");

  const updated = data.filter((item) => item.id !== id);

  localStorage.setItem(KEY, JSON.stringify(updated));

  return id;
};