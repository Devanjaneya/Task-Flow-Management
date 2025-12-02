const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Task = require('./models/Task');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        await Task.deleteMany();
        await User.deleteMany();

        const user = await User.create({
            username: 'Demo User',
            email: 'demo@example.com',
            password: 'password123',
        });

        const tasks = [
            {
                userId: user._id,
                title: 'Design Landing Page',
                description: 'Create a high-conversion landing page with glassmorphism effects.',
                status: 'DONE',
                priority: 'HIGH',
                order: 0,
            },
            {
                userId: user._id,
                title: 'Implement Authentication',
                description: 'Setup JWT auth with HttpOnly cookies.',
                status: 'IN_PROGRESS',
                priority: 'HIGH',
                order: 1,
            },
            {
                userId: user._id,
                title: 'Kanban Board Drag & Drop',
                description: 'Implement drag and drop functionality using @hello-pangea/dnd.',
                status: 'TODO',
                priority: 'HIGH',
                order: 2,
            },
            {
                userId: user._id,
                title: 'Setup Database Schema',
                description: 'Define Mongoose schemas for Users and Tasks.',
                status: 'DONE',
                priority: 'MEDIUM',
                order: 3,
            },
            {
                userId: user._id,
                title: 'Write Documentation',
                description: 'Create README.md and API docs.',
                status: 'TODO',
                priority: 'LOW',
                order: 4,
            },
        ];

        await Task.insertMany(tasks);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Task.deleteMany();
        await User.deleteMany();

        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
