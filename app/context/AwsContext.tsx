import React, { useCallback, useState, useEffect, useContext } from 'react';
import Electron from 'electron';
const { ipcRenderer } = window.require('electron');
import { ApplicationContext } from './ApplicationContext';

export const AwsContext = React.createContext<any>(null);

interface Props {
  children: any;
}

interface AwsData {
  CPUUtilization: [],
  NetworkIn: [],
  NetworkOut: [],
  DiskReadBytes: []
}

interface AwsAppInfo {
  typeOfService: string,
  region: string
  awsUrl: string
}

const AwsContextProvider: React.FC<Props> = React.memo(({ children }) => {
    throw new Error("STUB");
});

export default AwsContextProvider;