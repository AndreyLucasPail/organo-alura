import './Employee.css';
import { AiFillCloseCircle } from "react-icons/ai";

const Employee = ({ name, role, image, primaryColor, whenDelete }) => {
    return (
        <div className='employee'>
            <AiFillCloseCircle size={25} className='delete' onClick={() => whenDelete(name)} />
            <div className='header' style={{ backgroundColor: primaryColor }}>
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