import React, { useState, useCallback } from 'react';
import Electron from 'electron';
import { eventTransformer } from './helpers';

const { ipcRenderer } = window.require('electron');

export const EventContext = React.createContext<any>(null);

/**
 * MANAGES THE FOLLOWING DATA AND ACTIONS:
 * @property  {Object} eventData
 * @method    fetchEventData
 * @method    setEventData
 */

interface Props {
  children: any;
}

const EventContextProvider: React.FC<Props> = React.memo(({ children }) => {
    throw new Error("STUB");
});
export default EventContextProvider;
