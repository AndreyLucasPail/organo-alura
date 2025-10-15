import './Employee.css';
import { AiFillCloseCircle } from "react-icons/ai";
import { IoHeart, IoHeartOutline } from "react-icons/io5";


const Employee = ({ favorite, name, role, id, image, color, whenDelete, whenFavorite }) => {

    function favoriteClick() {
        console.log('Clicou no favorito, ID:', id);
        console.log('Função whenFavorite:', whenFavorite);
        whenFavorite(id);
    }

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
                <div className='favorite'>
                    {favorite ? <IoHeart size={25} onClick={favoriteClick} /> : <IoHeartOutline size={25} onClick={favoriteClick} />}
                </div>
            </div>

        </div>
    );
}

export default Employee;