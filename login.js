// List of valid users
const validUsers = [
    "standard_user",
    "locked_out_user",
    "problem_user",
    "performance_glitch_user",
    "error_user",
    "visual_user"
];

// Common password for all users
const validPassword = "secret_sauce";

// Function to validate login
function validateLogin(username, password) {

    // Check if username exists
    if (validUsers.includes(username)) {

        // Check password
        if (password === validPassword) {

            // Special case: locked out user
            if (username === "locked_out_user") {
                return "User is locked out.";
            } else {
                return "Login successful.";
            }

        } else {
            return "Invalid password.";
        }

    } else {
        return "Invalid username.";
    }
}

// Example usage
let enteredUsername = "standard_user";
let enteredPassword = "secret_sauce";

let result = validateLogin(enteredUsername, enteredPassword);
console.log(result);
