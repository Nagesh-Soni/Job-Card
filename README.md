💼 Job Listing Cards – React + Tailwind CSS

A modern Job Listing UI built using React and Tailwind CSS.
This project displays multiple job cards in a responsive grid layout using reusable components and props.

🚀 Features

🧩 Reusable JobCard component

📦 Data-driven cards using map()

🎨 Styled with Tailwind CSS

📱 Fully responsive layout

🏢 Real company logos & job data

⚡ Clean and beginner-friendly code structure

🛠 Tech Stack

React JS

Tailwind CSS

JavaScript (ES6+)

Vite / CRA (depending on setup)

📂 Project Structure
src/
│
├── components/
│   └── Jcard.jsx
│
├── App.jsx
├── main.jsx
└── index.css

📸 Preview

Displays job cards in a grid with company logo, role, salary, location, tags, and apply button.

🧠 How It Works

Job data is stored in an array (cards)

Cards are rendered using .map()

Props are passed dynamically to the JobCard component

Grid layout is controlled from the parent component

🧪 Sample Job Data
{
  logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
  company: "Microsoft",
  time: "4 days ago",
  title: "Full Stack Developer",
  tags: ["React", "Node", "Azure"],
  salary: "₹20 LPA",
  location: "Hyderabad",
}

📦 Installation & Run

Clone the repository

git clone https://github.com/your-username/job-cards-react.git


Install dependencies

npm install


Start development server

npm run dev

📱 Responsive Grid Used
grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4

🔮 Future Improvements

❤️ Save / Unsave job feature

🔍 Search & filter by tags

🌙 Dark mode support

📄 Pagination / Load more

🧠 Backend integration

👨‍💻 Author

Nagesh Soni
Frontend Developer | React & Tailwind Enthusiast

⭐ Support

If you like this project, give it a ⭐ on GitHub!
Happy coding 🚀