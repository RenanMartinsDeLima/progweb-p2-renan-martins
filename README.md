# Cinema · Painel

Painel web em React para cadastrar clientes de um cinema e controlar os ingressos e assentos reservados.

## Links

- **Aplicação (Vercel):** https://progweb-p2-renan-martins-frontend-x.vercel.app
- **API (Render):** https://progweb-p1-renan-martins.onrender.com
- **Repositório do Projeto 1:** https://github.com/RenanMartinsDeLima/progweb-p1-renan-martins
- **Protótipo no Figma:** https://www.figma.com/design/C7PUsAOfiZ76a7vKL6J7YR/Projeto-2---Renan-Martins?node-id=0-1&t=fQZLT1N4FvLey3t7-1

## Como rodar na máquina

É preciso ter o Node 22.12 ou superior. A API fica no repositório do Projeto 1 e o frontend neste.

**1. API** (em um terminal, no repositório do Projeto 1):

```bash
cd progweb-p1-renan-martins/backend
npm install
npm run dev
```

No `backend/.env`, a variável `CORS_ORIGIN` precisa incluir `http://localhost:5173`.

**2. Frontend** (em outro terminal, neste repositório):

```bash
cd frontend
npm install
npm run dev
```

Depois, abra `http://localhost:5173`.

## Variável de ambiente

| Variável | Para que serve | Valor padrão |
|----------|----------------|--------------|
| `VITE_API_URL` | Endereço da API que o frontend chama | `http://localhost:3000` |

No deploy, ela é cadastrada na Vercel com a URL da API no Render, com `https://` e sem barra no final. Como o valor entra no site durante o build, é preciso fazer um novo deploy depois de alterá-la.

## Rotas

| Rota | O que mostra |
|------|--------------|
| `/` | Lista de clientes, com cadastro, edição e remoção |
| `/ingressos` | Lista de ingressos, com reserva (cliente e assento) e remoção |
| qualquer outra | Página não encontrada, com link para voltar aos clientes |

## Problemas do relatório de heurísticas

| Problema no Projeto 1 | Heurística | Situação no Projeto 2 |
|-----------------------|------------|-----------------------|
| Editar um ingresso criava um novo em vez de alterar o escolhido | 1 (visibilidade do status do sistema) | **Pendente:** a tela ainda não permite editar ingressos |
| A confirmação de remoção mostrava só o número | 6 (reconhecer em vez de lembrar) | **Parcial:** a remoção de cliente mostra o nome; a de ingresso ainda mostra o número |
| O campo de assento aceitava valores inválidos, sem indicar a faixa | 5 (prevenção de erros) | **Parcial:** só aceita inteiros de 1 a 50 e avisa no erro; falta a dica ao lado do campo |

## O que ficou de fora

- Edição de ingressos.
- Busca ou filtro nas listas.