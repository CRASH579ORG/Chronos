import React, { useEffect, useState, useContext } from 'react';
import { HealthContext } from '../context/HealthContext';
import { QueryContext } from '../context/QueryContext';
import GrafanaEventChart from '../charts/GrafanaEventChart/GrafanaEventChart';
import { Button } from '@mui/material';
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
  [key: string]: {
    value: string[];
    time: string[];
    id: string;
    token: string;
  };
}
interface DockerDataObject {
  [key: string]: DataObject;
}

const DockerHealthContainer: React.FC<HealthContainerProps> = React.memo(props => {
    throw new Error("STUB");
});

export default DockerHealthContainer;
