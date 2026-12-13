import axios from "axios"

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
})
export async function register({ username, password, email }) {
    try {
        const response = await api.post("/api/auth/register", {

            username, password, email
        })
        return response.data
    } catch (error) {
        console.error("Register API Error:", error);
        throw error; // Important!
    }
}
export async function login({ password, email }) {
    try {

        const response = await api.post("/api/auth/login", {

            password, email
        })
        return response.data
    } catch (error) {
        console.error("Login API Error:", error);
        throw error; // Important!

    }
}
export async function logout() {
    try {

        const response = await api.get("/api/auth/logout")
        return response.data
    } catch (error) {
        console.error("Logout API Error:", error);
        throw error; // Important!
    }
}
export async function getMe() {
    try {
        const response = await api.get("/api/auth/get-me")
        return response.data
    } catch (error) {
        console.log(error);
throw error; // Important!
    }
}