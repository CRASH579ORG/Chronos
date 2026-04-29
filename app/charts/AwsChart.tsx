import moment from 'moment';
import React, { useState } from 'react';
import Plot from 'react-plotly.js';
import { all, solo as soloStyle } from './sizeSwitch';

interface SoloStyles {
  height: number;
  width: number;
}

interface IPlotlyData {
  name: any;
  x: any;
  y: any;
  type: any;
  mode: any;
  marker: { color: string };
}

/** 
 * @params props - the props object containing relevant data.
 * @desc Handles AWS Charts. Memoized component to generate an AWS chart with formatted data.
 * @returns {JSX.Element} The JSX element with the AWS chart.
 */
const AwsChart: React.FC<any> = React.memo(props => {
    throw new Error("STUB");
});

export default AwsChart;
