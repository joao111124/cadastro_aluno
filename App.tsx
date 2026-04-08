import { useState } from "react";
import axios from "axios";
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [CPF, setCPF] = useState("");
  const [senha, setSenha] = useState("");

  const cadastrarAluno = async () => {
    try {
      const resposta = await axios.post("http://localhost:3001/alunos", {
        nome,
        email,
        telefone,
        CPF, 
        senha
      });

      setMensagem(resposta.data.mensagem);
      setNome("");
      setEmail("");
      setTelefone("");
      setCPF("");
      setSenha("");
    } catch (erro) {
      console.error("Erro ao cadastrar aluno:", erro);
      setMensagem("Erro ao cadastrar aluno.");
    }
  };


  return (

  <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
    
    <div className="text-center">
      
      <h2 className="mb-4">Cadastro do Aluno</h2>

      <div className="card p-4 shadow bg-white text-white" style={{ width: "350px", borderRadius: "15px" }}>
        
        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        
          <label>Nome</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Email</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />
          <label>Telefone</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="CPF"
            value={CPF}
            onChange={(e) => setCPF(e.target.value)}
          />
          <label>CPF</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
          <label>Senha</label>
        </div>

        <button 
        className="btn w-100"
        style={{
        backgroundColor: "rgb(31, 31, 31)",
        color: "#fff",
        border: "1px solid #333"
  }}
  onClick={cadastrarAluno}
>
  Cadastrar
</button>

        <p className="mt-3 text-success">{mensagem}</p>
      </div>
    </div>
  </div>

  );
}

export default App;


