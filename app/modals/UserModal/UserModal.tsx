/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useContext, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import PersonIcon from '@mui/icons-material/Person';
import { DashboardContext } from '../../context/DashboardContext';
import { guestUser } from '../../context/helpers';
import './UserModal.scss';
import { Button } from '@mui/material';
import { TModalSetter } from '../../components/Occupied/types/Occupied';

const { ipcRenderer } = window.require('electron');

interface UserModalProps {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const UserModal: React.FC<TModalSetter> = React.memo(({ setModal }) => {
    throw new Error("STUB");
});

export default UserModal;
