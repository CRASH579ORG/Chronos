import React, { useEffect,useContext, useState } from "react";
import { AwsContext } from '../context/AwsContext';


interface Props {
  awsUrl: string;
}
interface Dashboard {
  uid: string,
  url: string,
  title: string,
  
}

const GrafanaIFrame: React.FC<Props> = ({ awsUrl }) => {
    throw new Error("STUB");
};


export default GrafanaIFrame;
