# Barber Booking

Aplicação web minimalista e extensível para gerenciamento de agendamentos de corte de cabelo.

Este repositório contém um servidor Node.js/Express que expõe uma API REST simples e um frontend estático em `public/` para criação, listagem e cancelamento de agendamentos.

Principais funcionalidades
- Agendar horários com campos: nome, telefone, data, hora, serviço e profissional.
- Listagem de agendamentos existentes.
- Cancelamento de agendamentos via API e UI.
- Seleção de profissionais (lista fixa no servidor, fácil de migrar para BD).
- Encaminhar confirmação via WhatsApp (link gerado no cliente).
- Página de login simples (autenticação local baseada em token no `localStorage`) para proteger a interface.

Arquitetura e arquitetura de arquivos
- `index.js` — servidor Express com endpoints REST.
- `data.json` — persistência local em JSON (simples, adequada para protótipos).
- `public/` — frontend estático (HTML/CSS/JS):
	- `index.html` — interface principal de agendamento.
	- `login.html` — página de login local.
	- `app.js`, `styles.css` — lógica e estilos.
- `package.json` — dependências e scripts.

Instalação e execução
1. Instale dependências:

```bash
cd /caminho/para/DesafioFinal
npm install
```

2. Inicie o servidor:

```bash
npm start
# para desenvolvimento com reload automático (requer nodemon):
npm run dev
```

3. Abra no navegador:

```
http://localhost:3000
```

Endpoints principais (API)

GET /api/bookings
- Descrição: lista todos os agendamentos.
- Resposta: 200 OK
- Exemplo de payload:

```json
[ {
	"id": "uuid",
	"name": "Fulano",
	"phone": "11999998888",
	"date": "2025-08-25",
	"time": "09:00",
	"service": "Corte",
	"professional": "p1",
	"createdAt": "2025-08-22T..."
} ]
```

POST /api/bookings
- Descrição: cria um novo agendamento.
- Body (JSON): `name`, `phone`, `date`, `time`, `service`, `professional`.
- Resposta: 201 Created com o objeto criado; 400 Bad Request quando faltar campo.

DELETE /api/bookings/:id
- Descrição: remove um agendamento por `id`.
- Resposta: 200 OK com o objeto removido, ou 404 se não encontrado.

GET /api/professionals
- Descrição: retorna a lista de profissionais (id, name). Atualmente uma lista fixa no servidor.

Formato dos dados
- Agendamento (booking):
	- id: string (UUID)
	- name: string
	- phone: string (números sugeridos sem formatação)
	- date: string (YYYY-MM-DD)
	- time: string (HH:MM)
	- service: string
	- professional: string (id do profissional)
	- createdAt: ISO timestamp

Autenticação (interface)
- O projeto inclui uma página de login simples (`public/login.html`) que armazena um token mínimo em `localStorage` para proteger a interface. Isto não é seguro para produção — é apenas uma camada de conforto para o protótipo.

Compartilhamento via WhatsApp
- O frontend gera links `https://wa.me/<telefone>?text=<mensagem>` com a mensagem de confirmação pré-preenchida. O telefone é limpo de caracteres não numéricos antes de gerar o link.

Persistência
- Os agendamentos são salvos em `data.json` no formato JSON. Para produção, recomenda-se migrar para um banco de dados (SQLite/Postgres/MongoDB) e remover escrita concorrente direta no arquivo.

Variáveis de ambiente e configurações
- Por simplicidade o projeto não exige variáveis de ambiente, mas você pode configurar `PORT` para alterar a porta padrão (3000):

```bash
PORT=4000 npm start
```

Segurança e limitações
- Persistência em arquivo não é segura nem escalável.
- Autenticação por `localStorage` é apenas demonstrativa; para produção use JWT/OAuth com HTTPS.
- Não há rate-limiting, validação profunda de telefone/data/hora, ou proteção contra concorrência — adicione middleware (express-rate-limit, helmet) e validações no servidor antes do deploy.

Deploy recomendado
- Containerize com Docker e rode em um provedor que suporte Node.js (Render, Railway, Heroku, VPS). Configure HTTPS e variáveis de ambiente.

Testes e CI
- A base atual não inclui testes automatizados. Recomenda-se adicionar testes unitários e de integração (Jest + Supertest) e CI com GitHub Actions.

Contribuição
- Sinta-se à vontade para abrir issues e PRs. Para alterações maiores, abra uma branch por feature e envie PR para revisão.

Checklist de melhorias sugeridas
- Migração para banco de dados.
- Autenticação real (JWT + refresh tokens).
- Validação e conflitos de horário.
- Testes automatizados e pipeline de CI/CD.
- Interface de administração para profissionais/horários.

Licença
- Este projeto está disponível sob a licença MIT — adapte conforme sua necessidade.

--------

Arquivo-chave
- Interface pública: `public/index.html`
- Servidor: `index.js`
- Persistência local: `data.json`

Se quiser, eu posso adicionar um `README` em inglês, configurar CI ou adicionar testes automatizados agora — diga qual opção prefere.
