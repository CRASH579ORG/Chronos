/** From Version 5.2 Team:
 * We only cleaned up the linting errors
 * Did not change any functionality in this page
 */

import React, { useContext } from 'react';
import Plot from 'react-plotly.js';
import { CommsContext } from '../context/CommsContext';

interface IObj {
  correlatingid: string;
  endpoint: string;
  id: number;
  microservice: string;
  request: string;
  responsemessage: string;
  responsestatus: number;
  time: string;
}

const ResponseCodesChart: React.FC = React.memo(() => {
    throw new Error("STUB");
});

export default ResponseCodesChart;
