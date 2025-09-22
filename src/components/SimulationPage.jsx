import React from 'react';
import { useNavigate } from 'react-router-dom';

const SimulationPage = () => {
    const navigate = useNavigate();

    return (
        <div className="fixed inset-0 bg-black">
            {/* Floating Back Button */}
            <button
                onClick={() => navigate('/dashboard')}
                className="fixed top-4 right-4 z-50 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 px-6 py-3 rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-white"
            >
                ← Back to Dashboard
            </button>

            {/* Full Page Iframe */}
            <iframe
                src="/sim/railway_simulation.html"
                className="w-full h-full border-0"
                title="Railway Traffic Simulation"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                onLoad={() => console.log('Simulation loaded successfully')}
                onError={(e) => console.error('Error loading simulation:', e)}
            />
        </div>
    );
};

export default SimulationPage;