import Left from "./left";
import Right_container from "./right_container";
const Main_content = () => {
    return (
        <div className="ml-15 flex justify-between">
            <Left/>
            <Right_container/>
        </div>
    );
};

export default Main_content;