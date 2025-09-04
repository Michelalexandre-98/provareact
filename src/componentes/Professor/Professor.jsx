import React from "react";
import "./Professor.css";
const Professor = ({ nome, preco} ) => {
    return (
        <div className="colaborador">
            <div className="cabecalho">
                <img src={props.preco} alt={props.nome} />
            </div>
            <div className="rodape">
                <h4>{props.nome}</h4>
                <h5>{props.preco}</h5>
            </div>
        </div>
    );
}
export default Professor;

