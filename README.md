# Select Field App

Projeto Next.js com um formulario simples, organizado para ficar facil de entender e evoluir.

Hoje ele ja vem com:

- `Next.js`
- `TypeScript`
- `Tailwind CSS`
- `react-hook-form`
- `zod`

## Objetivo

Este projeto foi montado para servir como base de formulario reutilizavel.

A ideia principal aqui e:

- manter os componentes separados por responsabilidade
- validar formulario com `zod`
- usar `useForm` para controlar os campos
- deixar a estrutura simples para futuras manutencoes

## Como executar

Entre na pasta do projeto:

```bash
cd select-field-app
```

Instale as dependencias, se necessario:

```bash
yarn
```

Rode o ambiente de desenvolvimento:

```bash
yarn dev
```

Depois abra no navegador:

```text
http://localhost:3000
```

Se a porta `3000` estiver ocupada, o Next.js usa outra porta automaticamente, como `3001`.

## Scripts

Dentro de `select-field-app`:

```bash
yarn dev
yarn build
yarn start
yarn lint
```

## Estrutura principal

```text
select-field-app/
  src/
    app/
      layout.tsx
      page.tsx
      globals.css
    componente/
      organismo/
        Field.tsx
        FieldError.tsx
        SectionCard.tsx
        SelectField.tsx
        helpers.ts
        index.ts
        types.ts
    lib/
      formulario-schema.ts
```

## Onde esta cada coisa

- `src/app/page.tsx`: pagina principal com o formulario
- `src/componente/organismo/Field.tsx`: campo generico com label e erro
- `src/componente/organismo/SelectField.tsx`: select reutilizavel
- `src/componente/organismo/SectionCard.tsx`: bloco visual para agrupar campos
- `src/lib/formulario-schema.ts`: validacao com `zod`

## Validacao do formulario

O formulario usa:

- `react-hook-form` para controle dos campos
- `zod` para schema e mensagens de erro
- `zodResolver` para conectar schema e formulario

Exemplo do fluxo atual:

- o schema define as regras
- o `useForm` usa esse schema
- os erros aparecem diretamente nos componentes

## Observacao

Os arquivos antigos fora de `select-field-app` nao fazem parte da estrutura principal do app em execucao. O projeto que deve ser usado e o que esta dentro da pasta `select-field-app`.
