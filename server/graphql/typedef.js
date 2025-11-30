const definition = `
    type Employee {
        id: ID!
        name: String!
        email: String!
        designation: String!
        salary: String!
        gender: String!
        mobile_no: String!
        startdate: String!
    }
    
    input EmployeeInput {
        name: String!
        email: String!
        designation: String!
        salary: String!
        gender: String!
        mobile_no: String!
        startdate: String!
    }

    type Query {
        getAllEmployees: [Employee]
        getEmployee(id: ID!): Employee
    }

    type Mutation { 
        addEmployee(input : EmployeeInput!) : Employee
        deleteUser(id: ID!): String
        login(email:String!): String
    }
`;

module.exports = definition;
