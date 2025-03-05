import BookList from './components/BookList/BookLIst'
import BookForm from './components/BookForm/BookForm'
import Filter from './components/Filter/Filter'
import './App.css'
import Error from "./components/Error/Error.jsx";

function App() {
  return (
    <div className='app'>
      <header className='app-header'>
        <h1>BOOK LIBRARY APP</h1>
      </header>
      <main className='app-main'>
          <div className='app-left-column'>
            <BookForm/>
          </div>
        <div className='app-right-column'>
          <Filter/>
          <BookList/>
        </div>
      </main>
      <Error/>
    </div>
  )
}

export default App
