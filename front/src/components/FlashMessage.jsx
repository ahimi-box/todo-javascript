import "./FlashMessage.css";

export default function FlashMessage({ message, type}) {
  if(!message) return null;
  return (
    <div className={`flash flash-${type}`}>
      {message}
    </div>
  );
}