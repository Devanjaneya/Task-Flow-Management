import { useAuth } from '../context/AuthContext';
import BoardContainer from '../components/Board/BoardContainer';

const Board = () => {
    const { logout, user } = useAuth();

    return (
        <div className="min-h-screen bg-slate-900 text-white p-8 overflow-hidden flex flex-col">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

            <header className="flex justify-between items-center mb-8 z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-500/30">
                        TF
                    </div>
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        TaskFlow
                    </h1>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 px-4 py-2 bg-slate-800/50 rounded-full border border-slate-700/50 backdrop-blur-md">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-sm">
                            {user?.username?.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-medium text-sm">{user?.username}</span>
                    </div>
                    <button
                        onClick={logout}
                        className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors text-sm font-medium border border-slate-700"
                    >
                        Logout
                    </button>
                </div>
            </header>

            <main className="flex-1 z-10 overflow-hidden">
                <BoardContainer />
            </main>
        </div>
    );
};

export default Board;
