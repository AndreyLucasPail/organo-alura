import Employee from '../Employee';
import './Team.css'
import hexToRgba from 'hex-to-rgba';

const Team = ({ name, color, employees, whenDelete, changeColor, id, whenFavorite }) => {

    return (
        employees.length > 0 && <section className='team' style={{ backgroundColor: hexToRgba(color, '0.6') }}>
            <input value={color} type="color" className='color-input' onChange={change => changeColor(change.target.value, id)} />
            <h3 style={{ borderColor: color }}>{name}</h3>
            <div className='employees'>
                {employees.map(employee => {
                    return <Employee
                        key={employee.name}
                        color={color}
                        name={employee.name}
                        role={employee.role}
                        image={employee.image}
                        whenDelete={whenDelete}
                        id={employee.id}
                        whenFavorite={whenFavorite}
                    />
                })}
            </div>
        </section>
    );
}

export default Team;