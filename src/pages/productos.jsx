import { Link, Outlet } from "react-router-dom"

export default function Productos() {
    return (
        <div>
            <h2>Productos</h2>

            <nav>
                <ul>
                    <li><Link to='hombre'>Hombre</Link></li>
                    <li><Link to='mujer'>Mujer</Link></li>
                </ul>
            </nav>

            <Outlet />
        </div>
    )
}