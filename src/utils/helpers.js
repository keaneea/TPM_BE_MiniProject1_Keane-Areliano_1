const calculateTotal = (data) => {
  return data.reduce((accumulator, currentItem) => {
    return accumulator + Number(currentItem.price);
  }, 0);
};

module.exports = {
  calculateTotal,
};
