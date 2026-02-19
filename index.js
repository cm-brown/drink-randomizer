import express from 'express';
import axios from 'axios';
import bodyParser from 'body-parser';

const app = express();
// Establish port number
const port = 3000;

app.use(express.static('public'));
app.use(bodyParser.urlencoded({extended: true}));

// Get request to the api
app.get('/', async (req, res) => {
	try {
		const response = await axios.get("https://www.thecocktaildb.com/api/json/v1/1/random.php");
		const result = response.data;
		res.render('index.ejs', { result: result});
	} catch (error) {
		console.log(error);
		res.status(500);
	}
});



app.listen(port, () => {
	console.log(`Listening on port ${port}`);
});