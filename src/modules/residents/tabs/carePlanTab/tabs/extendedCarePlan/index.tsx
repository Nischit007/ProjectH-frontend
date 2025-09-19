import React from 'react';
import MobilityTransferPage from './MobilityTransferPage';
import SelfAdministrationPage from './SelfAdministrationPage';

export default function index() {
  return (
    <div className="flex flex-col gap-5">
      <MobilityTransferPage />
      <SelfAdministrationPage />
    </div>
  );
}
