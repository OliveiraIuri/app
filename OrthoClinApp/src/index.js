
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './index.css';

function Home() {
  return (
    <div className="p-4 grid gap-4">
      <h1 className="text-2xl font-bold mb-2">OrthoClin App</h1>
      <div className="grid gap-2">
        <Link to="/agenda"><button className="p-2 rounded-2xl bg-blue-500 text-white">Agenda</button></Link>
        <Link to="/mensagens"><button className="p-2 rounded-2xl bg-green-500 text-white">Mensagens</button></Link>
        <Link to="/orientacoes"><button className="p-2 rounded-2xl bg-yellow-500 text-white">Orientações</button></Link>
        <Link to="/perfil"><button className="p-2 rounded-2xl bg-purple-500 text-white">Perfil</button></Link>
      </div>
    </div>
  );
}

function Agenda() {
  const [consultas, setConsultas] = useState([]);
  const [novaConsulta, setNovaConsulta] = useState('');

  const adicionarConsulta = () => {
    if(novaConsulta.trim() !== '') {
      setConsultas([...consultas, novaConsulta]);
      setNovaConsulta('');
    }
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Agenda</h2>
      <input type="text" value={novaConsulta} onChange={e=>setNovaConsulta(e.target.value)} placeholder="Nova consulta" className="p-1 border rounded mr-2"/>
      <button onClick={adicionarConsulta} className="p-1 bg-blue-500 text-white rounded">Adicionar</button>
      <ul className="mt-2 list-disc list-inside">
        {consultas.map((c,i)=><li key={i}>{c}</li>)}
      </ul>
    </div>
  );
}

function Mensagens() {
  const [mensagens, setMensagens] = useState([]);
  const [novaMsg, setNovaMsg] = useState('');

  const enviarMensagem = () => {
    if(novaMsg.trim() !== '') {
      setMensagens([...mensagens, novaMsg]);
      setNovaMsg('');
    }
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Mensagens</h2>
      <input type="text" value={novaMsg} onChange={e=>setNovaMsg(e.target.value)} placeholder="Escreva uma mensagem" className="p-1 border rounded mr-2"/>
      <button onClick={enviarMensagem} className="p-1 bg-green-500 text-white rounded">Enviar</button>
      <ul className="mt-2 list-disc list-inside">
        {mensagens.map((m,i)=><li key={i}>{m}</li>)}
      </ul>
    </div>
  );
}

function Orientacoes() {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Orientações</h2>
      <ul className="list-disc list-inside">
        <li>Use o fio dental diariamente.</li>
        <li>Evite alimentos muito duros ou pegajosos.</li>
        <li>Mantenha consultas de manutenção em dia.</li>
      </ul>
    </div>
  );
}

function Perfil() {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Perfil</h2>
      <input type="text" value={nome} onChange={e=>setNome(e.target.value)} placeholder="Nome" className="p-1 border rounded mr-2"/>
      <input type="text" value={cpf} onChange={e=>setCpf(e.target.value)} placeholder="CPF" className="p-1 border rounded mr-2"/>
      <p className="mt-2">Nome: {nome}</p>
      <p>CPF: {cpf}</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agenda" element={<Agenda />} />
        <Route path="/mensagens" element={<Mensagens />} />
        <Route path="/orientacoes" element={<Orientacoes />} />
        <Route path="/perfil" element={<Perfil />} />
      </Routes>
    </Router>
  );
}

const container = document.getElementById('root');
import { createRoot } from 'react-dom/client';
const root = createRoot(container);
root.render(<App />);
