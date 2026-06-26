import { FaUsers, FaBuilding, FaMoneyBillWave, FaFileAlt, FaCheck, FaHourglassHalf, FaTimes } from 'react-icons/fa';
import SummaryCard from './SummaryCard';



// 2. Main Admin Summary Dashboard
const AdminSummary = () => {
    return (
        <div>
            <h3 className="text-2xl font-bold">Dashboard Overview</h3> 

            {/* Top Cards: Grid layout that displays 1 column on small screens, 3 on medium/large screens, with a gap of 4 and margin-top 6 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <SummaryCard 
                    icon={<FaUsers />} 
                    text="Total Employees" 
                    number={15} 
                    color="bg-teal-600" 
                /> 
                <SummaryCard 
                    icon={<FaBuilding />} 
                    text="Total Departments" 
                    number={5} 
                    color="bg-yellow-600" 
                /> 
                <SummaryCard 
                    icon={<FaMoneyBillWave />} 
                    text="Monthly Pay" 
                    number="$6540" 
                    color="bg-red-600" 
                />
            </div>

            {/* Leave Details Cards */}
            <div className="mt-12">
                <h4 className="text-center text-2xl font-bold">Leave Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <SummaryCard 
                        icon={<FaFileAlt />} 
                        text="Leave Applied" 
                        number={5} 
                        color="bg-teal-600" 
                    />
                    <SummaryCard 
                        icon={<FaCheck />} 
                        text="Leave Approved" 
                        number={2} 
                        color="bg-green-600" 
                    />
                    <SummaryCard 
                        icon={<FaHourglassHalf />} 
                        text="Leave Pending" 
                        number={4} 
                        color="bg-yellow-600" 
                    />
                    <SummaryCard 
                        icon={<FaTimes />} 
                        text="Leave Rejected" 
                        number={1} 
                        color="bg-red-600" 
                    />
                </div>
            </div>
        </div>
    );
}

export default AdminSummary;