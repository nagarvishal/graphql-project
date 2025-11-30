
import { configureStore } from "@reduxjs/toolkit";

import { employeeReducers } from "../feature/employee/employeeSlice";

export const store = configureStore({
    reducer : employeeReducers
})