function Balance({ transactions }) {
  const amounts = transactions.map((t) => t.amount);

  const income = amounts
    .filter((amt) => amt > 0)
    .reduce((acc, amt) => acc + amt, 0);

  const expense = amounts
    .filter((amt) => amt < 0)
    .reduce((acc, amt) => acc + amt, 0);

  const balance = income + expense;

  return (
    <div>
      <h3>Balance: ₹{balance}</h3>

      <div className="summary">
        <div className="income">
          <h4>Income</h4>
          <p>₹{income}</p>
        </div>

        <div className="expense">
          <h4>Expense</h4>
          <p>₹{Math.abs(expense)}</p>
        </div>
      </div>
    </div>
  );
}

export default Balance;
