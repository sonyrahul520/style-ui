import TitleSection from "./TitleSection";
import MeasurementsContainer from "./MeasurementsContainer";
const DetailsContainer = () => {
    return(<div className="w-full md:w-1/2 h-100  text-center pl-1 md:pl-15 mt-1 m-2 justify-center items-center">
        <TitleSection />
        <MeasurementsContainer />
    </div>);
};

export default DetailsContainer;