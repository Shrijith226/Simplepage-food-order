import Navbar from "./components/Navbar";
import MobNavbar from "./components/MobNavbar";
import Hero from "./components/Hero"
import Category from "./components/Category";


const App = () => {
  return (
   <main>
    <Navbar />
    <MobNavbar/>
    <Hero />
    <Category />
   </main>
  )
}

export default App