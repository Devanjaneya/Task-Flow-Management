import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            <div className="z-10 text-center max-w-4xl px-4">
                <h1 className="text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
                    Manage Chaos, Deliver Results.
                </h1>
                <p className="text-xl text-slate-300 mb-8">
                    The task management platform for high-performance teams.
                    Beautiful, intuitive, and powerful.
                </p>
                <div className="flex gap-4 justify-center">
                    <Link to="/register" className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-full font-semibold transition-all shadow-lg shadow-indigo-500/30">
                        Get Started Free
                    </Link>
                    <Link to="/login" className="px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full font-semibold transition-all border border-white/10">
                        Login
                    </Link>
                </div>
            </div>

            {/* Abstract Shapes */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
    );
};

export default Landing;
