import useAuth from '../../context/useAuth.js';

const Navbar = () => {
    // Extracting the user object to display the logged-in user's name
    const { user } = useAuth(); 

    return (
        // Main container with Flexbox to space out the greeting and the logout button
        <div className="flex justify-between items-center h-12 bg-teal-600 text-white"> 
            
            {/* Greeting text displaying the user's name */}
            <p className="px-5">Welcome {user.name}</p> 

            {/* Logout button with specific padding and hover effects */}
            <button className="px-5 py-1 bg-teal-700 hover:bg-teal-800">
                Logout
            </button> 
        </div>
    );
}

export default Navbar;