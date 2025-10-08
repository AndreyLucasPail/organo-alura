import './Form.css';
import TextInput from '../TextInput';
import DropdownList from '../DropdownList';


const Form = () => {

    const items = ['Programação', 'Front-End', 'Data Science', 'Devops', 'UX e Design', 'Mobile', 'Inovação e Gestão'];

    return (
        <section className='form'>
            <form>
                <h2>Preencha os dados para criar o card do colaborador.</h2>
                <TextInput label="Nome" placeholder="Digite seu nome" />
                <TextInput label="Cargo" placeholder="Digite seu cargo" />
                <TextInput label="Imagem" placeholder="Informe o endereço da imagem" />
                <DropdownList label="Time" itens={items} />
            </form>
        </section>
    );
}

export default Form;