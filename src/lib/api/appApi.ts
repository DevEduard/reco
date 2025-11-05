import axios from "axios";

export const apiClient = axios.create({
  baseURL: "https://recotest.pythonanywhere.com/api/v1/",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});
