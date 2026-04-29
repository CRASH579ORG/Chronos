/** From Version 5.2 Team:
 * We only cleaned up linting errors in this file.
 */

import React, { useState, useCallback } from 'react';
import Electron from 'electron';

const { ipcRenderer } = window.require('electron');

export const CommsContext = React.createContext<any>(null);

/**
 * MANAGES THE FOLLOWING DATA AND ACTIONS:
 * @property  {Array} commsData Communications data of current application
 * @method    setCommsData
 * @method    fetchCommsData
 */

interface Props {
  children: any;
}
const CommsContextProvider: React.FC<Props> = React.memo((props) => {
    throw new Error("STUB");
});

export default CommsContextProvider;
