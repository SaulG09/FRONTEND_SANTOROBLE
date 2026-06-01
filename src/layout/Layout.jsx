import { Outlet } from 'react-router'
import Navbar from '../Components/Navbar/Navbar'

const Layout = () => {
    return (
        <div className="mx-auto px-4 pb-10 bg-[#292929]">
            <Navbar />
            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default Layout
