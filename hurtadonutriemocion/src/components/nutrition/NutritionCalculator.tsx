import React, { useState } from 'react';

const NutritionCalculator: React.FC = () => {
    const [weight, setWeight] = useState<number>(0);
    const [height, setHeight] = useState<number>(0);
    const [age, setAge] = useState<number>(0);
    const [calories, setCalories] = useState<number | null>(null);

    const calculateCalories = () => {
        // Example calculation using the Mifflin-St Jeor Equation
        const bmr = 10 * weight + 6.25 * height - 5 * age + 5; // For men
        const dailyCalories = bmr * 1.2; // Sedentary activity level
        setCalories(dailyCalories);
    };

    return (
        <div>
            <h2>Nutritional Needs Calculator</h2>
            <div>
                <label>
                    Weight (kg):
                    <input
                        type="number"
                        value={weight}
                        onChange={(e) => setWeight(Number(e.target.value))}
                    />
                </label>
            </div>
            <div>
                <label>
                    Height (cm):
                    <input
                        type="number"
                        value={height}
                        onChange={(e) => setHeight(Number(e.target.value))}
                    />
                </label>
            </div>
            <div>
                <label>
                    Age:
                    <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(Number(e.target.value))}
                    />
                </label>
            </div>
            <button onClick={calculateCalories}>Calculate</button>
            {calories !== null && (
                <div>
                    <h3>Your daily caloric needs: {calories.toFixed(2)} calories</h3>
                </div>
            )}
        </div>
    );
};

export default NutritionCalculator;