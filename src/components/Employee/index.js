import './Employee.css';
import { AiFillCloseCircle } from "react-icons/ai";

const Employee = ({ name, role, id, image, color, whenDelete }) => {
    return (
        <div className='employee'>
            <AiFillCloseCircle
                size={25}
                className='delete'
                onClick={() => whenDelete(id)}
            />
            <div className='header' style={{ backgroundColor: color }}>
                <img src={image} alt={name} />
            </div>
            <div className='footer'>
                <h4>{name}</h4>
                <h5>{role}</h5>
            </div>
        </div>
    );
}

export default Employee;