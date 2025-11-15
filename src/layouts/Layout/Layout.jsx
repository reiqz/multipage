import { Outlet } from 'react-router';

import Header from '../Header/Header';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

import './Layout.css'
import Components from '../../pages/Components/Components';

function Layout({ tab, setTab, setToken }) {
    return (
        <div>
            <Header />
            <Navbar tab={tab} setTab={setTab} setToken={setToken} />
            <Outlet />
            <Footer />
        </div>
    )
}

export default Layout;