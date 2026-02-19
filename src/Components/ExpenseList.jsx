function ExpenseList({ transactions, deleteTransaction }) {
  return (
    <ul>
      {transactions.map((tx) => (
        <li key={tx.id} className={tx.amount > 0 ? "plus" : "minus"}>
          {tx.text}
          <span>₹{tx.amount}</span>
          <button onClick={() => deleteTransaction(tx.id)}>❌</button>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;


