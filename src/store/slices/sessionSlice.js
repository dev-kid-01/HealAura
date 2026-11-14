import { createSlice } from '@reduxjs/toolkit';
import { loadSession } from "../sessionStorage";


const presistedSession = loadSession();
const initialState = (presistedSession !== undefined) ? presistedSession: {
    authToken: "",
    username: "",
    firstName: "",
    lastName: "",
    isPhysician: false,
    profilePhotoId: null
}


export const sessionSlice = createSlice({
    name: 'session',
    initialState,
    reducers: {
        set: (state, action) => {
            let isPhysician = state.isPhysician;
            if (action.payload && action.payload.isPhysician !== undefined) {
                if (typeof action.payload.isPhysician === 'string') {
                    isPhysician = action.payload.isPhysician.toLowerCase() === 'true' || action.payload.isPhysician === '1';
                } else {
                    isPhysician = Boolean(action.payload.isPhysician);
                }
            }

            return {
                ...state,
                ...action.payload,
                isPhysician: Boolean(isPhysician)
            }
        },
        reset: (state) => {
            state.authToken = "";
            state.username = "";
            state.firstName = "";
            state.lastName = "";
            state.isPhysician = false;
            state.profilePhotoId = null;
        }
    }
});


export const { set, reset } = sessionSlice.actions;
export default sessionSlice.reducer;
