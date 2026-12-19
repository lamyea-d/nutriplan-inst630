# nutriplan-inst630
INST 630 – Programming Human-Centered Interfaces

Created by: Lamyea Diyea

Project Overview:

NutriPlan is a nutrition and recipe suggestion web application designed to help users find meals based on their food preferences, allergies, cravings, and nutrition goals.

The goal of this project is to make exploring meal ideas easier and more personalized.

Features:

- Select nutrition goals, cravings, dietary preferences, and allergies.
- Save user preferences in the browser using localStorage.
- Enter and save optional vitamin D and hemoglobin values.
- Filter recipes based on selected preferences.
- View recipe ingredients and cooking instructions.
- Reset preferences and explore different recipes.
- Display a message when no recipes match the selected filters.

Technologies Used:

- HTML: Structures the website.
- CSS: Styles the website and supports responsive layouts.
- JavaScript: Handles user interactions, recipe filtering, and dynamic content.
- JSON: Stores the recipe information.
- localStorage: Saves user preferences and optional bloodwork notes in the browser.

How to Run the Website:

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if needed.
4. Right-click index.html and select Open with Live Server.
5. The website will open in your browser.

How It Works:

Users begin by selecting their nutrition goals, cravings, dietary preferences, and allergies.
JavaScript uses the matches() function to check which recipes meet those selections. The renderMeals() function then displays the matching recipes on the website.
Recipe information is stored in a separate JSON file and loaded using JavaScript's fetch() function.


Accessibility and Privacy:

NutriPlan includes labeled form fields, keyboard navigation support, and a responsive design.
Bloodwork information is optional and saved locally in the browser rather than sent to a server. However, browser localStorage is not appropriate for securely storing real medical records.
NutriPlan is a student prototype and does not provide medical advice or guarantee that recipes are safe for individuals with food allergies.

Limitations and Future Improvements:

- The website currently includes 18 sample recipes.
- Bloodwork values are saved but do not affect recipe recommendations.
- Recipe information and allergy filtering are for demonstration purposes.
- Future improvements could include more recipes, stronger privacy protections, additional accessibility testing, and medically reviewed nutrition guidance.
