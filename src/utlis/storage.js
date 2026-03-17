const delay = (ms) => new Promise(res => setTimeout(res, ms));

const KEY = "vault";

export const getData = async () => {
  await delay(300);
  return JSON.parse(localStorage.getItem(KEY) || "[]");
};

export const setData = async (data) => {
  await delay(300);
  localStorage.setItem(KEY, JSON.stringify(data));
};