export default function FormField({
  label,
  name,
  error,
  value,
  onChange,
  options,
  type = "text",
  ...props
}) {
  const shared = {
    id: name,
    name,
    onChange,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? name + "-error" : undefined,
    ...props,
  };
  let control;
  if (options)
    control = (
      <select {...shared} value={value}>
        {options.map(([id, text]) => (
          <option key={id} value={id}>
            {text}
          </option>
        ))}
      </select>
    );
  else if (type === "textarea") control = <textarea rows={4} {...shared} value={value} />;
  else if (type === "checkbox") control = <input type="checkbox" {...shared} checked={value} />;
  else control = <input type={type} {...shared} value={value} />;
  return (
    <div className="field">
      {type === "checkbox" ? (
        <label className="check">
          {control}
          {label}
        </label>
      ) : (
        <>
          <label htmlFor={name}>{label}</label>
          {control}
        </>
      )}
      {error && (
        <span className="error" id={name + "-error"}>
          {error}
        </span>
      )}
    </div>
  );
}
