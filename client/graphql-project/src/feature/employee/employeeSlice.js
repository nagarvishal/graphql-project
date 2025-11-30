import { createSlice} from "@reduxjs/toolkit";

const initialState = {
    employees : []
}

export const employeeSlice = createSlice({
    name : "employee",
    initialState : initialState,
    reducers : {
        addEmployee : (state, action) => {
            console.log("actions=>",action);
            const employeedata = action.payload;
            state.employees = [...employeedata];
        },
        deleteEmployee : (state , action) => {
            
        }
    }
})

export const {addEmployee, deleteEmployee } = employeeSlice.actions;
export const employeeReducers = employeeSlice.reducer;
