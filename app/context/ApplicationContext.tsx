import React, { useState, useCallback } from 'react';
import Electron from 'electron';

const { ipcRenderer } = window.require('electron');

/**
 * MANAGES THE FOLLOWING DATA AND ACTIONS:
 * @property  {string} app Name of the current application in view
 * @property  {Array} servicesData The microservices of that application
 * @method    fetchServicesNames
 * @method    connectToDB
 * @method    getSavedMetrics
 */

interface AppContextProps {
  children: any;
}

export const ApplicationContext = React.createContext<any>(null);

const ApplicationContextProvider: React.FC<AppContextProps> = React.memo(props => {
    throw new Error("STUB");
});

export default ApplicationContextProvider;


//   /**
//  * @function tryParseJson - a function that will parse the JSON data into an object. If there is any error during parsing (a.k.a there is a circular inside the JSON data), console log the error
//  * @param jsonString - JSON data that is received from backend
//  * @return an object with all information from backend
//  */
//   function tryParseJSON(jsonString: string) {
//     try {
//       const o = JSON.parse(jsonString);

//       if (o && typeof o === 'object') {
//         return o;
//       }
//     } catch (e) {
//       console.log({ error: e });
//     }
//     return false;
//   }
