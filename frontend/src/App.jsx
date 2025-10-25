import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import Header from './components/Header';
import CompanyList from './pages/CompanyList';
import CompanyDetail from './pages/CompanyDetail';


function App() {


  return (
    <>
      <Router>
        <div className='min-h-screen bg-gray-50'>
          <Header/>
          <main className='container mx-auto max-w-6xl p-4'>
            <Routes>
              <Route path="/" element={<CompanyList/>}  /> 
              <Route path="/company/:id" element={<CompanyDetail/>} />
            </Routes>

          </main>

        </div>

      </Router>
    </>
  )
}

export default App
