import AddExpense from "../components/AddExpense";
import ExpenseList from '../components/ExpenseList'
import ExpenseChart from "../components/ExpenseChart";
import MonthSelector from "../components/MonthSelector"
import { useState } from "react";

const Dashboard =() => {
  const [date, setDate] = useState(null)
  const [filter, setFilter] = useState({
  month: new Date().getMonth(),
  year: new Date().getFullYear()
})
 return (
  <div>
    <h2>Mi Gestor de Gastos</h2>
    <MonthSelector  onChange={setFilter}/>
    <AddExpense />
    <ExpenseList month={filter.month} year={filter.year}/>
    <ExpenseChart month={filter.month} year={filter.year}/>
  </div>
 )

}
export default Dashboard