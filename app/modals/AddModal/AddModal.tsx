/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useState, useContext, useCallback } from 'react';
import { DashboardContext } from '../../context/DashboardContext';
import './AddModal.scss';
import { TModalSetter } from '../../components/Occupied/types/Occupied';
import ServiceDBType from './ServiceDBType';
import ServicesDescription from './ServicesDescription';

interface IFields {
  typeOfService: string;
  database: string;
  URI: string;
  name: string;
  description: string;
}

interface IDashboard {
  addApp: (fields:any) => void;
  setApplications: any;
}

type InputElement = React.ChangeEvent<HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement>;
type FormElement = React.FormEvent<HTMLFormElement>;

const AddModal: React.FC<TModalSetter> = React.memo(({ setModal }) => {
    throw new Error("STUB");
});

export default AddModal;
