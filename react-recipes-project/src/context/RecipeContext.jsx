import { useState, useRef, createContext } from "react";
const RecipeContext = createContext()
const RecipeProvider = ({ children }) => {
    const nextId = useRef(1)
    const [recipes, setRecipes] = useState(

        [{
            id: nextId.current++,
            name: "פסטה שמנת פטריות",
            prepTime: 30,
            ingredients: ["פסטה", "שמנת מתוקה", "פטריות", "שום", "מלח", "פלפל"],
            category: "חלבי",
            isFavorite: true

        },

        {
            id: nextId.current++,
            name: "שקשוקה עם גבינה בולגרית",
            prepTime: 25,
            ingredients: ["ביצים", "עגבניות", "בצל", "פלפל", "גבינה בולגרית", "שמן זית", "מלח", "פלפל"],
            category: "חלבי",
            isFavorite: false
        },
        {
            id: nextId.current++,
            name: "סלט ירקות קלאסי",
            prepTime: 15,
            ingredients: ["עגבנייה", "מלפפון", "גזר", "בצל", "שמן זית", "חומץ", "מלח", "פלפל"],
            category: "פרווה",
            isFavorite: true
        },
        {
            id: nextId.current++,
            name: "שניצל עוף",
            prepTime: 35,
            ingredients: ["חזה עוף", "קמח", "ביצה", "פירורי לחם", "שמן לטיגון", "מלח", "פלפל"],
            category: "בשרי",
            isFavorite: false
        },
        {
            id: nextId.current++,
            name: "פשטידת תרד וגבינות",
            prepTime: 40,
            ingredients: ["תרד", "גבינה צהובה", "גבינה בולגרית", "ביצים", "קמח", "שמן זית", "מלח", "פלפל"],
            category: "חלבי",
            isFavorite: true
        },
        {
            id: nextId.current++,
            name: "מרק עדשים",
            prepTime: 50,
            ingredients: ["עדשים", "בצל", "גזר", "סלרי", "שום", "מים", "מלח", "פלפל"],
            category: "פרווה",
            isFavorite: false
        },
        // {
        //     id: nextId.current++,
        //     name: "קבב על הגריל",
        //     prepTime: 60,
        //     ingredients: ["בשר טלה טחון", "בצל", "שום", "פטרוזיליה", "תבלינים", "שמן זית"],
        //     category: "בשרי",
        //     isFavorite: true
        // },
        // {
        //     id: nextId.current++,
        //     name: "פיצה מרגריטה",
        //     prepTime: 45,
        //     ingredients: ["בצק פיצה", "רוטב עגבניות", "גבינה מוצרלה", "עלי בזיליקום", "שמן זית"],
        //     category: "חלבי",
        //     isFavorite: false
        // },
        // {
        //     id: nextId.current++,
        //     name: "דייסת קואקר",
        //     prepTime: 15,
        //     ingredients: ["קוואקר ", " חלב", " סוכר", "קינמון "],
        //     category: "חלבי",
        //     isFavorite: true
        // }
        ]

    )

    const addRecipe = (recipe) => {
        setRecipes([...recipes, { ...recipe, id: nextId.current++ }])
    }

    const changeFavorite = (id) => {
        setRecipes(prev =>
            prev.map(recipe =>
                recipe.id === id
                    ? { ...recipe, isFavorite: !recipe.isFavorite }
                    : recipe
            )
        )
    }

    return (
        <RecipeContext.Provider value={{ recipes, setRecipes, addRecipe, changeFavorite }}>
            {children}
        </RecipeContext.Provider>
    );

}

export { RecipeContext, RecipeProvider }