import React from 'react';
import { Link } from 'react-router-dom';

const ApplyNow = () => {
    return (
        <div>
            <Link to={'/form'}>
                <form>
                    <input
                        type="submit"
                        value="APPLY NOW"
                        className="w-[9.3em] pl-[1.5em] h-[2.5em] text-[24px] font-[500] text-greywhite
                                bg-no-repeat bg-[url('https://i.imgur.com/Th606mh.png')] bg-[0.75em_0.07em] bg-[length:25px_95px] 
                                rounded-[10px] border-[2px] border-greywhite cursor-pointer transition-all duration-300 ease-in-out 
                                hover:text-greywhite hover:bg-black hover:border-black hover:bg-[0.75em_bottom] focus:bg-[2em_-4em] 
                                focus:outline-none md:text-[20px] md:bg-[0.60em_0.07em] md:bg-[length:22px_85px] md:w-[9em]"
                    />
                </form>
            </Link>
        </div>

    )
}

export default ApplyNow