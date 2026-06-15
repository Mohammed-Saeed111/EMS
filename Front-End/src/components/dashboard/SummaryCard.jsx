import React from 'react';

const SummaryCard = ({ icon, text, number, color }) => {
    return (
        // The parent wrapper uses flexbox, a white background, and rounded corners
        <div className="rounded flex bg-white"> 
            
            {/* 
              The icon container receives the dynamically passed 'color' prop 
              (e.g., 'bg-teal-600' or 'bg-yellow-600') via template literals 
            */}
            <div className={`flex justify-center items-center text-white text-3xl px-4 ${color}`}> 
                {icon}
            </div>
            
            {/* The text container displays the label and the value */}
            <div className="pl-4 py-1">
                <p className="text-lg font-semibold">{text}</p>
                <p className="text-xl font-bold">{number}</p>
            </div>
        </div>
    );
}

export default SummaryCard;