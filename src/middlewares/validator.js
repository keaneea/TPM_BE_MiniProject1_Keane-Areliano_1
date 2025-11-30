const validateSpending = (req, res, next) => {
  const { item, price, category } = req.body;

  if (!item || !price || !category) {
    return res
      .status(400)
      .send("Semua field (nama jajan, harga, kategori) wajib diisi!");
  }

  if (Number.isNaN(Number(price))) {
    return res.status(400).send("Harga harus berupa angka.");
  }

  if (Number(price) < 0) {
    return res.status(400).send("Harga tidak boleh negatif.");
  }

  next();
};

module.exports = {
  validateSpending,
};
