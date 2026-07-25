import logo from './logo.svg';
import './App.css';

import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import{
  getAllEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee
}from "./services/EmployeeService";
import { useEffect, useState } from 'react';

function App() {

  const[employees,setEmployees]=useState([]);
  const[selectedEmployee,setSelectedEmployee] = useState(null);
  const[searchText,setSearchText] = useState("");

  const loadEmployees = async () =>{
    try {
      const response = await getAllEmployees();
      setEmployees(response.data);
    }

    catch(error){
      console.log(error);
    }

    
  };

  useEffect(()=>{
    loadEmployees();
  },[]);

   const saveEmployee = async (employee) => {
    try{
          if(employee._id){
              await updateEmployee(employee);
          }
          else{
              await addEmployee(employee);
          }
          loadEmployees();
          setSelectedEmployee(null);
      }
      catch(error){
          console.log(error);
      }
  };

//Delete Employee

   const removeEmployee = async(id) =>{
    if(window.confirm("Delete this employee?")){
      await deleteEmployee(id);
      loadEmployees();
    }
   };

   const filteredEmployees = employees.filter(employee =>
    employee.FIRST_NAME
      .toLowerCase()
      .includes(searchText.toLowerCase())
    ||
    employee.LAST_NAME
      .toLowerCase()
      .includes(searchText.toLowerCase())
    ||
    employee.EMPLOYEE_ID
      .toString()
      .includes(searchText)
   );


  return (
  <div className="container">
      <Navbar />
      <h2 className="mt-4">
          Employee Management System
      </h2>

      <EmployeeForm
          selectedEmployee={selectedEmployee}
          saveEmployee={saveEmployee}
      />

      <SearchBar
          searchText={searchText}
          setSearchText={setSearchText}
      />

      <EmployeeList
          employees={filteredEmployees}
          editEmployee={setSelectedEmployee}
          deleteEmployee={removeEmployee}
      />
  </div>
);
  
}


export default App;
