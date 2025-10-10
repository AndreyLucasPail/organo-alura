import './Form.css';
import TextInput from '../TextInput';
import DropdownList from '../DropdownList';
import Button from '../Button';
import { useState } from 'react';


const Form = (props) => {

    const items = ['Programação', 'Front-End', 'Data Science', 'Devops', 'UX e Design', 'Mobile', 'Inovação e Gestão'];

    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [image, setImage] = useState("");
    const [team, setTeam] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        props.registerEmployee({ name, role, image, team });
    }

    return (
        <section className='form'>
            <form onSubmit={handleSubmit}>
                <h2>Preencha os dados para criar o card do colaborador.</h2>
                <TextInput isRequired={true} label="Nome" placeholder="Digite seu nome" value={name} whenChanged={value => setName(value)} />
                <TextInput isRequired={true} label="Cargo" placeholder="Digite seu cargo" value={role} whenChanged={value => setRole(value)} />
                <TextInput label="Imagem" placeholder="Informe o endereço da imagem" value={image} whenChanged={value => setImage(value)} />
                <DropdownList isRequired={true} label="Time" itens={items} value={team} whenChanged={value => setTeam(value)} />
                <Button>
                    Criar Card
                </Button>
            </form>
        </section>
    );
}

export default Form;