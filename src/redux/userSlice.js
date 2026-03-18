import { createSlice } from "@reduxjs/toolkit";

// We start with some pre-made users so the app isn't empty on first run
const initialState = {
  // All registered users stored here
  users: [
    {
      id: 1,
      name: "Ali Hassan",
      email: "ali@campus.edu",
      password: "ali123",
      phone: "0311-1234567",
      bio: "CS Student at FAST",
    },
    {
      id: 2,
      name: "Sara Khan",
      email: "sara@campus.edu",
      password: "sara123",
      phone: "0322-9876543",
      bio: "Business student, loves to carpool!",
    },
  ],

  // The currently logged-in user (null means nobody is logged in)
  loggedInUser: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // REGISTER: Add a new user to the users array
    registerUser: (state, action) => {
      const newUser = {
        id: Date.now(), // use timestamp as a unique id
        name: action.payload.name,
        email: action.payload.email,
        password: action.payload.password,
        phone: action.payload.phone,
        bio: action.payload.bio || "",
      };
      state.users.push(newUser);
    },

    // LOGIN: Find a user by email + password and set them as loggedInUser
    loginUser: (state, action) => {
      const { email, password } = action.payload;
      const foundUser = state.users.find(
        (u) => u.email === email && u.password === password
      );
      if (foundUser) {
        state.loggedInUser = foundUser;
      }
    },

    // LOGOUT: Clear the loggedInUser
    logoutUser: (state) => {
      state.loggedInUser = null;
    },

    // CHANGE PASSWORD: Update password for logged-in user in both places
    changePassword: (state, action) => {
      const { newPassword } = action.payload;

      // 1. Update the password in the users array
      const userIndex = state.users.findIndex(
        (u) => u.id === state.loggedInUser.id
      );
      if (userIndex !== -1) {
        state.users[userIndex].password = newPassword;
      }

      // 2. Also update the loggedInUser copy so it stays in sync
      if (state.loggedInUser) {
        state.loggedInUser.password = newPassword;
      }
    },
  },
});

export const { registerUser, loginUser, logoutUser, changePassword } =
  userSlice.actions;

export default userSlice.reducer;
