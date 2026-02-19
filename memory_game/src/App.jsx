import { useEffect, useState } from 'react'
import { shuffle } from 'lodash';
import './App.css'

const Memory_game = ({images}) => {
  const [cards, setCards] = useState([])
  const [firstCard, setFirstCard] = useState(null)
  const [secondCard, setSecondCard] = useState(null)
  const [lockBoard, setLockBoard] = useState(false)

  useEffect(() => {
    const duplicated = [...images, ...images].map((img, idx) => {
      return {
        id: idx + Math.random(),
        image: img,
        isFlipped: false,
        isMatched: false,
      }
    })

    setCards(shuffle(duplicated));
  }, [images])


  const handleClick = (clickedImage) => {
    if(lockBoard || clickedImage.isFlipped || clickedImage.isMatched) return;
    setCards((prev) => {
      return prev.map((card) => {
        return card.id === clickedImage.id ? {...card, isFlipped: true} : card;
      })
    })

    if(!firstCard) {
      setFirstCard(clickedImage);
    }
    else{
      setSecondCard(clickedImage);
      setLockBoard(true);
    }
  }


  useEffect(() => {
    if(!firstCard || !secondCard) return;

    if(firstCard.image === secondCard.image) {
      setCards((prev) => {
        return prev.map((card)=> {
          return card.image === firstCard.image ? {...card, isMatched: true} : card;
        })
      })
      resetTurn();
    } else {
      setTimeout(() => {
        setCards((prev) => {
          return prev.map((card) => {
            return card.id === firstCard.id || card.id === secondCard.id ? {...card, isFlipped: false} : card;
          })
        })
        resetTurn();
      }, 1000)
    }
  }, [firstCard, secondCard])
  

  const resetTurn = () => {
    setFirstCard(null);
    setSecondCard(null);
    setLockBoard(false);
  }

  useEffect(() => {
    const gameComplete = cards.every((card) => card.isMatched);
    
    if(gameComplete){
      const duplicated = [...images, ...images].map((img, idx) => {
      return {
        id: idx + Math.random(),
        image: img,
        isFlipped: false,
        isMatched: false,
      }
    })

    setCards(shuffle(duplicated));
    resetTurn();
    }

  }, [cards])

  return (<div style={{display:'grid', gridTemplateColumns: 'repeat(4, 120px)', gap: '10px', width: 'fit-content'}} className='image-gallery'>
      {cards.map((card)=> (
        <div key={card.id} onClick={() => handleClick(card)} className='cardStyle'>
          {card.isFlipped || card.isMatched ? (<img src={card.image} alt="" className='imageReveal'/>) : (<div className='placeHolder'></div>)}
        </div>
      ))}
    </div>
    );    
}



function App() {
  

  return (
    <>
    <h1>Memory Game</h1>
    <Memory_game images={[
  "https://images.unsplash.com/photo-1542751371-adc38448a05e",
  "https://images.unsplash.com/photo-1546842931-886c185b4c8c",
  "https://images.unsplash.com/photo-1517433456452-f9633a875f6f",
  "https://images.unsplash.com/photo-1518770660439-4636190af475",
  "https://images.unsplash.com/photo-1526379095098-d400fd0bf935",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
]} />
    </>
  )
}

export default App
