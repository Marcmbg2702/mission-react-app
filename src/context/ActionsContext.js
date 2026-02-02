import React, { createContext, useContext, useState } from 'react';

const ActionsContext = createContext();

export function ActionsProvider({ children }) {
  const [showNewMission, setShowNewMission] = useState(false);
  const [showNewHoliday, setShowNewHoliday] = useState(false);
  const [showNewUser, setShowNewUser] = useState(false);
  const [showNewTraining, setShowNewTraining] = useState(false);
  const [showNewPlanning, setShowNewPlanning] = useState(false);

  const openNewMission = () => {
    setShowNewMission(true);
  };

  const closeNewMission = () => {
    setShowNewMission(false);
  };

  const openNewHoliday = () => {
    setShowNewHoliday(true);
  };

  const closeNewHoliday = () => {
    setShowNewHoliday(false);
  };

  const openNewUser = () => {
    setShowNewUser(true);
  };

  const closeNewUser = () => {
    setShowNewUser(false);
  };

  const openNewTraining = () => {
    setShowNewTraining(true);
  };

  const closeNewTraining = () => {
    setShowNewTraining(false);
  };

  const openNewPlanning = () => {
    setShowNewPlanning(true);
  };

  const closeNewPlanning = () => {
    setShowNewPlanning(false);
  };

  const value = {
    showNewMission,
    setShowNewMission,
    openNewMission,
    closeNewMission,
    showNewHoliday,
    setShowNewHoliday,
    openNewHoliday,
    closeNewHoliday,
    showNewUser,
    setShowNewUser,
    openNewUser,
    closeNewUser,
    showNewTraining,
    setShowNewTraining,
    openNewTraining,
    closeNewTraining,
    showNewPlanning,
    setShowNewPlanning,
    openNewPlanning,
    closeNewPlanning,
  };

  return (
    <ActionsContext.Provider value={value}>
      {children}
    </ActionsContext.Provider>
  );
}

export function useActions() {
  const context = useContext(ActionsContext);
  if (!context) {
    throw new Error('useActions must be used within ActionsProvider');
  }
  return context;
}
