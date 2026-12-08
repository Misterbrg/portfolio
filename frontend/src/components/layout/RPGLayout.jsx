import { Outlet } from 'react-router-dom';
import RPGNavbar from './RPGNavbar';
import RPGFooter from './RPGFooter';

export default function RPGLayout() {
    return (
        <div className="min-h-screen bg-background parchment-bg flex flex-col">
            <RPGNavbar />
            <main className="flex-1">
                <Outlet />
            </main>
            <RPGFooter />
        </div>
    );
}
