/* eslint-disable no-console */
/* eslint-disable no-throw-literal */
import React, { useState, createContext, useCallback } from 'react';
import { ApplicationContext } from './ApplicationContext';
const { ipcRenderer } = window.require('electron');

interface IFields {
  typeOfService: string;
  database: string;
  URI: string;
  name: string;
  description: string;
}

interface AwsFields {
  typeOfService: string;
  instance: string;
  region: string;
  accessKey: string;
  secretAccessKey: string;
  name: string;
  description?: string
  awsUrl: string;
}
// interface Props {
//   children: React.ReactNode;
// }

export const DashboardContext = createContext<any>(null);


/**
 * MANAGES THE FOLLOWING DATA AND ACTIONS:
 * @property  {Array} applications List of all applications, their description, database type and creation date
 * @method  getLandingPage  Sets landing page to organization's existing landing page
 * @method  updateLandingPage Sets landing page
 * @method  getApplications Sets theme/mode and user's list of apps
 * @method  addApp  Adds new app to user's list. Returns and sets new list of apps
 * @method  deleteApp Synchronous. Deletes app based on index. Returns new list of apps
 * @method  changeMode Changes theme/mode in settings.json and updates.
 */

const DashboardContextProvider = React.memo((props: any) => {
    throw new Error("STUB");
});

export default DashboardContextProvider;
