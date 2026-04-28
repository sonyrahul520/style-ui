type CardProps = {
    cardName: string;
};

const Card = ({cardName}: CardProps) => {
return(
    <div>
        <div className="w-1/2 h-12 p-2 rounded-xl border-1 border-black-600 ">
            <p className="text-md">{cardName}</p>
        </div>
       
    </div>
);
};

export default Card;