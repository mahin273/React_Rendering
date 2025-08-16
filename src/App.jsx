
import './App.css'
import ButtonWithModal from './ButtonWithModal';
import RefactorComponent from './RefactorComponent';
import SlowComponent from './SlowComponent';


function App() {



  return (
    <>
      <RefactorComponent>
        <ButtonWithModal />
        <div>Something Done Here</div>
        <div>Something Done Here</div>

        <SlowComponent />
      </RefactorComponent>
    </>
  );
}

export default App
