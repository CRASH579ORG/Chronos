import React, { useContext, useEffect } from 'react';
import { ApplicationContext } from '../../context/ApplicationContext';
import { DashboardContext } from '../../context/DashboardContext';
import { Typography } from '@mui/material';
import { AwsContext } from '../../context/AwsContext';
import './styles.scss';
import { useLocation } from 'react-router-dom';
import AwsEC2Graphs from '../../components/AwsEC2Graphs/AwsEC2Graphs';
import ClusterTable from '../../components/ClusterTable';
import AwsECSClusterGraphs from '../../components/AwsECSClusterGraphs';

const AwsGraphsContainer = () => {
    throw new Error("STUB");
};

export default AwsGraphsContainer;
