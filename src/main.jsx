import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Usuario from './components/Usuario.jsx'
import Produtos from './components/Produtos.jsx'
import Saudacao from './components/Saudacao.jsx'
import Card from './components/Card.jsx'
import Footer from './components/Footer.jsx'
import Status from './components/Status.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Usuario />
    <Produtos produtos = "geladeira" preco = "2.000" />
    <Produtos produtos = "Fiesta" preco = "20.000" />
    <Saudacao nome = "Bieldugrau" />
    <Card />
    <Footer ano = "© 2026" />
    <Status mensagem ="Olá mundo"/>
   


    
  </StrictMode>,
)
