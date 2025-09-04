import React, { useState } from "react";
import './Formulario.css';
import CampoTexto from "../CampoTexto/CampoTexto";
import ListaSuspensa from "../ListaSuspensa/ListaSuspensa";
import Botao from "../Botao/Botao";
const Formulario = (props) => {
 
    // Criando os estados...
    const [nome, setNome] = useState('')
    const [preco, setPreco] = useState('')
    const [area, setArea] = useState('Computadores')
    const aoSalvar = (evento) => {
        evento.preventDefault()
        props.aoProfCadastrado(
            {
                "nome": nome,
                "preco": preco,
                "area": area
            }
        );
    }

    return (
        <section className="formulario">
            <form
                onSubmit={aoSalvar}>
                <h2>Dados do Produto:</h2>
                <CampoTexto
                    label="Nome"
                    placeholder="Digite o nome"
                    valor={nome}
                    aoAlterado={valor => setNome(valor)}
                />
                <CampoTexto
                    label="Preço"
                    placeholder="Digite o preço"
                    valor={preco}
                    aoAlterado={valor => setPreco(valor)}
                />
                <ListaSuspensa
                    label="Áreas"
                    itens={props.areas}
                    aoAlterado={valor => setArea(valor)}
                />
                <Botao>Inserir Produto</Botao>
            </form>
        </section>
    )
}
export default Formulario