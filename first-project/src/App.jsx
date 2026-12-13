import Card from './components/card.jsx';
import './App.css'



const data = [
    {
        "id": 1,
        "company": "Amazon",
        "logo": "https://logos.hunter.io/amazon.com",
        "posted": "5 days ago",
        "position": "Senior UI/UX Designer",
        "tags": ["Part-Time", "Senior Level"],
        "salary": "$120/hr",
        "location": "Mumbai, India",
        "saved": false
    },
    {
        "id": 2,
        "company": "Google",
        "logo": "https://logos.hunter.io/google.com",
        "posted": "30 days ago",
        "position": "Graphic Designer",
        "tags": ["Part-Time", "Flexible Schedule"],
        "salary": "$150-220k",
        "location": "Kochi, India",
        "saved": true
    },
    {
        "id": 3,
        "company": "Dribbble",
        "logo": "https://logos.hunter.io/dribbble.com",
        "posted": "18 days ago",
        "position": "Senior Motion Designer",
        "tags": ["Contract", "Remote"],
        "salary": "$85/hr",
        "location": "Chennai, India",
        "saved": false
    },
    {
        "id": 4,
        "company": "Figma",
        "logo": "https://logos.hunter.io/figma.com",
        "posted": "5 days ago",
        "position": "UX Designer",
        "tags": ["Full-Time", "In office"],
        "salary": "$200-250k",
        "location": "Bangalore, India",
        "saved": true
    },
    {
        "id": 5,
        "company": "Airbnb",
        "logo": "https://logos.hunter.io/airbnb.com",
        "posted": "5 days ago",
        "position": "Junior UI/UX Designer",
        "tags": ["Contract", "Remote"],
        "salary": "$100/hr",
        "location": "Delhi, India",
        "saved": false
    },
    {
        "id": 6,
        "company": "Apple",
        "logo": "https://logos.hunter.io/apple.com",
        "posted": "5 days ago",
        "position": "Graphic Designer",
        "tags": ["Full-Time", "Flexible Schedule"],
        "salary": "$85-120k",
        "location": "Kerala, India",
        "saved": true
    }
];

const App = () => {
  return <div className="main">
    {data.map((d) => {
          return <Card prop={d}/>
    })}
  </div>
}

export default App