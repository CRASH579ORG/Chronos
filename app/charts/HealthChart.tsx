import moment from 'moment';
import React, { useState } from 'react';
import Plot from 'react-plotly.js';
import { all, solo as soloStyle } from './sizeSwitch';

interface HealthChartProps {
  key: string;
  dataType: string;
  serviceName: string;
  chartData: object;
  categoryName: string;
  sizing: string;
  colourGenerator: Function;
}
interface SoloStyles {
  height: number;
  width: number;
}
type PlotlyData = {
  name: string;
  x: string[];
  y: string[];
  type: string;
  mode: string;
  marker: { colors: string[] };
};

/**
 * @params {HealthChartProps} props - the props object containing relevant data.
 * @desc Handles microservices metrics. Memoized component to generate a health chart with formatted data.
 * @returns {JSX.Element} The JSX element with the health chart. 
 */
const HealthChart: React.FC<HealthChartProps> = React.memo(props => {
    throw new Error("STUB");
});

export default HealthChart;
