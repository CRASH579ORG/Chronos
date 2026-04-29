/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardContext } from '../context/DashboardContext';
import '../';

const { ipcRenderer } = window.require('electron');

const SignUp:React.FC = React.memo(() => {
    throw new Error("STUB");
});

export default SignUp;
