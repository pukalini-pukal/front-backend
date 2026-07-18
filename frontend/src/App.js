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
      const response = await getAllEmployees():
      setEmployees(response.data);
    }

    catch(error){
      console.log(error);
    }

    
  };

  useEffect(()=>{
    loadEmployees();
  },[]);


  return (
    <div className='App'>
      <Navbar/>
      <SearchBar/>
      <EmployeeForm/>
      <EmployeeList/>
      <EmployeeService/>
    </div>
  );
}

export default App;
