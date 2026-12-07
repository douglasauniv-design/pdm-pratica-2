# Cadastro de Pets — Prática de Implementação 2

App em Expo (React Native + TypeScript) com login e cadastro de pets (CRUD). Os dados ficam no PocketBase e o app conversa com ele por uma API REST, usando Axios.

## O que o app faz

- Login com e-mail e senha (fluxo público) e área restrita com a lista de pets.
- Cadastro, edição e exclusão de pets. Cada tutor só vê os próprios pets.
- A sessão fica salva no aparelho: ao reabrir o app, ele entra direto na lista.

## 1. Subir o PocketBase

1. Baixe o PocketBase para o seu sistema em https://pocketbase.io/docs/ (testado com a versão 0.40.6).
2. Descompacte e coloque o executável dentro da pasta `pocketbase/` deste projeto, ao lado da pasta `pb_migrations/`.
3. Abra um terminal na pasta `pocketbase/` e rode:

```bash
./pocketbase serve        # Linux e macOS
.\pocketbase.exe serve    # Windows
```

Na primeira vez, as migrações da pasta `pb_migrations/` criam a coleção `pets`, com as regras de acesso, e um usuário de teste:

- e-mail: `tutor@exemplo.com`
- senha: `pets1234`

Para ver os dados no painel (http://127.0.0.1:8090/_/), crie um superusuário pelo link que aparece no terminal.

## 2. Rodar o app

```bash
npm install
npx expo start
```

- **Navegador** (tecla `w`): funciona direto com o PocketBase em `localhost`.
- **Emulador Android** (tecla `a`): o app já usa `10.0.2.2`, que é o `localhost` do computador visto de dentro do emulador.
- **Celular físico**: troque o endereço em `src/services/api.ts` pelo IP do computador (ex.: `http://192.168.0.10:8090/`) e suba o PocketBase com `./pocketbase serve --http=0.0.0.0:8090`.

## 3. Testes

```bash
npm test
```

São 6 arquivos de teste (Jest + React Native Testing Library), nas pastas `__tests__`: validação, conversão de tipos e mensagens de erro, e os componentes `FormInput`, `FormButton` e `PetCard`.

## Estrutura

```text
app/                          rotas do Expo Router
  _layout.tsx                 AuthContextProvider + Stack.Protected (escolhe o fluxo pelo token)
  (auth)/login.tsx            fluxo de autenticação (público)
  (app)/index.tsx             fluxo restrito: lista de pets
  (app)/pets/new.tsx          cadastro
  (app)/pets/[id].tsx         edição
src/
  contexts/AuthContext.tsx    usuário, token, login e logout
  services/                   instância do Axios e chamadas à API
  screens/                    telas, cada uma com seu styles.ts
  components/                 componentes reutilizáveis, cada um com seu styles.ts
  helpers/                    validação, conversões, mensagens, Async Storage
  types/                      tipos Pet, User e ListResult
pocketbase/pb_migrations/     coleção pets e usuário de teste
```
