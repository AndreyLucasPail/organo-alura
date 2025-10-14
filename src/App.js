import { useState } from 'react';
import Banner from './components/Banner/Banner';
import Form from './components/Form';
import Team from './components/Team';
import Footerbar from './components/Footerbar';

function App() {

  const teams = [
    { name: 'Programação', primaryColor: '#57C278', secondaryColor: '#D9F7E9' },
    { name: 'Front-End', primaryColor: '#82CFFA', secondaryColor: '#E8F8FF' },
    { name: 'Data Science', primaryColor: '#A6D157', secondaryColor: '#F0F8E2' },
    { name: 'Devops', primaryColor: '#E06B69', secondaryColor: '#FDE7E8' },
    { name: 'UX e Design', primaryColor: '#DB6EBF', secondaryColor: '#FAE9F5' },
    { name: 'Mobile', primaryColor: '#FFBA05', secondaryColor: '#FFF5D9' },
    { name: 'Inovação e Gestão', primaryColor: '#FF8A29', secondaryColor: '#FFEEDF' }
  ];

  const [employees, setEmployee] = useState([]);

  const handleNewEmployee = (employee) => {
    setEmployee([...employees, employee]);
  }

  function handleDeleteEmployee(employee) { }

  return (
    <div className="App">
      <Banner />
      <Form team={teams.map(team => team.name)} registerEmployee={employee => handleNewEmployee(employee)} />
      {teams.map(team => <Team
        key={team.name}
        name={team.name}
        primaryColor={team.primaryColor}
        secondaryColor={team.secondaryColor}
        employees={employees.filter(employee => employee.team === team.name)}
        whenDelete={handleDeleteEmployee}
      />)}
      <Footerbar />
    </div>
  );
}

export default App;
