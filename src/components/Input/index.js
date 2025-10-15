import { useState } from 'react';
import './Input.css'

const Input = ({ type = "text", label, value, whenChanged, isRequired = false, placeholder }) => {
    return (
        <div className={`input-${type}`}>
            <label>{label}</label>
            <input
                type={type}
                value={value}
                onChange={event => whenChanged(event.target.value)}
                required={isRequired}
                placeholder={placeholder}
            />
        </div>
    );
}

export default Input;