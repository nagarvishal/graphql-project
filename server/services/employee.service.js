
// const employees = require("../database/employee.data");
const edatabase = require("../database/employee.data");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "sklfhslfjosieoislfslfj";

class EmployeeService
{

    getAllEmployees(){
        return edatabase.employees;
    }

    getGenerateToken(email){
        
        let employee = edatabase.employees.find((value)=>{
            if(value.email == email)return true;
            return false;
        })

         if (!employee) throw new Error("User not found");
         const token = jwt.sign({ id: employee.id, email : employee.email }, JWT_SECRET, {
          expiresIn: "1h"
        });
        return token;
    }
    getEmployee(id){
        for(let i=0;i<edatabase.employees.length;i++){

            if(edatabase.employees[i].id == id){
                return edatabase.employees[i];
            }

        }
        return null;
    }

    addEmployee(employee){
        const newEmployee = {
            id : edatabase.employees.length+"",
            ...employee
        }
        edatabase.employees.push(newEmployee);
        return newEmployee;

    }

    deletEmployee(id){
        let index = edatabase.employees.findIndex((value)=>{
            if(value.id == id)return true;return false;
        });

        if (index === -1) {
            return "Employee not found";
        }
        edatabase.employees.splice(index,1);
        return "Employee deleted Successfully";
    }
}

module.exports = new EmployeeService();