import React, { useEffect, useState} from 'react';

export const QueryContext = React.createContext<any>(null);

/**
 * MANAGES THE FOLLOWING DATA AND ACTIONS:
 * @property  {Array} selectedMetrics 
 * @method    setSelectedMetrics
 */

interface Props {
  children: any
}

const QueryContextProvider: React.FC<Props> = React.memo(({ children }) => {
    throw new Error("STUB");
});

export default QueryContextProvider;
