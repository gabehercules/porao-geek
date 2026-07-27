# TODO: Refazer a autenticação com Better Auth

## Situação atual

A autenticação foi **removida** do projeto. O backend Strapi que a sustentava foi dropado, então tudo que
dependia dele virava código morto em runtime.

Removido em conjunto com o upgrade de dependências:

- `src/app/(authRoutes)/` — layout + páginas `entrar`, `cadastrar`, `recuperar-senha`, `redefinir-senha`
- `src/app/api/auth/[...nextauth]/route.ts` — handler do NextAuth v4 com `CredentialsProvider`
  apontando para `${NEXT_PUBLIC_STRAPI_API_URL}/auth/local`
- `src/app/api/user/` — `route.ts`, `forgot-password/`, `reset-password/`

Os formulários (`LogInForm`, `RegisterForm`, `ForgotPassword`, `ResetPassword`) já haviam sido apagados
antes, no commit `0404df5 cleanup`.

Nada disso foi perdido: tudo está no histórico do git. Para consultar a implementação antiga:

```bash
git show 0404df5:src/app/api/auth/\[...nextauth\]/route.ts   # handler do NextAuth
git show 0404df5~1 --stat                                    # os componentes de formulário
```

## Como refazer

Usar **[Better Auth](https://better-auth.com)** (`better-auth@1.6.25`) — decidido no lugar de NextAuth v4
(legado) e Auth.js v5 (em beta há muito tempo).

Pendências:

1. Definir o novo backend / banco de dados (o Strapi não volta).
2. Instalar e configurar o Better Auth, com o handler montado em `src/app/api/auth/[...all]/route.ts`.
3. Recriar as rotas de UI: `/entrar`, `/cadastrar`, `/redefinir-senha`.
4. Proteger as rotas em [`src/proxy.ts`](../src/proxy.ts) — hoje é um no-op, e o `matcher` está
   comentado logo abaixo, pronto para ser reativado. (Era `src/middleware.ts`; o Next 16 deprecou tanto o
   nome do arquivo quanto o do export, que agora é `proxy`.)
5. Limpar as variáveis de ambiente que sobraram em `.env.local`: `NEXTAUTH_SECRET` e
   `NEXT_PUBLIC_STRAPI_API_URL` não são mais usadas.

## Rotas que continuam de pé

`src/app/api/send/` (Resend) e `src/app/api/connections/exaroton/` não dependiam de auth e seguem
funcionando. A rota do exaroton está intencionalmente desativada — veja o comentário no topo do arquivo.
