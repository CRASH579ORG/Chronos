/* eslint-disable react/no-array-index-key */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
import React, { useContext, useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
import { DashboardContext } from '../../context/DashboardContext'
import { ApplicationContext } from '../../context/ApplicationContext';
import './ServicesModal.scss';
import lightAndDark from '../../components/Styling';


import ServicesLink from './ServicesLink';

interface ServicesModalProps {
  i: number;
  app: string;
}



// v10: Seems to never have been updated for cloud-based info...
// servicesModal is re-rendered depending on i and application passed in...
const ServicesModal: React.FC<ServicesModalProps> = React.memo(({ i, app }) => {
    throw new Error("STUB");
});

export default ServicesModal;
