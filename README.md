# ateliê lavi

e-commerce em desenvolvimento para velas aromáticas, home decor e itens personalizados.

## sobre

este projeto está sendo construído como uma loja virtual com visual clean, navegação simples e foco em experiência de produto.

a ideia é criar uma base bonita e funcional para catálogo, carrinho, checkout e integração com supabase.

## stack

- react
- vite
- typescript
- tailwind css
- react router
- supabase

## rodando localmente

clone o projeto e entre na pasta:

```bash
git clone https://github.com/seu-usuario/studio-aroma-store.git
cd studio-aroma-store
```

instale as dependências:

```bash
npm install
```

rode o ambiente de desenvolvimento:

```bash
npm run dev
```

## configuração de ambiente

crie um arquivo `.env` na raiz do projeto com estas variáveis:

```env
vite_supabase_url=sua_url_aqui
vite_supabase_anon_key=sua_chave_aqui
```

depois de criar ou alterar o `.env`, reinicie o servidor com:

```bash
npm run dev
```

## estrutura inicial

```txt
src/
  app/
  components/
  features/
  lib/
  router/
  styles/
  types/
  utils/
```

## próximos passos

- estruturar o projeto por features
- criar as tabelas no supabase
- montar catálogo e página de produto
- implementar carrinho
- criar checkout
- preparar painel admin mínimo

## observações

este projeto ainda está em fase inicial e deve evoluir junto com a modelagem do banco e o desenho da interface.

## autoria

feito por tibaji .✦ ݁˖
