import { Pie } from "react-chartjs-2"
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js"

ChartJS.register(ArcElement, Tooltip, Legend)

import { categories } from '../data/categories'
import useExpenses from '../hooks/useExpenses'

const ExpenseChart = () =>{
    const expenses = useExpenses()

    const totals = {}
    expenses.forEach(exp => {
        const cat = exp.category || 'other'
        totals[cat] = (totals[cat] || 0) + exp.amount
    })

    const data = {
        labels: categories.map(c=> c.name),
        datasets: [
            {
                data: categories.map(c=> totals[c.id] || 0),
                backgroundColor: categories.map(c=> c.color),
                borderWidth: 1
            }
        ]
    }

    if(!expenses.length) return <p>No hay datos para mostrar</p>

    return (
        <div style={{maxWidth: 400, margin: '30px auto'}}>
            <h3>Gastos por Categorias</h3>
            <Pie data={data} />
        </div>
    )
}

export default ExpenseChart
