import React, { useState, useCallback } from 'react';

const { ipcRenderer } = window.require('electron');

export const DockerContext = React.createContext<any>(null);

/**
 * MANAGES THE FOLLOWING DATA AND ACTIONS:
 * @property  {Object} dockerData Single data point consisting of docker data
 * @method    fetchDockerData
 * @method    setDockerData
 */

interface Props {
  children: any
}

const DockerContextProvider: React.FC<Props> = React.memo((props) => {
    throw new Error("STUB");
});

export default DockerContextProvider;
