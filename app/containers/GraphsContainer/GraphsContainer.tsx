/* eslint-disable no-bitwise */
import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { ApplicationContext } from '../../context/ApplicationContext';
import { HealthContext } from '../../context/HealthContext';
import { CommsContext } from '../../context/CommsContext';
import { DockerContext } from '../../context/DockerContext';
import { EventContext } from '../../context/EventContext';
import Header from '../../components/Header/Header';
import RequestTypesChart from '../../charts/RequestTypesChart';
import ResponseCodesChart from '../../charts/ResponseCodesChart';
import TrafficChart from '../../charts/TrafficChart';
import RouteChart from '../../charts/RouteChart';
import LogsTable from '../../charts/LogsTable';
import EventContainer from '../EventContainer';
import TransferColumns from '../../components/TransferColumns';
import HealthContainer from '../HealthContainer';
import ModifyMetrics from '../ModifyMetricsContainer/ModifyMetricsContainer';
import * as DashboardContext from '../../context/DashboardContext';
import lightAndDark from '../../components/Styling';
import DockerHealthContainer from '../DockerHealthContainer';

import GraphNavBar from '../../components/GraphNavBar/GraphNavBar';

import './styles.scss';
import Inspect from '../Inspect/Inspect';

interface Params {
  app: any;
  service: string;
}

const GraphsContainer: React.FC = React.memo(() => {
    throw new Error("STUB");
});

export default GraphsContainer;
