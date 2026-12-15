const Right = ({prop}) => {
    return(
        <div  style={{
    backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.9), transparent), url(${prop.image})`
}} className="bg-cover bg-center bg-no-repeat w-60 shrink-0 rounded-3xl flex flex-col h-full p-4">
            <span className="inline-flex rounded-[50%] bg-white ml-5 mt-5 w-6 justify-center items-center" >
                {prop.id}
            </span>
            <div className="mt-60 text-[#D1D1D1] font-medium ml-3 min-h-28">
                {prop.description}
            </div>
            <button
    style={{
        backgroundColor: prop.buttonColor,
        color: prop.textColor
    }}
    className="group flex items-center justify-between
               rounded-full pl-5 pr-1 py-1 gap-4
               cursor-pointer shadow-lg
               transition-all duration-300
               hover:scale-105 mt-10"
>
    <span className="text-sm font-medium">
        {prop.buttonText}
    </span>

    <span className="w-9 h-9 rounded-full bg-black/10
                     flex items-center justify-center">

        <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300
                       group-hover:translate-x-0.5"
        >
            <path d="M5 12h14"/>
            <path d="m12 5 7 7-7 7"/>
        </svg>

    </span>
</button>
        </div>
    );
};

export default Right;