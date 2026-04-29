/* eslint-disable no-use-before-define */
/* eslint-disable camelcase */
import { useRef, useEffect } from 'react';

export const useIsMount = () => {
    throw new Error("STUB");
};

// Keep this in sync with the format in the users.json file for guests
export const guestUser = {
  username: 'guest',
  services: [],
  mode: 'light',
};

/* Interfaces: HealthDataObject's have an initial key determined by whichever service was selected by the user,
and then another array of MetricObjects as a value.
Contrastly, EventData is simply an array of MetricObjects. Since they all fall under the same category of 'Event',
previous groups decided to simply
*/
interface MetricObject {
  category: string;
  metric: string;
  rowNumber: number;
  time: string;
  value: number;
  __v: number;
  _id: string;
  token: string;
}
interface HealthDataObject {
  [key: string]: MetricObject[]
}

export function healthTransformer(healthData: HealthDataObject[]) {
  // make an object for storing different services' metrics data
  console.log({healthData})
  const serviceMetricsObject = {};
  // loop through the services in the healthData array
  healthData.forEach(serviceObj => {
      throw new Error("STUB");
  })
  return serviceMetricsObject;
};


export function eventTransformer(eventData: MetricObject[]) {
  // make an object for storing the metrics data
  const eventMetricsObject = {};
  // loop through the services in the eventData array
  // console.log('eventData: ', eventData);
  eventData.forEach((metricObj: MetricObject) => {
      throw new Error("STUB");
  });
  // return the eventMetricsObject
  // console.log('eventMetricsObject.Event.length: ', Object.keys(eventMetricsObject["Event"]).length);
  // console.log('eventMetricsObject: ', eventMetricsObject)
  //console.log('eventMetricsObject.length', eventMetricsObject);
  return eventMetricsObject;
};