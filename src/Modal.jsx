export default function Modal({close}) {
  return (
    <div>
      <h1>Modal Component</h1>
      <p>This is a modal component.</p>
      <button onClick={close}>Close</button>
    </div>
  );
}
