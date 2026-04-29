/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useState, useContext, useCallback } from 'react';
import { DashboardContext } from '../../context/DashboardContext';


import { TModalSetter } from '../../components/Occupied/types/Occupied';
import AwsServiceInstance from './AwsServiceInstance';
import AwsRegion from './AwsRegion';
import AwsKeyUrl from './AwsKeyUrl';
import AwsDescription from './AwsDescription';
import './AwsModal.scss';
interface AwsFields {
  typeOfService: string;
  instance: string;
  region: string;
  accessKey: string;
  secretAccessKey: string;
  name: string;
  description?: string;
  awsUrl ?: string;
}

interface IDashboard {
  addAwsApp: (fields: AwsFields) => void;
}

// interface AddModalProps {
//   setOpen: React.Dispatch<React.SetStateAction<boolean>>;
// }

type InputElement = React.ChangeEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>;
type FormElement = React.FormEvent<HTMLFormElement>;

const AwsModal: React.FC<TModalSetter> = React.memo(({ setModal }) => {
    throw new Error("STUB");
});

export default AwsModal;
