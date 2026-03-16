import Header from './components/Header';
import WayToTeach from './components/WayToTeach';
import Button from './components/Button/Button';
import { useState } from 'react';
import { ways } from './data';

export default function App() {

  const [content, setContent] = useState('Press the button')

  // const stateArray = useState('Press the button')
  
  // console.log(stateArray)

  // let content = 'Press the button'
  // const content = stateArray[0]
  // const setContent = stateArray[1]

  console.log('app compon render')

  function handleClick(type){
    // console.log('clicked', type)
    setContent(type)
    // content = type
  }

  return (
    <div>
      <Header />

      <main>
        <section>
          <h3>Наш подход к обучению</h3>

          <ul>
            <WayToTeach title={ways[0].title} description={ways[0].description} />
            <WayToTeach {...ways[1]} />
            <WayToTeach {...ways[2]} />
            <WayToTeach {...ways[3]} />
          </ul>
        </section>
        <section>
          <h3>Чем мы отличаемся от других</h3>
          {/* <Button onClick={handleClick}>Подход</Button> */}
          <Button onClick={()=>handleClick('way')}>Подход</Button>
          <Button onClick={()=>handleClick('easy')}>Доступность</Button>
          <Button onClick={()=>handleClick('program')}>Концентрация</Button>

          {/* <Button />e */}
          <p>{content}</p>
        </section>
      </main>
    </div>
  );
}

// export default App;
