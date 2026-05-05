import { RecipeContext } from "../context/RecipeContext"
import { useState, useContext } from "react"

function AddRecipe() {
    const { addRecipe } = useContext(RecipeContext)

    const [name, setName] = useState("")
    const [prepTime, setPrepTime] = useState("")
    const [category, setCategory] = useState("")
    const [ingredients, setIngredients] = useState("")
    const [isFavorite, setIsFavorite] = useState(false)

    const saveRecipe = () => {
        const newRecipe = {
            name,
            prepTime: Number(prepTime),
            category,
            ingredients: ingredients.split(",").map(i => i.trim()).filter(i => i !== ""),
            isFavorite
        }
        if (!name.trim() | !prepTime.trim() | !category.trim() | !ingredients.trim()) {
            alert("שדות חובה");
            return;
        }
        addRecipe(newRecipe)
        alert("המתכון נוסף בהצלחה!")
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <h2>הוספת מתכון חדש</h2>
                <div>
                    <label>שם מתכון:</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div>
                    <label>זמן הכנה:</label>
                    <input type="number" value={prepTime} onChange={(e) => setPrepTime(e.target.value)} />
                </div>
                <div>
                    <label>קטגוריה:</label>
                    <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} />
                </div>
                <div>
                    <label>מרכיבים:</label>
                    <input type="text" value={ingredients} onChange={(e) => setIngredients(e.target.value)} />
                </div>
                <button onClick={saveRecipe}>הוספה</button>
            </div>
        </div>
    )
}

export default AddRecipe
