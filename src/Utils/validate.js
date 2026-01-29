const checkValidData = (data) => {
    const { email, password } = data;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        return { valid: false, message: "Invalid email format." };
    }
    if (!password || password.length < 6) {
        return { valid: false, message: "Password must be at least 6 characters long." };
    }

    return { valid: true, message: null};
};

export { checkValidData };
