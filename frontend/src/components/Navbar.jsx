import { Link } from 'react-router-dom';
import { Activity, MessageSquare, Upload, User, LogOut } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 glass-morphism border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                            <div className="bg-primary/10 p-2 rounded-full">
                                <Activity className="h-6 w-6 text-primary" />
                            </div>
                            <span className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                                MediGuide AI
                            </span>
                        </Link>
                    </div>
                    <div className="hidden sm:flex sm:items-center sm:gap-6">
                        <Link to="/dashboard" className="text-slate-600 hover:text-primary transition-colors font-medium">
                            Dashboard
                        </Link>
                        <Link to="/chat" className="text-slate-600 hover:text-primary transition-colors font-medium">
                            Chat
                        </Link>
                        <Link to="/login" className="flex items-center gap-2 text-slate-600 hover:text-primary transition-colors font-medium">
                            <LogOut className="h-4 w-4" />
                            Logout
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
