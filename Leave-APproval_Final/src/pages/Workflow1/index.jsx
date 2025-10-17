import React from "react";
import Navbar from "../../components/Navbarr.jsx";
import Header from "../../components/Headerr.jsx";
import EmployeeProfile from "../../components/EmployeeProfile.jsx";
import RequiredInfo from "../../components/RequiredInfooo.jsx";
import LeaveApprovalForm from "../../components/LeaveApprovalForm.jsx";

export default function Workflow1Page() {
  return (
    <>
      <Navbar />
      <Header
        breadcrumb="My Workspace > Leave Approval Request"
        title="Leave Request or Cancel - Manager Approval"
        showBackArrow={true}
        showClockIcon={true}
      />
      <EmployeeProfile />
      <RequiredInfo />
      <LeaveApprovalForm />
    </>
  );
}
