import Right from "./right";
const data = [
    {
        "id": 1,
        "image": "https://images.pexels.com/photos/3874627/pexels-photo-3874627.jpeg?auto=compress&cs=tinysrgb&w=800",
        "description": "Prime customers who have access to bank credit and are satisfied with their current banking experience.",
        "buttonText": "Satisfied",
        "buttonColor": "#5267E8",
        "textColor": "#FFFFFF"
    },
    {
        "id": 2,
        "image": "https://images.pexels.com/photos/5721009/pexels-photo-5721009.jpeg?auto=compress&cs=tinysrgb&w=800",
        "description": "Customers who have access to banking services but are not satisfied with their current financial products.",
        "buttonText": "Underserved",
        "buttonColor": "#5267E8",
        "textColor": "#FFFFFF"
    },
    {
        "id": 3,
        "image": "https://images.pexels.com/photos/5999829/pexels-photo-5999829.jpeg?auto=compress&cs=tinysrgb&w=800",
        "description": "Customers with limited access to traditional banking services and affordable credit opportunities.",
        "buttonText": "Underbanked",
        "buttonColor": "#D4F65A",
        "textColor": "#1C1C1C"
    },
    {
        "id": 4,
        "image": "https://images.pexels.com/photos/17609711/pexels-photo-17609711.jpeg?auto=compress&cs=tinysrgb&w=800",
        "description": "Digitally active customers who prefer fast, convenient and mobile-first banking solutions.",
        "buttonText": "Digital First",
        "buttonColor": "#A78BFA",
        "textColor": "#1C1C1C"
    },
    {
        "id": 5,
        "image": "https://images.pexels.com/photos/7971726/pexels-photo-7971726.jpeg?auto=compress&cs=tinysrgb&w=800",
        "description": "Independent professionals and entrepreneurs looking for flexible financial services to grow their businesses.",
        "buttonText": "Entrepreneurs",
        "buttonColor": "#FBBF24",
        "textColor": "#1C1C1C"
    },
    {
        "id": 6,
        "image": "https://images.pexels.com/photos/4350226/pexels-photo-4350226.jpeg?auto=compress&cs=tinysrgb&w=800",
        "description": "Customers focused on building savings, managing expenses and achieving long-term financial stability.",
        "buttonText": "Smart Savers",
        "buttonColor": "#67E8F9",
        "textColor": "#1C1C1C"
    },
    {
        "id": 7,
        "image": "https://images.pexels.com/photos/6205758/pexels-photo-6205758.jpeg?auto=compress&cs=tinysrgb&w=800",
        "description": "Young customers beginning their financial journey and exploring modern banking and investment opportunities.",
        "buttonText": "Next Generation",
        "buttonColor": "#FDA4AF",
        "textColor": "#1C1C1C"
    }
]

const Right_container = () => {
    return <div className="flex w-250 mr-10 gap-4 overflow-x-auto scroll1">
        {data.map((d) => {
            return <Right prop={d} key={d.id}/>
        })}
            </div>
};

export default Right_container