function ExpsenseForm() {
    return (
        <div>
            <h2>Add Expsense</h2>

            <form>
                <div>
                    <label>Expsense Name</label>
                    <br />
                    <input tpye="text"></input>
                </div>

                <br />

                <div>
                    <label>Amount</label>
                    <br />
                    <input type="number"></input>
                </div>

                <br />

                <div>
                    <label>Category</label>
                    <select>
                        <option>Food</option>
                        <option>Transport</option>
                        <option>shopping</option>
                        <option>Entertainment</option>
                    </select>
                </div>

               <br />

               <button type="submit">Add Expense</button> 
            </form>
        </div>
    );
}

export default ExpenseForm;