const Card = ({prop}) => {
    return (
        <div className="card">
            <div className="head">
                <img src={prop.logo} alt="" className="image" />
                <div className="save">Save <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bookmark preview-icon"><path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/></svg></div>
            </div>

            <div className="company-name">
                <span className="company">{prop.company}</span>
                <span className="time">{prop.posted}</span>
            </div>
            <div className="post">{prop.position}</div>
            <div className="job-data">
                <div className="job-time">{prop.tags[0]}</div>
                <div className="position">{prop.tags[1]}</div>
            </div>

            <div className="rest-info">
                <div className="time-salary">
                    <div className="salary">{prop.salary}</div>
                    <div className="location">{prop.location}</div>
                </div>

                <button>Apply now</button>
            </div>

        </div>
    );
};

export default Card;