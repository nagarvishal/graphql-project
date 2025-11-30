
import React from 'react';
import { useDispatch } from 'react-redux';
import { addEmployee } from '../../feature/employee/employeeSlice';
import { useState } from 'react';
import { useEffect } from 'react';

import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import EmployeeTable from './EmployeeTable';

const query = gql`query GetAllEmployees {
  getAllEmployees {
    name,
    id,
    startdate,
    email,
    mobile_no,
    salary,
    gender,
    designation
  }
}`

function Employee() {

    const [allEmployees,setAllEmployees] = useState([]);
    const dispatch = useDispatch();
    const { data, loading, error } = useQuery(query,{
        context:{
            headers:{
                authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEiLCJlbWFpbCI6ImFsaWNlLmpvaG5zb25AZXhhbXBsZS5jb20iLCJpYXQiOjE3NjQ1MzUyMDQsImV4cCI6MTc2NDUzODgwNH0.Gzlq7oZMTVimBTHUGhh2tY_00Y09FRD2voxndKo4vC4"
            }
        }
    });

    useEffect(()=>{
        if(data){
            if(data.getAllEmployees){
                setAllEmployees(data.getAllEmployees);
                dispatch(addEmployee(data.getAllEmployees));
            }
        }
    },[data,dispatch]);

    return (
        <>
            <EmployeeTable employees = {allEmployees}/>
        </>
        

    )
}

export default Employee