import './App.css'
import Navbar from './components/Navbar'
import Manager from './components/Manager'
import Footer from './components/Footer'


function App() {
  return (
    <>
      <div className="h-screen overflow-hidden">

        {/* Navbar */}
        <div className="fixed top-0 w-full h-16 z-50">
          <Navbar />
        </div>

        {/* Scrollable middle */}
        <div
          className="overflow-y-auto"
          style={{
            height: "calc(100vh - 144px)",
            marginTop: "64px"
          }}
        >
          <Manager />
        </div>

        {/* Footer */}
        <div className="fixed bottom-0 w-full h-20">
          <Footer />
        </div>

      </div>
    </>
  )
}

export default App
