const employeeService = require("../services/employee.service");

const resolvers = {
    Query: {
        getAllEmployees: () => {
           const result = employeeService.getAllEmployees();
           return result;
        },
        getEmployee: async (parent, args) => {
            const { id } = args;
            const result = employeeService.getEmployee(id);
            return result;
        }
    },
    Mutation : {
        addEmployee : (parent , { input })=>{
            let result = employeeService.addEmployee(input);
            return result;
        },
        deleteUser : (parent, { id })=>{
            
        },
        login: (parent, { email }) => {

            let token = employeeService.getGenerateToken(email);
            return token
        }
    }
};

module.exports = resolvers;
