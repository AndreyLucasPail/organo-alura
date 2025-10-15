import './Form.css';
import Input from '../Input';
import DropdownList from '../DropdownList';
import Button from '../Button';
import { useState } from 'react';


const Form = ({ registerEmployee, registerNewTeam, teams }) => {


    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [image, setImage] = useState("");
    const [team, setTeam] = useState("");
    const [teamName, setTeamName] = useState("");
    const [teamColor, setTeamColor] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        registerEmployee({ name, role, image, team });
        setName("");
        setRole("");
        setImage("");
        setTeam("");
    }

    return (
        <section className='form'>
            <form onSubmit={handleSubmit}>
                <h2>Preencha os dados para criar o card do colaborador.</h2>
                <Input
                    isRequired={true}
                    label="Nome"
                    placeholder="Digite seu nome"
                    value={name} whenChanged={value => setName(value)}
                />
                <Input
                    isRequired={true}
                    label="Cargo"
                    placeholder="Digite seu cargo"
                    value={role} whenChanged={value => setRole(value)}
                />
                <Input
                    label="Imagem"
                    placeholder="Informe o endereço da imagem"
                    value={image} whenChanged={value => setImage(value)}
                />
                <DropdownList
                    isRequired={true}
                    label="Time"
                    itens={teams}
                    value={team}
                    whenChanged={value => setTeam(value)}
                />
                <Button>
                    Criar Card
                </Button>
            </form>
            <form onSubmit={(e) => {
                e.preventDefault();
                registerNewTeam({ name: teamName, color: teamColor });
                setTeamName("");
                setTeamColor("");
            }}>
                <h2>Preencha os dados para criar um novo time.</h2>
                <Input isRequired={true}
                    label="Nome"
                    placeholder="Digite o nome do time"
                    value={teamName} whenChanged={value => setTeamName(value)}
                />
                <Input
                    isRequired={true}
                    type="color"
                    label="Cor"
                    placeholder="Digite a cor do time"
                    value={teamColor} whenChanged={value => setTeamColor(value)}
                />
                <Button>
                    Criar Um Novo Time
                </Button>
            </form>
        </section>
    );
}

export default Form;