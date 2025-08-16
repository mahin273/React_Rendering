import  useModalDialogue  from "./hooks/useModalDialogue";
import Modal from "./Modal";

export default function ButtonWithModal() {

  const { isOpen, open, close } = useModalDialogue();

  return (
    <>
      <button onClick={open}>Modal</button>
      {isOpen && <Modal close={close}/>}
    </>
  )

}
