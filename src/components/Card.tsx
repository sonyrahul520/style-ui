import React, { ReactNode } from "react";

type CardProps = {
    cardName: string;
    icon?: ReactNode;
};

const Card: React.FC<CardProps> = ({ cardName, icon = null }) => {
    return (
        <div>
            <div className="w-1/2 h-12 p-2 rounded-xl border-1 border-black-600 flex items-center justify-between">
                <p className="text-md">{cardName}</p>
                {icon && <span className="ml-2">{icon}</span>}
            </div>
        </div>
    );
};

export default Card;
