import React, { useContext, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import { makeStyles } from '@mui/styles/';
import { AwsContext } from '../context/AwsContext';

const useStyles = makeStyles({
  table: {
    minWidth: 650,
  },
  tableContainer: {
    margin: '0 20px',
  },
  activeCell: {
    color: 'green',
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
  },
  body: {
    fontSize: '1.2rem',
  },
  title: {
    color: '#888888',
  },
});

export interface ClusterTableProps {
  typeOfService: string;
  region: string;
}

const ClusterTable: React.FC<ClusterTableProps> = React.memo(({ region }) => {
    throw new Error("STUB");
});

export default ClusterTable;
