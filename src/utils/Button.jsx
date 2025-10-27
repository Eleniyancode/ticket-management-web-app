export default function Button({ style, onClick, children }) {
  return (
    <button onClick={onClick} className={style}>
      {children}
    </button>
  );
}
