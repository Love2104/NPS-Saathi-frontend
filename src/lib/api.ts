import axios from "axios";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
    headers: { "Content-Type": "application/json" },
});

export async function sendChatMessage(message: string, language: string) {
    const { data } = await api.post("/chat", { message, language });
    return data;
}

export async function getForecast(
    age: number,
    monthlyContribution: number,
    retirementAge: number
) {
    const { data } = await api.post("/forecast", {
        age,
        monthlyContribution,
        retirementAge,
    });
    return data;
}

export async function getLearnCards() {
    const { data } = await api.get("/learn");
    return data;
}

export default api;
