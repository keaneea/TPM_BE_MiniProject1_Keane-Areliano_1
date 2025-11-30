let spendingData = require("../../data/data.json");
const { calculateTotal } = require("../utils/helpers");

const getHomePage = (req, res) => {
  res.send(`
    <h1>Food Spend Tracker</h1>
    <p>Track all spendings on foods.</p>
    <a href="/spend">Add New</a> | 
    <a href="/summary">View Summary</a>
  `);
};

const getAddSpendingPage = (req, res) => {
  res.send(`
    <h1>Add New</h1>
    <form action="/api/spend" method="POST">
      <label>Nama Jajan:</label><br/>
      <input type="text" name="item" required /><br/><br/>
      
      <label>Price (Rp):</label><br/>
      <input type="number" name="price" min="0" required /><br/><br/>
      
      <label>Category:</label><br/>
      <select name="category" required>
        <option value="makanan">Makanan</option>
        <option value="minuman">Minuman</option>
      </select><br/><br/>
      
      <button type="submit">Save</button>
    </form>
    <br/>
    <a href="/">Back to Home</a>
  `);
};

const getSummaryPage = (req, res) => {
  const total = calculateTotal(spendingData);

  const listHtml = spendingData
    .map((item) => {
      return `<li>${item.item} - Rp ${item.price} (${item.category})</li>`;
    })
    .join("");

  res.send(`
    <h1>Summary</h1>
    <ul>
      ${listHtml}
    </ul>
    <h3>Total Spendings: Rp ${total}</h3>
    <br/>
    <a href="/spend">Add new Data</a> | 
    <a href="/">Home</a>
  `);
};

const postSpending = (req, res) => {
  const { item, price, category } = req.body;

  const newId =
    spendingData.length > 0 ? spendingData[spendingData.length - 1].id + 1 : 1;

  const newSpending = {
    id: newId,
    item,
    price: Number(price),
    category,
  };

  spendingData.push(newSpending);

  res.redirect("/summary");
};

module.exports = {
  getHomePage,
  getAddSpendingPage,
  getSummaryPage,
  postSpending,
};
