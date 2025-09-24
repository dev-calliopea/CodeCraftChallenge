
export default function getUser() {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
        return user;
    } else {
        return null;
    }
}

export function getToken() {
    const token = localStorage.getItem("token");
    if (token) {
        return token;
    } else {
        return null;
    }
}
