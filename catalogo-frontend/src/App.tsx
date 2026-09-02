import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Movies from './pages/Movies'
import MoviesFormPage from './pages/MoviesFormPage'
import MainLayout from './components/layout/MainLayout'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path='/'
          element={
            <MainLayout>
              <Movies />
            </MainLayout>
          }
        />
        <Route
          path='/formulario-de-filmes'
          element={
            <MainLayout>
              <MoviesFormPage />
            </MainLayout>
          }
        />
        <Route
          path='/filmes/:movieId/editar'
          element={
            <MainLayout>
              <MoviesFormPage />
            </MainLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
