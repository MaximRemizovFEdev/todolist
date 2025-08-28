import { BASE_URL } from "@/constants/constants";

export const getTodos = async <T>(): Promise<T> => {
  const response = await fetch(`${BASE_URL}/api/todo-list`, {
    cache: "no-store",
  });
  return response.json();
};

export const getBool = async (value: boolean): Promise<{ value: boolean }> => {
  const response = await fetch(`${BASE_URL}/api/get-bool`, {
    cache: "no-store",
    body: JSON.stringify({ value }),
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.json();
};
