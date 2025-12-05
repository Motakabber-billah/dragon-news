import Marquee from "react-fast-marquee";
import { Link } from "react-router-dom";

const Slider = ({ news }) => {
    const { title, id } = news;
    return (
        <div>
            <div className="flex bg-gray-100 px-3 py-2 rounded-md p-3 md:p-0">
                <button className="btn bg-secondary">Latest</button>
                <Marquee pauseOnHover='true'>
                    {
                        news.slice(0, 6).map(item => (
                            <Link to={`/marqueedetail/${item.id}`}><p className="mr-10 bg-white px-2 p-1 rounded-xl" key={item.id}>{item.title}</p></Link>
                        )
                        )
                    }
                </Marquee>
            </div>
        </div>
    )
}

export default Slider