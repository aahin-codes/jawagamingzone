import { useState } from 'react'
import './gamesLibrary.css'
import {ps2GameLists, ps4GameLists, ps5GameLists} from '../../data/game.ts'

const GamesLibrary = () => {

  const [chooseConsole, setChooseConsole] = useState("All")

  const choosingConsole = (console:string) => {

    setChooseConsole(console)
  }

  const gamesList = [ ...ps2GameLists, ...ps4GameLists, ...ps5GameLists ];
  const filteredGames = chooseConsole === "All"
  ? gamesList
  : gamesList.filter(g => g.console === chooseConsole)

  return (
    <>
    <section className='games-library'>
        <div className="gb-1-wrapper">
            <small>Find your next adventure</small>
            <h1>
                <span>Every game,</span>
                 <br />
            <span>on the shelf.</span>
            </h1>
            {/* <p className='description'>Explore games available on our gaming PCs and consoles.</p> */}

            <div className="console-cta">
                <button className={chooseConsole === "All" ? "active" : ""} onClick={ ()=> choosingConsole("All")}>All</button>
                <button className={chooseConsole === "PS2" ? "active" : ""} onClick={ ()=> choosingConsole("PS2")}>PS2</button>
                <button className={chooseConsole === "PS4" ? "active" : ""} onClick={ ()=> choosingConsole("PS4")}>PS4</button>
                <button className={chooseConsole === "PS5" ? "active" : ""} onClick={ ()=> choosingConsole("PS5")}>PS5</button>
            </div>

            <div className="game-cards">
                {
                    filteredGames.map((game)=>(<div className="g-card" key={game.title + game.console}>
                    <img src={game.thumbnail} alt={game.thumbnail + "thumbnail"} />
                    <span className='console'>{game.console}</span>
                    <span className='title'>{game.title}</span>
                    <span className='players'>{game.players}</span>
                </div>))
                }
            </div>
            
        </div>
    </section>
    </>
  )
}

export default GamesLibrary