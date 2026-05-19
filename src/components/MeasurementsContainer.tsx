"use client";
import { useState } from "react";
import Card from "./Card";
import { ChevronDown } from "@deemlol/next-icons"



const MeasurementsContainer = () => {
    const[open,setOpen] = useState(false);
    const tabAttributes = [{ id: 1, label: "Fit breakdown",ContentHeading: "Enter Your Measurements" }, { id: 2, label: "Compare sizes", ContentHeading: "Garment Measurements" }];

    
    return(
        <div className="mt-4">
            <Card cardName="Find your Fit confidence score" open={open}
                icon={<ChevronDown size={28} color="#174235ff" strokeWidth={1} onClick={() => setOpen(!open)}/>} tabDetails={tabAttributes} />
              
        </div>
    );
};

export default MeasurementsContainer;