import React, { useContext } from 'react';
import { Link,useNavigate } from 'react-router-dom';

import ListIcon from '@mui/icons-material/List';
import InfoIcon from '@mui/icons-material/Info';
import SettingsIcon from '@mui/icons-material/Settings';
import CallIcon from '@mui/icons-material/Call';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import { Typography } from '@mui/material';

import './styles.scss';
import { ApplicationContext } from '../../context/ApplicationContext';
import { AwsContext } from '../../context/AwsContext';
import { DashboardContext } from '../../context/DashboardContext';
import { QueryContext } from '../../context/QueryContext';

const SidebarContainer = React.memo(() => {
    throw new Error("STUB");
});

export default SidebarContainer;
