import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { EventContext } from '../context/EventContext';
import { HealthContext } from '../context/HealthContext';
import { QueryContext } from '../context/QueryContext';
import EventChart from '../charts/EventChart';
import { Button } from '@mui/material';
import GrafanaEventChart from '../charts/GrafanaEventChart/GrafanaEventChart';
import { stringToColour as colourGenerator } from './GraphsContainer/helpers';

interface EventContainerProps {
  sizing: string;
}

interface Params {
  service: string;
}
interface MetricObject {
  [key: string]: {
    value: string[];
    time: string[];
    id: string;
    token: string;
  };
}

interface EventDataObject {
  [key: string]: MetricObject;
}

const EventContainer: React.FC<EventContainerProps> = React.memo(props => {
    throw new Error("STUB");
});

export default EventContainer;
