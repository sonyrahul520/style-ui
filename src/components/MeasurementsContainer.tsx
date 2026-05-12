"use client";
import { useState } from "react";
import Card from "./Card";
import { ArrowDownCircle } from "@deemlol/next-icons"
import TabSection from "./TabSection";



const MeasurementsContainer = () => {
    const[open,setOpen] = useState(false);
    const tabAttributes = [{ id: 1, label: "Fit breakdown" }, { id: 2, label: "Compare sizes" }];
    const measureAttributes = [ "Chest", "Waist", "Hip", "Length"];
    
    return(
        <div className="mt-4">
            <Card cardName="Find your Fit confidence score" open={open}
                icon={<ArrowDownCircle size={24} color="#051310ff" onClick={() => setOpen(!open)}/>} tabDetails={tabAttributes} />
              
        </div>
    );
};

export default MeasurementsContainer;