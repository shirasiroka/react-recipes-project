import { Link } from "react-router-dom"
function AppBar() {
    return (
        <div className="app-bar">
            <Link to="/AddRecipe">הוספת מתכון חדש</Link>
            <Link to="/RecipeList">רשימת המתכונים</Link>
            <Link to="/Login">התחברות</Link>
            <Link to="/">בית</Link>
        </div>
    )
}

export default AppBar
