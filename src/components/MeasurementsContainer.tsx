import Card from "./Card";
import { ArrowDownCircle } from "@deemlol/next-icons"

const MeasurementsContainer = () => {
    return(
        <div className="mt-4">
            <Card cardName="Find your Fit confidence score" icon={<ArrowDownCircle size={24} color="#000000" />} />
        </div>
    );
};

export default MeasurementsContainer;