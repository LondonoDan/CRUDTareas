import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Tareas from "./pages/tareas";



function App(){
  return(
     
    <Router>
      <Routes>
        <Route path="/" element={<Tareas/>} />
      </Routes>
    </Router>
  );
}

  export default App;