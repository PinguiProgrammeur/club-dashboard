const { api } = require("./config.json");

const headers = {
  "Accept": "application/json",
  "Authorization": "Bearer F39f67KkyqntZPk8TIEeB4CugydbK0A38daVMLgt5K4IRxtl",
};

fetch(`${api}/v1/sales`, { headers })
  .then((response) => {
    if (!response.ok) throw new Error(`Club API answered ${response.status}`);
    return response.json();
  })
  .then((sales) => console.log(`Best month: ${Math.max(...sales.map((row) => row.total))}`));
