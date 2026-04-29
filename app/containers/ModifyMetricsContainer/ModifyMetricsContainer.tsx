import React, { useState, useEffect, useContext } from 'react';
import { JsxElement } from 'typescript';
import { ApplicationContext } from '../../context/ApplicationContext';
import * as DashboardContext from '../../context/DashboardContext';
import lightAndDark from '../../components/Styling';
import './styles.scss';
import { Button } from '@mui/material';
const { ipcRenderer } = window.require('electron');

const MetricsContainer: React.FC = React.memo(props => {
    throw new Error("STUB");
});

export default MetricsContainer;
