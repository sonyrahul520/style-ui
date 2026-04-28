import ImageContainer from "./ImageContainer";
import DetailsContainer from "./DetailsContainer";
const BodyContainer = () => {
    return (
        <div className="flex flex-column md:flex-row m-4 p-4">
            <ImageContainer />
            <DetailsContainer />
        </div>
    );
};

export default BodyContainer;