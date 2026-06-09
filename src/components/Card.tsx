import React, { ReactNode } from "react";
import Form from "./Form";
import TabSection from "./TabSection";
type TabOption = {
  id: number;
  label: string;
};
type CardProps = {
    cardName: string;
    open:boolean;
    icon?: ReactNode;
    tabDetails?: TabOption[];
    onIconClick?: () => void;
};

const Card: React.FC<CardProps> = ({ cardName, open, icon = null, onIconClick, tabDetails  }) => {
    return (
        <>
            <div className="w-full md:w-1/2 h-auto p-2 rounded-xl border-1 border-black-600 flex flex-col cursor-pointer" 
            onClick={onIconClick}>
            <div className="flex flex-row h-12 w-full items-center justify-between">
                <h1 className="text-lg font-bold ml-2 px-2">{cardName}</h1>
                {icon && <span className={`cursor-pointer transition-transform duration-300 ${open ? 'rotate-180' : 'rotate-0'}`} >{icon}</span>}   
            </div>
                 <div className="w-full h-auto rounded-b-xl">
                    <div>
                        {open && tabDetails && (
                            <div className="flex flex-wrap gap-2 p-2  overflow-hidden transition-all duration-300 ease-in-out">
                                {/* <TabSection options={tabDetails} /> */}
                                <Form />
                            </div>
                        )}
                       
                    </div>
                </div>

            </div>

        </>
    );
};

export default Card;
