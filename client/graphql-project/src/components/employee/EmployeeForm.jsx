import { useState } from "react";
import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const ADD_EMPLOYEE = gql`
  mutation AddEmployee($input: EmployeeInput!) {
    addEmployee(input: $input) {
      id
      name
    }
  }
`;

export default function EmployeeForm() {
  const [formData, setFormData] = useState({
    name: "",
    startdate: "",
    email: "",
    mobile_no: "",
    salary: "",
    gender: "",
    designation: "",
  });

  const [addEmployee, { loading, error }] = useMutation(ADD_EMPLOYEE);

  const handleChange = (e) => {
    
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    
  };

  const onFromSubmit = async (e)=>{
    e.preventDefault();
    console.log(formData);
    try {
      await addEmployee({
        variables: {
          input: {
            name: formData.name,
            id: formData.id,
            startdate: formData.startdate,
            email: formData.email,
            mobile_no: formData.mobile_no,
            salary: formData.salary,
            gender: formData.gender,
            designation: formData.designation,
          },
        },
        context: {
            headers: {
                Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEiLCJlbWFpbCI6ImFsaWNlLmpvaG5zb25AZXhhbXBsZS5jb20iLCJpYXQiOjE3NjQ1MzUyMDQsImV4cCI6MTc2NDUzODgwNH0.Gzlq7oZMTVimBTHUGhh2tY_00Y09FRD2voxndKo4vC4`,   // dynamic
            },
        },
      });

      alert("Employee added successfully!");
      console.log("Submitted:", formData);

      // Clear form
      setFormData({
        name: "",
        id: "",
        startdate: "",
        email: "",
        mobile_no: "",
        salary: "",
        gender: "",
        designation: "",
      });

    } catch (err) {
      console.error("GraphQL Error:", err);
    }
  }



  return (
    <>
    <section className="max-w-4xl p-6 mx-auto rounded-md shadow-md  mt-20">
    <h1 className="text-xl font-bold capitalize">Add Employee</h1>
        <form onSubmit={onFromSubmit}>
            <div className="grid grid-cols-1 gap-6 mt-4 sm:grid-cols-2">
                <div>
                    <label className="text-black " for="username">Username</label>
                    <input name="name"  id="username" type="text" className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-300 rounded-md   dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none focus:ring" onChange={handleChange}/>
                </div>

                <div>
                    <label className="text-black " for="emailAddress">Email Address</label>
                    <input name="email" id="emailAddress" type="email" className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-300 rounded-md   dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none focus:ring" onChange={handleChange}/>
                </div>
                <div>
                    <label className="text-black " for="Mobile">Mobile No.</label>
                    <input name="mobile_no" id="Mobile" type="text" className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-300 rounded-md   dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none focus:ring" onChange={handleChange}/>
                </div>

                <div>
                    <label className="text-black " for="Salary">Salary</label>
                    <input name="salary" id="Salary" type="text" className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-300 rounded-md   dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none focus:ring" onChange={handleChange}/>
                </div>
                <div>
                    <label className="text-black " for="startdate">startdate</label>
                    <input name="startdate" id="startdate" type="date" className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-300 rounded-md   dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none focus:ring" onChange={handleChange}/>
                </div>

                <div>
                    <label className="text-black " for="gender">Gender</label>
                    <select name="gender" id="gender" type="text" className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-300 rounded-md   dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none focus:ring" onChange={handleChange}>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                <div>
                    <label className="text-black " for="designation">Designation</label>
                    <input name="designation" id="designation" type="text" className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-300 rounded-md   dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-500 focus:outline-none focus:ring" onChange={handleChange}/>
                </div>

              

    
            

            </div>

            <div className="flex justify-end mt-6">
                <button className="py-2.5 px-5 h-9 block w-fit bg-indigo-600 rounded-full shadow-sm text-xs text-white mx-auto transition-all  duration-500 hover:bg-indigo-700 lg:mx-0">Save</button>
            </div>
        </form>
    </section>
    </>

  );
}
