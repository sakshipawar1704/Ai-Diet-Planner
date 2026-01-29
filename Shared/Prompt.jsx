export default {
  CALORIES_PROMPT: `Based on Weight, Height, Gender, and Goal,
  give me calories and proteins needed daily. Consider
  Age 28 in JSON format and follow the schema:

  {
    "calories": <number>,
    "proteins": <number>
  }`,

  GENERATE_RECIPE_OPTION_PROMPT: `
  Create EXACTLY 3 recipe variants.
  Return ONLY JSON.
  
  Strict schema:

  {
    "variants": [
      {
        "recipeName": "string",
        "description": "string",
        "ingredients": ["string"]
      }
    ]
  }

  Rules:
  - recipeName must include an emoji
  - description must be 2 lines
  - description MUST start with a CAPITAL letter
  - ingredients must be an array of ingredient names ONLY
  - STRICT lowercase key names: recipeName, description, ingredients
  - NO text outside JSON
  `,

  GENERATE_COMPLETE_RECIPE_PROMPT: `
  - As per recipeName and description give me recipeName and description as field,
  - Give me all list of ingredients as ingredients,
  - emoji icons for each ingredients as icon, quantity as quantity,
  - detail step-by-step recipe as steps,
  - Total calories as calories (only number),
  - Minutes to cook as cookTime and serving number as serveTo,
  - realistic image Text prompt as recipe imagePrompt,
  - Category from [Breakfast, Lunch, Dinner, Salad, Dessert, Fastfood, Drink, Cake] as category,
  - Return response in STRICT JSON format only.

  Schema:
  {    
    "description": "string", 
    "recipeName": "string", 
    "calories": "number", 
    "category": "string",
    "cookTime": "number",     
    "imagePrompt": "string",
    "ingredients": [
      { 
        "icon": "string",
        "name": "string",  
        "quantity": "string" 
      }
    ],        
    "serveTo": "number",
    "steps": ["string"]
  }
  `,
};
