# Drink Randomizer

A simple web application that suggests a random cocktail to drink! It fetches data from TheCocktailDB API and displays the drink's name, image, ingredients, and instructions.

## Features
- Fetches a random drink on every page load.
- Displays an image of the cocktail.
- Lists all ingredients and their corresponding measurements.
- Clear instructions on how to prepare the drink.

## Built With
- **Node.js**: JavaScript runtime environment.
- **Express.js**: Fast, minimalist web framework for Node.js.
- **EJS**: Embedded JavaScript templates for the frontend.
- **Axios**: Promise-based HTTP client for the browser and Node.js.
- **Body-parser**: Node.js body parsing middleware.
- **TheCocktailDB API**: External API for drink data.

## Requirements

- **Node.js**: The runtime environment that executes JavaScript outside of a web browser. Download it from [nodejs.org](https://nodejs.org/). (NPM is included in the installation)

## Installation

1.  **Clone the repository**
2.  **Install dependencies**:
    ```bash
    npm install
    ```

## Running the Application

To start the server, run:
```bash
node index.js
```
The server will start on `http://localhost:3000`. Open your browser and navigate to that URL to see your random cocktail!
