
import React from "react";
import { Card,CardHeader,IconButton,CardContent,Typography } from "@mui/material";
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import UpdateIcon from '@mui/icons-material/Update';
import './styles.scss';
import { getEventHandlers } from './EventHandlers';

interface ApplicationCardProps {
  application: any[];
  i: number;
  setModal: (modalState: { isOpen: boolean; type: string }) => void;
  classes: any;
}

import './styles.scss'

const ApplicationsCard:React.FC<ApplicationCardProps> = (props) => {
    throw new Error("STUB");
};

export default ApplicationsCard;
