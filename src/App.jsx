
import { useState,memo, useCallback, useMemo } from 'react';
import './App.css'
import SlowComponent from './SlowComponent';
import Modal from './Modal';
import AnotherSlowComponent from './AnotherSlowComponent';

const MemoisedSlowComponent = memo(function ModifiedSlowComponent({time,custom}) {
  return (<SlowComponent time={time} custom={custom} />
  );
})

const MemoAnotherComponent = memo(AnotherSlowComponent)

function App() {

  const [isOpen, setIsOpen] = useState(false)

  const someFunction = useCallback(() => { }, [])

  const timeArray = useMemo(() => { return [1000]; }, [])

  function Child() {
    return <div>Child Component</div>;

  }

  const memoChild = useMemo(()=><Child />,[])


  return (
    <>
      <button onClick={() => setIsOpen(true)}>Modal</button>
      {isOpen && <Modal close={() => setIsOpen(false)} />}
      <div>Something Done Here</div>
      <div>Something Done Here</div>
      {/* <MemoisedSlowComponent time={timeArray} custom={someFunction} /> */}
      <MemoAnotherComponent>
      {memoChild}
      </MemoAnotherComponent>
    </>
  );
}

export default App
