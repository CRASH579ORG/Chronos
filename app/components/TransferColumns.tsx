import React, { useState, useContext, useEffect } from 'react';
import { ApplicationContext } from '../context/ApplicationContext';
import { useParams } from 'react-router-dom';
import { QueryContext } from '../context/QueryContext';
import { HealthContext } from '../context/HealthContext';
import { EventContext } from '../context/EventContext';
import { GridColDef, DataGrid } from '@mui/x-data-grid';
import { GridToolbar } from '@mui/x-data-grid/components';
import * as DashboardContext from '../context/DashboardContext';
import lightAndDark from './Styling';
import Box from '@mui/material/Box';

import { Button, TextField } from '@mui/material';


interface Params {
  service: string;
}

const TransferColumns = React.memo(() => {
    throw new Error("STUB");
});

export default TransferColumns;
