import React, { useState } from 'react';
import { all, solo as soloStyle } from '../sizeSwitch';
import './styles.scss';

interface EventChartProps {
  metricName: string;
  token: string;
}

type TimeFrame = '5m' | '15m' | '30m' | '1h' | '2h' | '1d' | '2d';

/**
 * @params {EventChartProps} props - the props object containing relevant data.
 * @desc Handles k8s and container metrics. Memoized component to generate event chart with formatted data
 * @returns {JSX.Element} The JSX element with the event chart.
 */
const GrafanaEventChart: React.FC<EventChartProps> = React.memo(props => {
    throw new Error("STUB");
});

const TimeSeries = (uid, parsedName, graphType, timeFrame) => {
  return (
    <>
      <iframe
        src={`http://localhost:32000/d-solo/${uid}/${parsedName}?orgId=1&refresh=10s&from=now-${timeFrame}&to=now&panelId=1&${graphType}`}
        width="800"
        height="500"
      ></iframe>
      <hr />
    </>
  );
};

const BarChart = (uid, parsedName, graphType, timeFrame) => {
  return (
    <iframe
      src={`http://localhost:32000/d-solo/${uid}/${parsedName}?orgId=1&refresh=10s&from=now-${timeFrame}&to=now&panelId=1${graphType}`}
      width="800"
      height="500"
    ></iframe>
  );
};

const Stat = (uid, parsedName, graphType, timeFrame) => {
  return (
    <iframe
      src={`http://localhost:32000/d-solo/${uid}/${parsedName}?orgId=1&refresh=10s&from=now-${timeFrame}&to=now&panelId=1${graphType}`}
      width="800"
      height="500"
    ></iframe>
  );
};

const Gauge = (uid, parsedName, graphType, timeFrame) => {
  return (
    <iframe
      src={`http://localhost:32000/d-solo/${uid}/${parsedName}?orgId=1&refresh=10s&from=now-${timeFrame}&to=now&panelId=1${graphType}`}
      width="800"
      height="500"
    ></iframe>
  );
};

const Table = (uid, parsedName, graphType, timeFrame) => {
  return (
    <iframe
      src={`http://localhost:32000/d-solo/${uid}/${parsedName}?orgId=1&refresh=10s&from=now-${timeFrame}&to=now&panelId=1${graphType}`}
      width="800"
      height="500"
    ></iframe>
  );
};

const Histogram = (uid, parsedName, graphType, timeFrame) => {
  return (
    <iframe
      src={`http://localhost:32000/d-solo/${uid}/${parsedName}?orgId=1&refresh=10s&from=now-${timeFrame}&to=now&panelId=1${graphType}`}
      width="800"
      height="500"
    ></iframe>
  );
};

const PieChart = (uid, parsedName, graphType, timeFrame) => {
  return (
    <iframe
      src={`http://localhost:32000/d-solo/${uid}/${parsedName}?orgId=1&refresh=10s&from=now-${timeFrame}&to=now&panelId=1${graphType}`}
      width="800"
      height="500"
    ></iframe>
  );
};

const AlertList = (uid, parsedName, graphType, timeFrame) => {
  return (
    <iframe
      src={`http://localhost:32000/d-solo/${uid}/${parsedName}?orgId=1&refresh=10s&from=now-${timeFrame}&to=now&panelId=1${graphType}`}
      width="800"
      height="500"
    ></iframe>
  );
};
export default GrafanaEventChart;
