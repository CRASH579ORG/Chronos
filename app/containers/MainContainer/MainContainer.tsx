import React, { useContext, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import About from '../../components/About/About';
import Contact from '../../components/Contact/Contact';
import Settings from '../../components/Setting/Setting';
import Occupied from '../../components/Occupied/Occupied';
import lightAndDark from '../../components/Styling';
import GraphsContainer from '../GraphsContainer/GraphsContainer';
import { DashboardContext } from '../../context/DashboardContext';
import SignUp from '../../components/SignUp';
import Login from '../../components/Login';
import AwsGraphsContainer from '../AwsGraphsContainer/AwsGraphsContainer';

import './styles.scss';

const MainContainer = React.memo(props => {
    throw new Error("STUB");
});

export default MainContainer;
