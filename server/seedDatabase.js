import User from './models/user.js';
import Department from './models/Department.js';
import Employee from './models/Employee.js';
import bcrypt from 'bcrypt';
import connectToDatabase from './db/db.js';

const seedDatabase = async () => {
    try {
        await connectToDatabase();
        console.log("🌱 Starting database seed...");

        // Clear existing data
        await User.deleteMany({});
        await Department.deleteMany({});
        await Employee.deleteMany({});
        console.log("✓ Cleared existing data");

        // Create Admin User
        const adminPassword = "admin123";
        const hashedPassword = await bcrypt.hash(adminPassword, 10);
        
        const adminUser = await User.create({
            name: "Admin User",
            email: "admin@gmail.com",
            password: hashedPassword,
            role: "admin"
        });
        console.log("✓ Admin user created");

        // Create sample departments
        const dept1 = await Department.create({
            name: "Information Technology",
            description: "IT Department",
            manager: "John Doe"
        });

        const dept2 = await Department.create({
            name: "Human Resources",
            description: "HR Department",
            manager: "Jane Smith"
        });

        const dept3 = await Department.create({
            name: "Sales",
            description: "Sales Department",
            manager: "Mike Johnson"
        });
        console.log("✓ 3 departments created");

        // Create sample employees
        const emp1 = await Employee.create({
            name: "John Smith",
            email: "john@company.com",
            phone: "+1-555-0101",
            position: "Software Engineer",
            department: dept1._id,
            salary: 85000,
            joiningDate: new Date("2023-01-15"),
            dateOfBirth: new Date("1990-05-10"),
            address: "123 Main St",
            city: "New York",
            state: "NY",
            zipCode: "10001",
            country: "USA",
            maritalStatus: "married",
            emergencyContact: "Sarah Smith",
            emergencyPhone: "+1-555-0102",
            status: "active"
        });

        const emp2 = await Employee.create({
            name: "Emily Davis",
            email: "emily@company.com",
            phone: "+1-555-0201",
            position: "HR Manager",
            department: dept2._id,
            salary: 75000,
            joiningDate: new Date("2022-06-20"),
            dateOfBirth: new Date("1992-03-22"),
            address: "456 Oak Ave",
            city: "Boston",
            state: "MA",
            zipCode: "02101",
            country: "USA",
            maritalStatus: "single",
            emergencyContact: "Tom Davis",
            emergencyPhone: "+1-555-0202",
            status: "active"
        });

        const emp3 = await Employee.create({
            name: "Michael Brown",
            email: "michael@company.com",
            phone: "+1-555-0301",
            position: "Sales Manager",
            department: dept3._id,
            salary: 80000,
            joiningDate: new Date("2023-03-10"),
            dateOfBirth: new Date("1988-07-15"),
            address: "789 Pine Rd",
            city: "Chicago",
            state: "IL",
            zipCode: "60601",
            country: "USA",
            maritalStatus: "married",
            emergencyContact: "Lisa Brown",
            emergencyPhone: "+1-555-0302",
            status: "active"
        });

        console.log("✓ 3 employees created");

        console.log("\n✅ Database seeded successfully!");
        console.log("\n📝 Test Credentials:");
        console.log("   Email: admin@gmail.com");
        console.log("   Password: admin123");
        
        process.exit(0);
    } catch (error) {
        console.error("❌ Seed error:", error.message);
        process.exit(1);
    }
};

seedDatabase();
