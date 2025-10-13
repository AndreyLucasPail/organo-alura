import './DropdownList.css'

const DropdownList = (props) => {
    return (
        <div className="dropdown-list">
            <label>{props.label}</label>
            <select onChange={event => props.whenChanged(event.target.value)} required={props.isRequired} value={props.value} name="" id="">
                <option value=""></option>
                {props.itens.map(item => <option key={item}>{item}</option>)}
            </select>
        </div>
    )
}

export default DropdownList