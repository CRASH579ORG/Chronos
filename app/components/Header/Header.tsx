import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ApplicationContext } from '../../context/ApplicationContext';
import { DashboardContext } from '../../context/DashboardContext';
import './styles.scss';
import ServiceDropdown from './ServiceDropdown';
import LiveToggle from './LiveToggle';

interface HeaderProps {
    app: any;  // Consider defining a more specific type if possible
    service?: string;  // Marking as optional if not all usages of Header need the service
    live?: boolean;  // Optional boolean for live status
    setLive?: React.Dispatch<React.SetStateAction<boolean>>;  // Optional function to change live status
  }
  

  const Header: React.FC<HeaderProps> = ({ app, service, live, setLive }) => {
      throw new Error("STUB");
  };

export default Header;