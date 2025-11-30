const errorHandler = (err, req, res, next) => {
  console.error("Terjadi error:", err.stack);
  res.status(500).send("Terjadi kesalahan pada server. Coba lagi nanti.");
};

module.exports = {
  errorHandler,
};
