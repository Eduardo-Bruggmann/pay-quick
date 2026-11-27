const express = require('express')
const app = express()

app.use(express.json())

let usuarios = [
  {
    id: 1,
    nome: 'Ana Souza',
    email: 'ana@email.com',
    cpf: '12345678900',
    idade: 22,
  },
]

let pagamentos = [{ id: 101, usuario_id: 1, valor: 150.0, status: 'PAGO' }]

// USUÁRIOS
app.post('/v1/usuarios', (req, res) => {
  const { nome, email, cpf, idade } = req.body
  const novoUsuario = { id: usuarios.length + 1, nome, email, cpf, idade }

  if (idade < 18)
    return res
      .status(400)
      .json({ message: 'A idade deve ser maior que ou igual a 18 anos' })

  usuarios.push(novoUsuario)
  return res.status(201).json(novoUsuario)
})

app.get('/v1/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const usuario = usuarios.find(u => u.id === id)

  if (!usuario)
    return res.status(404).json({ message: 'Usuário não encontrado' })
  return res.status(200).json(usuario || null)
})

app.put('/v1/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const usuario = usuarios.find(u => u.id === id)
  if (usuario) {
    usuario.nome = req.body.nome || usuario.nome
    usuario.email = req.body.email
  }
  return res.status(200).json(usuario)
})

app.delete('/v1/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const usuario = usuarios.find(u => u.id === id)

  if (!usuario)
    return res.status(404).json({ message: 'Usuário não encontrado' })

  return res
    .status(200)
    .json({ mensagem: `Usuário ${usuario.nome} removido com sucesso` })
})

// PAGAMENTOS
app.post('/v1/pagamentos', (req, res) => {
  const { usuario_id, valor } = req.body

  if (!valor || valor <= 0)
    return res
      .status(400)
      .json({ message: 'O valor do pagamento deve ser superior a zero' })

  const novoPagamento = {
    id: pagamentos.length + 101,
    usuario_id,
    valor,
    status: 'PAGO',
  }
  pagamentos.push(novoPagamento)
  return res.status(201).json(novoPagamento)
})

app.get('/v1/pagamentos', (req, res) => {
  return res.status(200).json(pagamentos)
})

app.put('/v1/pagamentos/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const pagamento = pagamentos.find(p => p.id === id)
  if (
    !pagamento ||
    pagamento.status !== 'PAGO' ||
    pagamento.status !== 'PENDENTE' ||
    pagamento.status !== 'CANCELADO'
  )
    return res
      .status(400)
      .json({ message: 'Status inválido. (PAGO, PENDENTE ou CANCELADO)' })

  pagamento.status = req.body.status
  return res.status(200).json(pagamento)
})

app.delete('/v1/pagamentos/:id', (req, res) => {
  const id = parseInt(req.params.id)
  pagamentos = pagamentos.filter(p => p.id !== id)
  return res.status(200).json({ mensagem: 'Registro de pagamento excluído' })
})

module.exports = app
