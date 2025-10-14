import Employee from '../Employee';
import './Team.css'

const Team = ({ name, primaryColor, secondaryColor, employees, whenDelete }) => {

    return (
        employees.length > 0 && <section className='team' style={{ backgroundColor: secondaryColor }}>
            <h3 style={{ borderColor: primaryColor }}>{name}</h3>
            <div className='employees'>
                {props.employees.map(employee => {
                    return <Employee
                        key={employee.name}
                        primaryColor={primaryColor}
                        name={employee.name}
                        role={employee.role}
                        image={employee.image}
                        whenDelete={whenDelete}
                    />
                })}
            </div>
        </section>
    );
}

export default Team;