import { createSlice } from "@reduxjs/toolkit";

const initialToken = localStorage.getItem("token");


const authSlice = createSlice({
    name: "auth",
    initialState: {
        token: initialToken,
        isAuthenticated: !!initialToken,
    },

    reducers:{
        loginAccess:(state,action) => {
            state.token = action.payload,
            state.isAuthenticated = true,
            localStorage.setItem("token", action.payload)

        },
        logout:(state,action) =>{
            state.token = null,
            state.isAuthenticated = false,
            localStorage.removeItem("token")
        }
    }

})

export const { loginAccess, logout} = authSlice.actions;
export default authSlice.reducer