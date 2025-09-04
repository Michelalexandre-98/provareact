import { useState } from 'react';
import Banner from './componentes/Banner/Banner';
import Formulario from './componentes/Formulario/Formulario';
import Area from './componentes/Area/Area';

function App() {
  const [professores, setProfessores] = useState([]);

  const areas = [
    {
      nome: 'Computadores',
      corPrimaria: '#57c278',
      corSecundaria: '#d9f7e9'
    },
    {
      nome: 'Acessorios',
      corPrimaria: '#82cffa',
      corSecundaria: '#e8f8ff'
    },
    {
      nome: 'Impressoras',
      corPrimaria: '#a6d157',
      corSecundaria: '#f0f8e2'
    },
    {
      nome: 'Games',
      corPrimaria: '#e06b69',
      corSecundaria: '#fde7e8'
    }
  ];

  const listaAreas = areas.map(area => area.nome);
  
  const adicionaProduto = (produto) => {
    console.log(produto)
    const listaNova = produtos.slice();
    listaNova.push(produto)
    setProdutos(listaNova)

  }
  return (
    <div>
      <Banner />
      <Formulario areas={listaAreas} aoProfCadastrado={prof => adicionaProf(prof)} />

      {areas.map(area => (
        <Area
          key={area.nome}
          nome={area.nome}
          corPrimaria={area.corPrimaria}
          corSecundaria={area.corSecundaria}
          professores={professores.filter(prof => prof.area === area.nome)}
        />
      ))}
    </div>
  );
}

export default App;
