import AppBar from './componnent/AppBar.jsx'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './componnent/Home.jsx';
import RecipeDetails from './componnent/RecipeDetails.jsx';
import Login from './componnent/Login.jsx';
import RecipeList from './componnent/RecipeList.jsx';
import { RecipeProvider } from './context/RecipeContext.jsx';
import { UserProvider } from './context/UserContext.jsx';
import AddRecipe from './componnent/AddRecipe.jsx';



function App() {

  return (

    <RecipeProvider>
      <UserProvider>
        <BrowserRouter>
          <AppBar />
          <Routes>
            <Route path="/AddRecipe" element={<AddRecipe />} />
            <Route path="/" element={<Home />} />
            <Route path="/RecipeList" element={<RecipeList />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/recipes/:id" element={<RecipeDetails />} />
          </Routes>
        </BrowserRouter>
      </UserProvider>
    </RecipeProvider>

  )
}

export default App
