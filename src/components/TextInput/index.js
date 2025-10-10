import { useState } from 'react';
import './TextInput.css'

const TextInput = (props) => {



    const value = (event) => {
        props.whenChanged(event.target.value);
    }

    return (
        <div className="text-input">
            <label>{props.label}</label>
            <input value={props.value} onChange={value} required={props.isRequired} placeholder={props.placeholder} />
        </div>
    );
}

export default TextInput;