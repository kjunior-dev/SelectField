/* Função de Error */
function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-sm text-destructive">{message}</p>;
}

/* Função de Select */
function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder = "Selecionar",
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
}) {
  const safeOptions = options.filter(
    (option) => option.value && option.value.trim() !== ""
  );

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {safeOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldError message={error} />
    </div>
  );
}

/* O uso desta componente pode ser feito assim: */
return (
 <SelectField
    label="Disponibilidade do horario *"
    value={watch("disponibilidade_horario")}
    onChange={(value) =>
      setValue("disponibilidade_horario", value, { shouldValidate: true })
    }
    options={disponibilidadeOptions}
    error={errors.disponibilidade_horario?.message}
/> 
)
 