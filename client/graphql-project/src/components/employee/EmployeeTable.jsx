import { useEffect } from "react";
import { useState } from "react";

export default function EmployeeTable({ employees }) {
    let [demployee,setDemployee] = useState([]);
    let [left,setLeft] = useState(0);
    let [right,setRight] = useState(10);
    
    let [search,setSearch] = useState("");

    useEffect(()=>{
        if(search){
            let firstarr = [];
            let lastarr = [];
            for(let i=0;i<employees.length;i++){
                if(employees[i].name.includes(search) || employees[i].email.includes(search)){
                    firstarr.push(employees[i]);
                }
                else{
                    lastarr.push(employees[i]);
                }
            }
            employees = [...firstarr,...lastarr];

        }
        changeArray();
    },[employees,search])

    function changeArray(){
        let e = []
        for(let i=left;i<=right && i<=employees.length-1;i++){
            e.push(employees[i]);
        }
        setDemployee(e);
    }
    function decreaseleft(){
        if(left==0){
            if(employees.length > 10){
                right = 9;
            }
            else{
                right = employees.length;
            }
        }
        else{
            left = left-10;
            right = right - 10;
            if(left<0){
                left = 0;right = left+9;
            }
        }
        setLeft((prev)=>left);
        setRight((prev)=>right);
        changeArray();
    }
    function increaseright(){
        console.log(right);
        console.log(employees.length-1);
        if(right < employees.length-1){
            if(right+10 > employees.length-1){
                right = employees.length-1;
                left = employees.length-10;
                if(left<0)left=0;
            }else{
                right = right+10;
                left = left+10;
            }
        }
        setLeft((prev)=>left);
        setRight((prev)=>right);
        
        changeArray();
    }


  return (
    <div className="p-4">
      <div>
        <input type="text" placeholder="search" className="border-1 p-2 m-2 rounded-sm" onChange={(e)=>{setSearch(e.target.value);}}/>
      </div>
      <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">ID</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Name</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Email</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Designation</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Salary</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Gender</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Mobile</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Start Date</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>

          <tbody>
            {demployee?.map((emp) => (
              <tr key={emp.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-700">{emp.id}</td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900">{emp.name}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{emp.email}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{emp.designation}</td>
                <td className="px-4 py-3 text-sm text-gray-700">${emp.salary}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{emp.gender}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{emp.mobile_no}</td>
                <td className="px-4 py-3 text-sm text-gray-700">
                  {new Date(emp.startdate).toLocaleDateString()}
                </td>
                <td>
                    <div>
                        <div className="flex flex-wrap">
                            <div><button className="py-2.5 px-5 h-9 block  bg-indigo-600 rounded-full shadow-sm text-xs text-white mx-auto transition-all  duration-500 hover:bg-indigo-700 lg:mx-0">edith</button></div>
                            <div><button className="py-2.5 px-5 h-9 block  bg-indigo-600 rounded-full shadow-sm text-xs text-white mx-auto transition-all  duration-500 hover:bg-indigo-700 lg:mx-0">delete</button></div>
                        </div>
                        <div></div>
                    </div>
                    
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <div className="flex flex-wrap">
            <div><button onClick={decreaseleft} className=" py-2.5 px-5 h-9 block  bg-indigo-600 rounded-full shadow-sm text-xs text-white mx-auto transition-all  duration-500 hover:bg-indigo-700 lg:mx-0">LEFT</button></div>
            <div><button onClick={increaseright} className=" py-2.5 px-5 h-9 block  bg-indigo-600 rounded-full shadow-sm text-xs text-white mx-auto transition-all  duration-500 hover:bg-indigo-700 lg:mx-0">RIGHT</button></div>
        </div>
        
        
      </div>
    </div>
  );
}
