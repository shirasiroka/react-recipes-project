
import { RecipeContext } from '../context/RecipeContext'
import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from 'react';

function RecipeDetails() {
    const { id } = useParams();
    const { recipes } = useContext(RecipeContext);

    const [recipe, setRecipe] = useState(null);

    useEffect(() => {
        const foundRecipe = recipes.find(r => r.id === Number(id));
        setRecipe(foundRecipe);
    }, [id, recipes]);
    if (!recipe) {
        return <div>טוען...</div>;
    }
    return (
        <div className="recipe-details-container">
            <div className="recipe-details-card">
                <h2>{recipe.name}</h2>
                <p>זמן הכנה: {recipe.prepTime} דקות</p>
                <p>קטגוריה: {recipe.category}</p>
                <h3>מרכיבים:</h3>
                <ul>
                    {recipe.ingredients.map((ingredient, index) => (
                        <li key={index}>{ingredient}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default RecipeDetails;