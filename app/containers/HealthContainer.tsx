import React, { useEffect, useState, useContext } from 'react';
import { HealthContext } from '../context/HealthContext';
import { QueryContext } from '../context/QueryContext';
import HealthChart from '../charts/HealthChart';
import { useParams } from 'react-router-dom';
import { stringToColour as colourGenerator } from './GraphsContainer/helpers';

interface HealthContainerProps {
  sizing: string;
  category: string;
}

interface Params {
  service: string;
}

interface DataObject {
  [key: string]: object;
}

const HealthContainer: React.FC<HealthContainerProps> = React.memo(props => {
    throw new Error("STUB");
});

export default HealthContainer;
