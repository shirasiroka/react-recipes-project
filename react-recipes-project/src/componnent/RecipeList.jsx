import { Link } from "react-router-dom";
import { RecipeContext } from '../context/RecipeContext'
import React, { useContext } from "react"

const RecipeList = () => {
    const { recipes, changeFavorite } = useContext(RecipeContext)

    return (
        <div className="recipe-container">
            <h2>רשימת המתכונים</h2>
            <div className="recipe-grid">
                {recipes.map(recipe => (

                    <Link key={recipe.id} to={`/recipes/${recipe.id}`} className="recipe-card">
                        <h3>{recipe.name}</h3>
                        <p>זמן הכנה: {recipe.prepTime} דקות</p>
                        <p>קטגוריה: {recipe.category}</p>
                        <button className = "favorite-btn" onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            changeFavorite(recipe.id)
                        }}>
                            {recipe.isFavorite ? "⭐" : "☆"}
                        </button>
                    </Link>

                ))}
            </div>

        </div>
    )
}

export default RecipeList