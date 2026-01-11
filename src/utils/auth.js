export const registerUser = (email, password) => {
    const user = { email, password }
    localStorage.setItem("user", JSON.stringify(user))
    localStorage.setItem("isAuth", "true")
}


export const loginUser = (email, password) => {
    const savedUser = JSON.parse(localStorage.getItem("user"))

    if (
        savedUser &&
        savedUser.email === email &&
        savedUser.password === password
    ) {
        localStorage.setItem("isAuth", "true")
        return true
    }
    return false
}

export const logoutUser = () => {
    localStorage.removeItem("isAuth")
}

export const isAuthenticated = () => {
    return localStorage.getItem("isAuth") === "true"
}
