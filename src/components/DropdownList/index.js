import './DropdownList.css'

const DropdownList = (props) => {
    return (
        <div className="dropdown-list">
            <select name="" id="">
                {props.itens.map(item => <option >{item}</option>)}
            </select>
        </div>
    )
}

export default DropdownList