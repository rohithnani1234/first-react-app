import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Header() {
  return (
    <header className="header">
      <h1>Welcome to My React App</h1>
      <p>Learning Components the Gen Z Way</p>
    </header>
  )
}

function Content() {
  return (
    <main className="content">
      <h2>About This App</h2>
      <p>
        This React app is made up of multiple reusable components — Header, Content, and Footer.
      </p>

      <div className="media-section">
        <img src="https://source.unsplash.com/400x250/?coding" alt="Coding" />
        <audio controls>
          <source src="https://www.w3schools.com/html/horse.mp3" type="audio/mpeg" />
        </audio>
        <video controls width="400">
          <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
        </video>
      </div>
    </main>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} My React App | Built with and React</p>
    </footer>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
          <div className="app-container">
          <Header />
          <Content />
          <Footer />
        </div>
        
    </>
  )
}

export default App
