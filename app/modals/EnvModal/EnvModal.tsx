import React from 'react';
import { Button, Typography } from '@mui/material';
import './EnvModal.scss';
import { CloudQueue, Computer } from '@mui/icons-material';
import { TModalSetter } from '../../components/Occupied/types/Occupied';
import lightAndDark from '../../components/Styling';
import { useContext } from 'react';
import { DashboardContext } from '../../context/DashboardContext';

const EnvModal: React.FC<TModalSetter> = React.memo(
  ({ setModal}) => {
        throw new Error("STUB");
    }
);

export default EnvModal;
