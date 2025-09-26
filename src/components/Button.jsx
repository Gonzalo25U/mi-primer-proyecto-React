export default function Button({ texto, color, tamaño, enlace }) {
  const sizes = {
    sm: "btn-sm",
    md: "",
    lg: "btn-lg",
  };

  return (
    <a href={enlace} className={`btn ${color} ${sizes[tamaño]}`}>
      {texto}
    </a>
  );
}
