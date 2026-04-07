# SelectField

Componente React para renderizar um campo de seleção reutilizável com `label`, lista de opções, placeholder e mensagem de erro.

## O que ele faz

`SelectField` centraliza a estrutura básica de um select:

- Exibe um rótulo com `Label`.
- Renderiza as opções recebidas em `options`.
- Chama `onChange` quando o usuário seleciona um valor.
- Mostra uma mensagem de erro opcional abaixo do campo.
- Remove automaticamente opções com `value` vazio antes de renderizar.

## Props

| Prop | Tipo | Obrigatória | Descrição |
| --- | --- | --- | --- |
| `label` | `string` | Sim | Texto exibido acima do campo. |
| `value` | `string` | Sim | Valor selecionado atualmente. |
| `onChange` | `(value: string) => void` | Sim | Função chamada quando o valor muda. |
| `options` | `SelectOption[]` | Sim | Lista de opções do select. |
| `placeholder` | `string` | Não | Texto exibido quando nenhum valor foi selecionado. O padrão é `"Selecionar"`. |
| `error` | `string` | Não | Mensagem de erro exibida abaixo do campo. |

## Formato das opções

O componente espera que cada item de `options` tenha pelo menos `label` e `value`:

```ts
type SelectOption = {
  label: string;
  value: string;
};
```

Opções com `value` vazio ou composto apenas por espaços são ignoradas:

```tsx
const safeOptions = options.filter(
  (option) => option.value && option.value.trim() !== ""
);
```

## Exemplo de uso

```tsx
const disponibilidadeOptions = [
  { label: "Manhã", value: "manha" },
  { label: "Tarde", value: "tarde" },
  { label: "Noite", value: "noite" },
];

return (
  <SelectField
    label="Disponibilidade do horário *"
    value={watch("disponibilidade_horario")}
    onChange={(value) =>
      setValue("disponibilidade_horario", value, { shouldValidate: true })
    }
    options={disponibilidadeOptions}
    error={errors.disponibilidade_horario?.message}
  />
);
```

## Observações

Este componente depende de componentes externos como `Label`, `Select`, `SelectTrigger`, `SelectValue`, `SelectContent` e `SelectItem`. Eles precisam estar importados no arquivo onde `SelectField` for usado ou definido.
