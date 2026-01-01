import './main_info.css'
import {useState, useEffect} from 'react';

function MainInfo(cityData) {
    const [content, setContent] = useState(null);

    useEffect(() => {
        if (cityData.type === "attractions") {
            setContent(
                <>
                    <h1>{cityData.name}</h1>
                    <h2>{cityData.par1}</h2>
                    <div className="img_container">
                        <img src={cityData.image1Par1} alt=""/>
                        <img src={cityData.image2Part1} alt=""/>
                        <img src={cityData.image3Part1} alt=""/>
                    </div>
                    <br/>
                    <h2>{cityData.part2}</h2>
                    <div className="img_container">
                        <img src={cityData.image1Part2} alt=""/>
                        <img src={cityData.image2Part2} alt=""/>
                        <img src={cityData.image3Part2} alt=""/>
                    </div>
                    <br/>
                    <h2>{cityData.part3}</h2>
                    <div className="img_container">
                        <img src={cityData.imahe1Part3} alt=""/>
                        <img src={cityData.image2Part3} alt=""/>
                        <img src={cityData.image3Part3} alt=""/>
                    </div>
                    <br/>
                    <h2>{cityData.part4}</h2>
                    <div className="img_container">
                        <img src={cityData.image1Part4} alt=""/>
                        <img src={cityData.image2Part4} alt=""/>
                        <img src={cityData.image3Part4} alt=""/>
                    </div>
                    <h2>{cityData.part5}</h2>
                    <div className="img_container">
                        <img src={cityData.image1Part5} alt=""/>
                        <img src={cityData.image2Part5} alt=""/>
                        <img src={cityData.image3Part5} alt=""/>
                    </div>
                    <br/>
                    <h2>{cityData.part6}</h2>
                    <div className="img_container">
                        <img src={cityData.image1Part6} alt=""/>
                        <img src={cityData.image2Part6} alt=""/>
                        <img src={cityData.image3Part6} alt=""/>
                    </div>
                </>
            );
        }

        if (cityData.type === "history") {
            setContent(
                <>
                    <h1>{cityData.name}</h1>
                    <p>{cityData.part1}</p>
                    <img src={cityData.image} alt=""/>
                    <p>{cityData.part2}</p>
                    <br/>
                    <p>{cityData.part3}</p>
                    <br/>
                    <p>{cityData.part4}</p>
                    <br/>
                    <p>{cityData.part5}</p>
                    <br/>
                    <p>{cityData.part6}</p>
                    <br/>
                    <ul>
                        <li>{cityData.li1}</li>
                        <li>{cityData.li2}</li>
                        <li>{cityData.li3}</li>
                        <li>{cityData.li4}</li>
                        <li>{cityData.li5}</li>
                        <li>{cityData.li6}</li>
                        <li>{cityData.li7}</li>
                    </ul>
                    <br/>
                    <p>{cityData.part7}</p>
                    <br/>
                    <p>{cityData.part8}</p>
                </>
            );
        }
    }, [cityData])


    return (
        <div className="main_info_container">
            <div className="main_info">
                {content}
            </div>
        </div>
    );
}

export default MainInfo