import React, { useEffect, useState, useRef } from "react";
//import ActOnNewLicense from ""
import "../../../Style/Scruitiny.css";
import ApplicationFlowModal from "../../ApplicationFlowModel";
import ApplicationDocumentsModal from "../../ApplicationDocumentsModel";
import ForwardApplicationModal from "../../ForwardApplicationModal";
import SendBackApplicationModal from "../../SendBackApplicationModel";
import RejectApplicationModal from "../../RejectApplicationModel";
import ScrutinyApplicationModal from "../../ScrutinyApplicationModal";
import Looder from "../../Looder";

const ActOnNewLicenseApplication = () => {
  const currentDate = new Date();

  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  const toDateValue = new Date();

  const fromDateValue = new Date();
  fromDateValue.setDate(fromDateValue.getDate() - 30);

  const [fromDate, setFromDate] = useState(formatDate(fromDateValue));
  const [toDate, setToDate] = useState(formatDate(toDateValue));

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sendBackType, setSendBackType] = useState("0");

  const [showScrutinyPopup, setShowScrutinyPopup] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [scrutinyDocuments, setScrutinyDocuments] = useState([]);
  const [scrutinyLoading, setScrutinyLoading] = useState(false);
  const [scrutinyError, setScrutinyError] = useState("");

  const [showForwardPopup, setShowForwardPopup] = useState(false);
  const [selectedForwardApplication, setSelectedForwardApplication] =
    useState(null);
  const [forwardLoading, setForwardLoading] = useState(false);
  const [forwardError, setForwardError] = useState("");
  const [remarks, setRemarks] = useState("");

  const [showSendBackdPopup, setShowSendBackPopup] = useState(false);
  const [selectedSendBackApplication, setSelectedSendBackApplication] =
    useState(null);
  const [sendBackLoading, setSendBackLoading] = useState(false);
  const [sendBackError, setSendBackError] = useState("");
  const [sendBackRemarks, setSendBackRemarks] = useState("");
  const [isSendingBack, setIsSendingBack] = useState(false);

  const [showRejectdPopup, setShowRejectPopup] = useState(false);
  const [selectedRejectApplication, setSelectedRejectApplication] =
    useState(null);
  const [rejectLoading, setRejectLoading] = useState(false);
  const [rejectError, setRejectError] = useState("");
  const [rejectRemarks, setRejectRemarks] = useState("");

  const remarksInputRefs = useRef({});
  const [applicationComplete, setApplicationComplete] = useState("");
  const [isFlowModalOpen, setIsFlowModalOpen] = useState(false);
  const [flowResponse, setFlowResponse] = useState(null);
  const [actionAppId, setActionAppId] = useState(null);
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [docResponse, setDocResponse] = useState(null);
  const [looder, setLooder] = useState(false);

  const fetchApplications = async () => {
    try {
      debugger;
      setLoading(true);
      setError("");

      const applicationIdNo = localStorage.getItem("applicationIdNo");
      const userId = localStorage.getItem("userId");

      if (!applicationIdNo) {
        throw new Error("No application ID is set.");
      }

      const response = await fetch(
        `http://localhost:5214/api/ApplicationFlow/GetAccessPermissionHistory?userId=${encodeURIComponent(userId)}&fromDate=${fromDate}&toDate=${toDate}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch applications");
      }

      const data = await response.json();
      console.log("data", data);

      if (!data.success) {
        alert("api failed");
      }

      // If API directly returns an array
      setApplications(data.data);

      // If your API returns { data: [...] }
      // use:
      // setApplications(data.data);
    } catch (error) {
      console.error("Error fetching applications:", error);
      setError("Unable to load applications.");
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  // LOAD DATA WHEN PAGE OPENS

  useEffect(() => {
    fetchApplications();
  }, []);

  // SEARCH

  const handleSearch = () => {
    fetchApplications();
  };

  // ACTION HANDLER

  const handleAction = async (action, application) => {
    try {
      setLooder(true);
      debugger;
      console.log("Action:", action);
      console.log("Application:", application);
      let appId = application.applicationIdNo;
      if (appId) {
        setActionAppId(appId);
      }

      // Add navigation/API logic here
      if (action === "Life Cycle") {
        let appFlowData = await getApplicationFlowUser(appId);
        if (appFlowData) {
          console.log("Application Flow Data:", appFlowData);
          setFlowResponse(appFlowData);
          setIsFlowModalOpen(true);
        }
      } else if (action === "Attached Documents") {
        let appDocsData = await getApplicationDocumentsUser(appId);
        if (appDocsData) {
          console.log("Application Documents Data:", appDocsData);
          setIsDocModalOpen(true);
          setDocResponse(appDocsData);
        }
      }
    } catch (error) {

    }
    finally {
      setLooder(false);
    }
  };

  const getApplicationFlowUser = async (applicationIdNo) => {
    try {
      const response = await fetch(
        `http://localhost:5214/api/CommonLicense/GetLifeCycle?applicationIdNo=${encodeURIComponent(applicationIdNo)}`,
      );

      if (!response.ok) {
        throw new Error("Unable to get application flow details.");
      }

      const data = await response.json();

      console.log("Application Flow Details:", data);

      return data;
    } catch (error) {
      console.error("Application Flow API Error:", error);
      alert(error.message);
      return null;
    }
  };

  const getApplicationDocumentsUser = async (applicationIdNo) => {
    try {
      const catCode = applicationIdNo ? applicationIdNo.substring(3, 5) : "";
      const response = await fetch(
        `http://localhost:5214/api/CommonLicense/GetAttachDoc?applicationIdNo=${encodeURIComponent(applicationIdNo)}&catCode=${encodeURIComponent(catCode)}`,
      );

      if (!response.ok) {
        throw new Error("Unable to get application documents.");
      }

      const data = await response.json();

      console.log("Application Documents Details:", data);

      return data;
    } catch (error) {
      console.error("Application Documents API Error:", error);
      alert(error.message);
      return null;
    }
  };

  const handleSubmitScruiny = async () => {
    debugger;
    if (looder) return;
    try {
      setLooder(true);

      if (!scrutinyDocuments.length) {
        alert("No scrutiny documents found.");
        return;
      }

      // VALIDATION 1: Every document must have Yes or No selected
      const invalidDocument = scrutinyDocuments.find(
        (row) => row.isValid !== "Y" && row.isValid !== "N",
      );

      if (invalidDocument) {
        console.log("Document without selection:", invalidDocument);
        console.log("All scrutiny documents:", scrutinyDocuments);
        alert("Please select Yes or No for all documents.");
        return;
      }

      // VALIDATION 2: Remarks mandatory only when Valid = No
      const remarksMissing = scrutinyDocuments.find(
        (row) => row.isValid === "N" && !row.remarks?.trim(),
      );

      if (remarksMissing) {
        alert("Please give remark.");
        remarksInputRefs.current[remarksMissing.docId]?.focus();
        return;
      }

      // VALIDATION 3: Application Complete checking
      const hasInvalidDocument = scrutinyDocuments.some(
        (row) => row.isValid === "N",
      );

      if (hasInvalidDocument && applicationComplete !== "N") {
        alert("Please select No for Whether Application is Complete?");
        return;
      }

      if (!hasInvalidDocument && applicationComplete !== "Y") {
        alert(
          "All documents are valid. Please select Yes for Whether Application is Complete?",
        );
        return;
      }

      // ALL VALIDATIONS PASSED - CALL SAVE API
      const applicationIdNo =
        selectedApplication?.ApplicationIdNo ??
        selectedApplication?.applicationIdNo;

      // const flowData = await getApplicationFlowUser(applicationIdNo);

      // if (!flowData) {
      //   return;
      // }

      const userId = localStorage.getItem("userId");
      const userTypeCode = localStorage.getItem("userCode");

      const payload = scrutinyDocuments.map((row) => ({
        applicationIdNo: applicationIdNo,
        userId: userId,
        userTypeCode: userTypeCode,
        docId: row.docId,
        isValid: row.isValid,
        remarks: row.remarks || "",
        remarkDate: new Date().toISOString(),
      }));

      console.log("Scrutiny Save Payload:", payload);

      const response = await fetch(
        "http://localhost:5214/api/ApplicationScruitinyStatus/ApplicationScruitinyStatus",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Scrutiny save failed.");
      }

      alert("Application Scrutiny Successfully Done!");
      setShowScrutinyPopup(false);
    } catch (error) {
      console.error("Scrutiny Save Error:", error);
      alert(error.message || "Something went wrong.");
    } finally {
      setLooder(false);
    }
  };


  const handleScrutinyApplication = async (application) => {
    debugger;

    try {
      setLoading(false);
      setScrutinyLoading(false);
      console.log("Selected Application:", application);

      setSelectedApplication(application);
      setShowScrutinyPopup(true);
      setScrutinyDocuments([]);
      setScrutinyError("");
      setScrutinyLoading(true);

      // useEffect(() => {
      //   getDocuments();
      // }, []);

      // const getDocuments = async () => {

      const applicationIdNo =
        application.ApplicationIdNo ?? application.applicationIdNo;
      if (!applicationIdNo) {
        throw new Error("Application ID not found.");
      }
      // const url = `http://localhost:5214/api/ApplicationScruitinyStatus/GetApplicationScruitinyStatus?applicationIdNo=${encodeURIComponent(application.ApplicationIdNo)}`;
      const url = `http://localhost:5214/api/ApplicationScruitinyStatus/GetApplicationScruitinyStatus?applicationIdNo=${encodeURIComponent(applicationIdNo)}`;
      const response = await fetch(url);
      // response = await response.json();
      // console.log("response", response);

      if (!response.ok) {
        throw new Error("Unable to load scrutiny data");
      }

      const data = await response.json();
      console.log("Scrutiny API Response:", data);
      setScrutinyDocuments(data || []);
      setScrutinyLoading(false);

    } catch (error) {
      console.error("Scrutiny API Error:", error);
      setScrutinyError(error.message);
    } finally {
      setLooder(false);
    }
  };

  const handleSendBackSubmit = async () => {
    if (looder) return;

    try {
      setLooder(true);

      // 1. Validate remarks
      if (!sendBackRemarks.trim()) {
        alert("Please enter remarks.");
        return;
      }

      // 2. Get Application ID
      const applicationId =
        selectedSendBackApplication?.ApplicationIdNo ??
        selectedSendBackApplication?.applicationIdNo;

      if (!applicationId) {
        alert("Application ID not found.");
        return;
      }

      // 3. Validate Send Back Type
      if (sendBackType !== "0" && sendBackType !== "1") {
        alert("Please select a valid Send Back Type.");
        return;
      }

      // 4. Prevent multiple submissions
      if (isSendingBack) return;

      setIsSendingBack(true);

      // 5. Prepare payload
      const payload = {
        applicationIdNo: applicationId,
        userId: localStorage.getItem("userId"),
        remarks: sendBackRemarks.trim(),
        sendBackType: sendBackType,
      };

      // Validate User ID
      if (!payload.userId) {
        throw new Error("Logged-in User ID not found.");
      }

      console.log("Send Back Payload:", payload);

      // 6. Call ASP.NET Core API
      const response = await fetch("/api/ApplicationFlow/SendBackApplication", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      // 7. Read response safely
      const responseText = await response.text();

      let data = {};

      if (responseText) {
        // try {
        data = JSON.parse(responseText);
        // } catch {
        //   console.error("Invalid API response:", responseText);
        //   throw new Error(
        //     "API returned an invalid response. Check backend logs.",
        //   );
        // }
      }

      // 8. Handle HTTP errors
      if (!response.ok) {
        console.error("Backend error:", data);
        alert(data.message || "Unable to send back application.");

        // throw new Error(
        //   data.details ||
        //   data.message ||
        //   `Server error. HTTP Status: ${response.status}`,
        // );
      }

      // 9. Handle successful response
      if (data.success) {
        alert(data.message || "Application sent back successfully.");

        setSendBackRemarks("");
        setSendBackType("0");
        setShowSendBackPopup(false);

        // Refresh your application list here if required
      } else {
        alert(data.message || "Unable to send back application.");
      }

      setIsSendingBack(false);
    } catch (error) {
      console.error("Send Back Error:", error);

      alert(error.message || "Something went wrong.");
    } finally {
      // 10. Reset button loading state
      setLooder(false);
    }
  };

  const handleRejectSubmit = async () => {
    if (looder) return;

    try {
      setLooder(true);

      // STEP 1: Validate Remarks
      if (!rejectRemarks.trim()) {
        alert("Please enter remarks.");
        return;
      }

      const applicationIdNo = selectedRejectApplication?.applicationIdNo;

      if (!applicationIdNo) {
        throw new Error("Application ID not found.");
      }

      const RejStatusCode = "72";

      // STEP 4: Call RejectApplication API
      const response = await fetch(
        `http://localhost:5214/api/ApplicationFlow/RejectApplication?applicationIdNo=${encodeURIComponent(applicationIdNo)}&RejStatusCode=${encodeURIComponent(RejStatusCode)}&Remarks=${encodeURIComponent(rejectRemarks)}`,
        {
          method: "POST",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Application rejection failed.");
      }

      alert(data.message || "Application Rejected Successfully");
      setShowRejectPopup(false);
      fetchApplications();

      console.log("Rejection Response:", data);
    } catch (error) {
      console.error("Reject Application Error:", error);
      alert(error.message || "Unable to reject application.");
    }
    finally {
      setLooder(false);
    }
  };

  const handleForwardAction = async () => {
    if (looder) return;
    try {
      debugger;
      setLooder(true);
      if (!remarks.trim()) {
        alert("Please enter remarks.");
        return;
      }

      console.log(
        "Selected Application:",
        selectedForwardApplication.applicationIdNo,
      );

      const applicationIdNo = selectedForwardApplication.applicationIdNo;
      //application.ApplicationIdNo ?? application.applicationIdNo;

      if (!applicationIdNo) {
        throw new Error("Application ID not found.");
      }

      const regId = localStorage.getItem("regId");

      if (!regId) {
        throw new Error("Applicant ID not found. Please login again.");
      }

      // STEP 1: Get FlowUpto dynamically
      const flowResponse = await fetch(
        `http://localhost:5214/api/ApplicationFlow/GetApplicationFlowUser?applicationIdNo=${encodeURIComponent(applicationIdNo)}`,
      );

      if (!flowResponse.ok) {
        throw new Error(
          `Unable to get application flow details: ${await flowResponse.text()}`,
        );
      }

      const flowData = await flowResponse.json();

      const flowUpto = String(flowData.flowUpto);
      const userTypeCode = String(flowData.userTypeCode);

      console.log("FlowUpto:", flowUpto);

      const senderUserTypeCode = localStorage.getItem("userCode");
      const senderUserID = localStorage.getItem("userId");

      const nextUser = await fetch(
        `http://localhost:5214/api/ApplicationFlow/GetApplicationFlowNextUser?flowUpto=${encodeURIComponent(flowUpto)}&senderUserTypeCode=${encodeURIComponent(senderUserTypeCode)}`,
      );

      const Data = await nextUser.json();

      console.log("Next User Response:", Data);

      if (!Data.success) {
        throw new Error(`Unable to get User details: ${await nextUser.text()}`);
      }


      const ReciveruserID = String(Data.data.userID)
      const ReciveruserTypeCode = String(Data.data.userTypeCode)
      const slNo = parseInt(Data.data.slNo)
      const ReceiverForwardingLevel = slNo

      // STEP 2: Prepare all PlaAccessPermissionHistory columns
      const currentDate = new Date().toISOString();

      // const nextReceiver = ;
      // const receiverForwardingLevel = ;

      const obj = {
        applicationIdNo: applicationIdNo,
        flowUpto: flowUpto,

        transactionSiNo: 0, // Generated by backend
        transactionDate: currentDate,

        senderUserTypeCode: senderUserTypeCode,
        senderUserID: senderUserID,
        senderForwardingLevel: 0,

        receiverUserTypeCode: ReciveruserTypeCode,
        receiverUserID: ReciveruserID,
        receiverForwardingLevel: ReceiverForwardingLevel.toString(),

        preScrutinyStatus: null,
        fixDateEnquiry: null,

        transactionRemarks: `Application forwarded by ${senderUserID}`,
        transactionStatusCode: "F",

        oprDate: currentDate,
      };

      console.log("Forwarding Object:", obj);

      // STEP 3: Save forwarding history
      const response = await fetch(
        "http://localhost:5214/api/ApplicationFlow/AccessPermissionHistory",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(obj),
        },
      );

      const responseText = await response.text();

      console.log("HTTP Status:", response.status);
      console.log("API Response:", responseText);

      if (!response.ok) {
        throw new Error(responseText);
      }

      const data = JSON.parse(responseText);

      if (!data.success) {
        throw new Error(data.message || "Application forwarding failed.");
      }

      console.log("Saved History:", data);

      alert(data.message);
      setShowForwardPopup(false)
      fetchApplications();
    } catch (error) {
      console.error("Forward Application Error:", error);
      alert(error.message || "Unable to forward application.");
    }
    finally {
      setLooder(false);
    }
  };

  const handleForwardSubmit = async (application) => {
    debugger;

    console.log("Selected Application:", application);

    setSelectedForwardApplication(application);
    setShowForwardPopup(true);
    setForwardError("");
    setForwardLoading(true);
    setRemarks("");
  };

  const handleSendBackApplication = async (application) => {
    console.log("Selected Application:", application);

    setSelectedSendBackApplication(application);
    setShowSendBackPopup(true);
    setSendBackError("");
    setSendBackLoading(true);
    setSendBackRemarks("");
  };

  const handleRejectApplication = async (application) => {
    console.log("Selected Application:", application);

    setSelectedRejectApplication(application);
    setShowRejectPopup(true);
    setRejectError("");
    setRejectLoading(true);
    setRejectRemarks("");
  };

  return (
    <div className="act-container">
      {/* Header & Summary */}
      <div className="act-header">
        <div>
          <h1 className="act-title">Pending New License Applications</h1>
          <p className="act-subtitle">
            Review, scrutinize, and process incoming license requests
          </p>
        </div>
        <div className="act-badge-count">
          Total Records: <span>{applications.length}</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="act-filter-card">
        <div className="act-filter-group">
          <div className="act-input-wrapper">
            <label htmlFor="fromDate">From Date</label>
            <input
              id="fromDate"
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
          </div>

          <div className="act-input-wrapper">
            <label htmlFor="toDate">To Date</label>
            <input
              id="toDate"
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="act-btn-primary"
            onClick={handleSearch}
          >
            Search Applications
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {error && <div className="act-alert-error">{error}</div>}

      {/* Data Table */}
      <div className="act-table-card">
        <div className="act-table-responsive">
          <table className="act-table">
            <thead>
              <tr>
                <th className="col-sl">Sl. No.</th>
                <th className="col-details">Application Details</th>
                <th className="col-view">Documents &amp; Info</th>
                <th className="col-actions">Workflow Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* LOADING STATE */}
              {loading && (
                <tr>
                  <td colSpan="4" className="act-empty-state">
                    <div className="act-spinner"></div>
                    <span>Loading applications...</span>
                  </td>
                </tr>
              )}

              {/* EMPTY STATE */}
              {!loading && applications.length === 0 && (
                <tr>
                  <td colSpan="4" className="act-empty-state">
                    No pending applications found for the selected dates.
                  </td>
                </tr>
              )}

              {/* DATA ROWS */}
              {!loading &&
                applications.map((application, index) => (
                  <tr key={application.applicationIdNo || index}>
                    <td className="col-sl">{index + 1}</td>

                    {/* Application Details */}
                    <td className="col-details">
                      <div className="app-id-row">
                        <span className="app-id-pill">
                          {application.applicationIdNo}
                        </span>
                        <span className="app-date">
                          {/* Applied: {application.applicationDate} */}
                          Application Date:{" "}
                          {application.applicationDate
                            ? new Date(
                              application.applicationDate,
                            ).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric",
                            })
                            : "N/A"}
                        </span>
                      </div>
                      <div className="app-category">
                        {application.licenseeCatDesc}
                      </div>
                      <div className="app-applicant">
                        <span>Applicant / Site:</span>{" "}
                        <strong>{application.siteName}</strong>
                      </div>
                    </td>

                    {/* Click to View */}
                    <td className="col-view">
                      <div className="btn-stack-vertical">
                        <button
                          type="button"
                          className="btn-ghost"
                          onClick={() =>
                            handleAction("Application", application)
                          }
                        >
                          Application Form
                        </button>
                        <button
                          type="button"
                          className="btn-ghost"
                          onClick={() =>
                            handleAction("Attached Documents", application)
                          }
                        >
                          Attached Documents
                        </button>
                        <button
                          type="button"
                          className="btn-ghost"
                          onClick={() =>
                            handleAction("Payment Breakup", application)
                          }
                        >
                          Payment Breakup
                        </button>
                        <button
                          type="button"
                          className="btn-ghost"
                          onClick={() =>
                            handleAction("Life Cycle", application)
                          }
                        >
                          Life Cycle
                        </button>
                      </div>
                    </td>

                    {/* Click To (Workflow + Dynamic Actions) */}
                    <td className="col-actions">
                      <div className="action-grid">
                        <button
                          type="button"
                          className="btn-action btn-outline"
                          onClick={() => handleScrutinyApplication(application)}
                        >
                          Scrutiny
                        </button>
                        <button
                          type="button"
                          className="btn-action btn-info"
                          onClick={() => handleForwardSubmit(application)}
                        >
                          Forward Application
                        </button>
                        <button
                          type="button"
                          className="btn-action btn-warning"
                          onClick={() => handleSendBackApplication(application)}
                        >
                          Send Back Application
                        </button>
                        <button
                          type="button"
                          className="btn-action btn-danger"
                          onClick={() => handleRejectApplication(application)}
                        >
                          Reject Application
                        </button>
                        <button
                          type="button"
                          className="btn-action btn-success full-span"
                          onClick={() =>
                            handleAction("Generate Offer Letter", application)
                          }
                        >
                          Generate Offer Letter
                        </button>
                        <button
                          type="button"
                          className="btn-action btn-success full-span"
                          onClick={() =>
                            handleAction("Generate License", application)
                          }
                        >
                          Generate License
                        </button>

                        {/* Dynamic Action Links */}
                        {application.actionLinks?.map((action, actionIndex) => (
                          <button
                            key={actionIndex}
                            type="button"
                            className="btn-action btn-outline full-span"
                            disabled={action.disabled}
                            onClick={() =>
                              handleAction(action.name, application)
                            }
                          >
                            {action.name}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {showScrutinyPopup && false && (
        <div
          className="scrutiny-modal-overlay"
          onClick={() => setShowScrutinyPopup(false)}
        >
          <div
            className="scrutiny-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="scrutiny-modal-header">
              <div className="scrutiny-header-left">
                <div className="scrutiny-icon-box">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 11l3 3L22 4"></path>
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                  </svg>
                </div>

                <div>
                  <h3 className="scrutiny-modal-title">Application Scrutiny</h3>
                  <div className="scrutiny-id-row">
                    <span className="scrutiny-id-label">Application ID:</span>
                    <span className="scrutiny-id-badge">
                      {selectedApplication?.ApplicationIdNo ??
                        selectedApplication?.applicationIdNo ??
                        "N/A"}
                    </span>
                    {!scrutinyLoading && scrutinyDocuments.length > 0 && (
                      <span className="scrutiny-count-badge">
                        {scrutinyDocuments.length} Documents
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="scrutiny-modal-close"
                title="Close"
                onClick={() => setShowScrutinyPopup(false)}
              >
                &times;
              </button>
            </div>

            {/* Body */}
            <div className="scrutiny-modal-body">
              <div className="scrutiny-table-wrapper">
                <table className="scrutiny-modern-table">
                  <colgroup>
                    <col style={{ width: "6%" }} />
                    <col style={{ width: "33%" }} />
                    <col style={{ width: "10%" }} />
                    <col style={{ width: "14%" }} />
                    <col style={{ width: "9%" }} />
                    <col style={{ width: "11%" }} />
                    <col style={{ width: "17%" }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>Sl No.</th>
                      <th>Personal / Site Documents</th>
                      <th>Uploaded</th>
                      <th>Document Type</th>
                      <th>File</th>
                      <th>Valid</th>
                      <th>Remarks</th>
                    </tr>
                  </thead>

                  <tbody>
                    {scrutinyLoading ? (
                      <tr>
                        <td colSpan="7" className="scrutiny-state-cell">
                          Loading scrutiny documents...
                        </td>
                      </tr>
                    ) : scrutinyError ? (
                      <tr>
                        <td
                          colSpan="7"
                          className="scrutiny-state-cell scrutiny-error-text"
                        >
                          {scrutinyError}
                        </td>
                      </tr>
                    ) : scrutinyDocuments.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="scrutiny-state-cell">
                          No documents found.
                        </td>
                      </tr>
                    ) : (
                      scrutinyDocuments.map((row, index) => (
                        <tr key={`${row.docId}-${index}`}>
                          <td className="scrutiny-slno">{index + 1}</td>

                          <td className="scrutiny-doc-name">{row.docDesc}</td>

                          <td>
                            <span
                              className={
                                row.uploadStatus === "Y"
                                  ? "scrutiny-status-yes"
                                  : "scrutiny-status-no"
                              }
                            >
                              {row.uploadStatus === "Y"
                                ? "Yes"
                                : row.uploadStatus || "No"}
                            </span>
                          </td>

                          <td>
                            <span className="scrutiny-type-badge">
                              {row.document === "A"
                                ? "Personal Documents"
                                : row.document === "S"
                                  ? "Site Documents"
                                  : row.document}
                            </span>
                          </td>

                          <td>
                            {row.docUrl ? (
                              <a
                                href={row.docUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="scrutiny-view-link"
                              >
                                View
                              </a>
                            ) : (
                              <span className="scrutiny-no-file">-</span>
                            )}
                          </td>

                          <td>
                            <div className="scrutiny-radio-stack">
                              <label className="scrutiny-radio-label">
                                <input
                                  type="radio"
                                  name={`valid-${index}`}
                                  value="Y"
                                  checked={row.isValid === "Y"}
                                  onChange={() => {
                                    setScrutinyDocuments((prev) =>
                                      prev.map((item, i) =>
                                        i === index
                                          ? { ...item, isValid: "Y" }
                                          : item,
                                      ),
                                    );
                                  }}
                                />
                                <span>Yes</span>
                              </label>

                              <label className="scrutiny-radio-label">
                                <input
                                  type="radio"
                                  name={`valid-${index}`}
                                  value="N"
                                  checked={row.isValid === "N"}
                                  onChange={() => {
                                    setScrutinyDocuments((prev) =>
                                      prev.map((item, i) =>
                                        i === index
                                          ? { ...item, isValid: "N" }
                                          : item,
                                      ),
                                    );
                                  }}
                                />
                                <span>No</span>
                              </label>
                            </div>
                          </td>

                          <td>
                            <input
                              type="text"
                              className="scrutiny-remarks-input"
                              placeholder="Enter remarks..."
                              value={row.remarks || ""}
                              ref={(el) => {
                                remarksInputRefs.current[row.docId] = el;
                              }}
                              onChange={(e) => {
                                setScrutinyDocuments((prev) =>
                                  prev.map((item, i) =>
                                    i === index
                                      ? { ...item, remarks: e.target.value }
                                      : item,
                                  ),
                                );
                              }}
                            />
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer with Completion Question & Submit */}
            <div className="scrutiny-modal-footer">
              <div className="scrutiny-complete-box">
                <span className="scrutiny-complete-question">
                  Whether Application is Complete?{" "}
                  <span className="scrutiny-req">*</span>
                </span>

                <div className="scrutiny-complete-options">
                  <label className="scrutiny-radio-pill">
                    <input
                      type="radio"
                      name="applicationComplete"
                      value="Y"
                      checked={applicationComplete === "Y"}
                      onChange={(e) => setApplicationComplete(e.target.value)}
                    />
                    <span>Yes</span>
                  </label>

                  <label className="scrutiny-radio-pill">
                    <input
                      type="radio"
                      name="applicationComplete"
                      value="N"
                      checked={applicationComplete === "N"}
                      onChange={(e) => setApplicationComplete(e.target.value)}
                    />
                    <span>No</span>
                  </label>
                </div>
              </div>

              <div className="scrutiny-footer-actions">
                <button
                  type="button"
                  className="scrutiny-cancel-btn"
                  onClick={() => setShowScrutinyPopup(false)}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="scrutiny-submit-btn"
                  onClick={handleSubmitScruiny}
                >
                  Submit Scrutiny
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {showScrutinyPopup && (
        <ScrutinyApplicationModal
          showScrutinyPopup={showScrutinyPopup}
          setShowScrutinyPopup={setShowScrutinyPopup}
          selectedApplication={selectedApplication}
          scrutinyLoading={scrutinyLoading}
          scrutinyError={scrutinyError}
          scrutinyDocuments={scrutinyDocuments}
          setScrutinyDocuments={setScrutinyDocuments}
          remarksInputRefs={remarksInputRefs}
          applicationComplete={applicationComplete}
          setApplicationComplete={setApplicationComplete}
          handleSubmitScruiny={handleSubmitScruiny}
        />
      )}

      {showForwardPopup && false && (
        <div
          className="forward-modal-overlay"
          onClick={() => {
            setRemarks("");
            setShowForwardPopup(false);
          }}
        >
          <div
            className="forward-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="forward-modal-header">
              <div className="forward-header-left">
                <div className="forward-icon-box">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </div>

                <div>
                  <h3 className="forward-modal-title">Forward Application</h3>
                  <div className="forward-id-row">
                    <span className="forward-id-label">Application ID:</span>
                    <span className="forward-id-badge">
                      {selectedForwardApplication?.ApplicationIdNo ??
                        selectedForwardApplication?.applicationIdNo ??
                        "N/A"}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="forward-modal-close"
                title="Close"
                onClick={() => {
                  setRemarks("");
                  setShowForwardPopup(false);
                }}
              >
                &times;
              </button>
            </div>

            {/* Body */}
            <div className="forward-modal-body">
              <div className="forward-info-banner">
                Add forwarding notes or scrutiny observations below. This
                message will be visible to the next reviewing officer.
              </div>

              <div className="forward-field-group">
                <label htmlFor="forwardRemarksInput" className="forward-label">
                  Forwarding Remarks{" "}
                  <span className="forward-required-star">*</span>
                </label>
                <textarea
                  id="forwardRemarksInput"
                  className="forward-textarea"
                  rows="6"
                  placeholder="Enter your forwarding remarks here..."
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                />
                <div className="forward-char-count">
                  {remarks.length} characters
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="forward-modal-footer">
              <button
                type="button"
                className="forward-cancel-btn"
                onClick={() => {
                  setRemarks("");
                  setShowForwardPopup(false);
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                className="forward-submit-btn"
                onClick={handleForwardAction}
                disabled={!remarks.trim()}
              >
                Forward Application
              </button>
            </div>
          </div>
        </div>
      )}
      {showForwardPopup && (
        <ForwardApplicationModal
          isOpen={showForwardPopup}
          onClose={() => setShowForwardPopup(false)}
          application={selectedForwardApplication}
          remarks={remarks}
          setRemarks={setRemarks}
          onSubmit={handleForwardAction}
        />
      )}

      {showSendBackdPopup && false && (
        <div
          className="sendback-modal-overlay"
          onClick={() => {
            if (isSendingBack) return;
            setSendBackRemarks("");
            setSendBackType("0");
            setShowSendBackPopup(false);
          }}
        >
          <div
            className="sendback-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sendback-modal-header">
              <div className="sendback-header-left">
                <div className="sendback-icon-box">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#d97706"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 14 4 9 9 4"></polyline>
                    <path d="M20 20v-7a4 4 0 0 0-4-4H4"></path>
                  </svg>
                </div>

                <div>
                  <h3 className="sendback-modal-title">
                    Send Back Application
                  </h3>
                  <div className="sendback-id-row">
                    <span className="sendback-id-label">Application ID:</span>
                    <span className="sendback-id-badge">
                      {selectedSendBackApplication?.ApplicationIdNo ??
                        selectedSendBackApplication?.applicationIdNo ??
                        "N/A"}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="sendback-modal-close"
                title="Close"
                disabled={isSendingBack}
                onClick={() => {
                  setSendBackRemarks("");
                  setSendBackType("0");
                  setShowSendBackPopup(false);
                }}
              >
                &times;
              </button>
            </div>

            {/* Body */}
            <div className="sendback-modal-body">
              <div className="sendback-info-banner">
                Select the target recipient and specify the corrections or
                clarifications required before resubmission.
              </div>

              {/* Send Back To Dropdown */}
              <div className="sendback-field-group">
                <label htmlFor="sendBackTypeSelect" className="sendback-label">
                  Send Back To <span className="sendback-required-star">*</span>
                </label>
                <select
                  id="sendBackTypeSelect"
                  className="sendback-select"
                  value={sendBackType}
                  onChange={(e) => setSendBackType(e.target.value)}
                  disabled={isSendingBack}
                >
                  <option value="0">Default</option>
                  <option value="1">Applicant</option>
                </select>
              </div>

              {/* Remarks Textarea */}
              <div className="sendback-field-group">
                <label
                  htmlFor="sendBackRemarksInput"
                  className="sendback-label"
                >
                  Send Back Remarks{" "}
                  <span className="sendback-required-star">*</span>
                </label>
                <textarea
                  id="sendBackRemarksInput"
                  className="sendback-textarea"
                  rows="6"
                  placeholder="Enter reason for sending back the application..."
                  value={sendBackRemarks}
                  onChange={(e) => setSendBackRemarks(e.target.value)}
                  disabled={isSendingBack}
                />
                <div className="sendback-char-count">
                  {sendBackRemarks.length} characters
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="sendback-modal-footer">
              <button
                type="button"
                className="sendback-cancel-btn"
                disabled={isSendingBack}
                onClick={() => {
                  setSendBackRemarks("");
                  setSendBackType("0");
                  setShowSendBackPopup(false);
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                className="sendback-submit-btn"
                onClick={handleSendBackSubmit}
                disabled={isSendingBack || !sendBackRemarks.trim()}
              >
                {isSendingBack ? "Sending..." : "Send Back Application"}
              </button>
            </div>
          </div>
        </div>
      )}
      {showSendBackdPopup && (
        <SendBackApplicationModal
          isOpen={showSendBackdPopup}
          onClose={() => setShowSendBackPopup(false)}
          application={selectedSendBackApplication}
          sendBackType={sendBackType}
          setSendBackType={setSendBackType}
          remarks={sendBackRemarks}
          setRemarks={setSendBackRemarks}
          isSendingBack={isSendingBack}
          onSubmit={handleSendBackSubmit}
        />
      )}

      {showRejectdPopup && false && (
        <div
          className="reject-modal-overlay"
          onClick={() => {
            setRejectRemarks("");
            setShowRejectPopup(false);
          }}
        >
          <div
            className="reject-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="reject-modal-header">
              <div className="reject-header-left">
                <div className="reject-icon-box">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="15" y1="9" x2="9" y2="15"></line>
                    <line x1="9" y1="9" x2="15" y2="15"></line>
                  </svg>
                </div>

                <div>
                  <h3 className="reject-modal-title">Reject Application</h3>
                  <div className="reject-id-row">
                    <span className="reject-id-label">Application ID:</span>
                    <span className="reject-id-badge">
                      {selectedRejectApplication?.ApplicationIdNo ??
                        selectedRejectApplication?.applicationIdNo ??
                        "N/A"}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="reject-modal-close"
                title="Close"
                onClick={() => {
                  setRejectRemarks("");
                  setShowRejectPopup(false);
                }}
              >
                &times;
              </button>
            </div>

            {/* Body */}
            <div className="reject-modal-body">
              <div className="reject-warning-banner">
                Please provide a clear reason for rejecting this application.
                This remark will be recorded in the application history.
              </div>

              <div className="reject-field-group">
                <label htmlFor="rejectRemarksInput" className="reject-label">
                  Rejection Remarks <span className="required-star">*</span>
                </label>
                <textarea
                  id="rejectRemarksInput"
                  className="reject-textarea"
                  rows="6"
                  placeholder="Enter detailed reason for rejection..."
                  value={rejectRemarks}
                  onChange={(e) => setRejectRemarks(e.target.value)}
                />
                <div className="reject-char-count">
                  {rejectRemarks.length} characters
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="reject-modal-footer">
              <button
                type="button"
                className="reject-cancel-btn"
                onClick={() => {
                  setRejectRemarks("");
                  setShowRejectPopup(false);
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                className="reject-submit-btn"
                onClick={handleRejectSubmit}
                disabled={!rejectRemarks.trim()}
              >
                Reject Application
              </button>
            </div>
          </div>
        </div>
      )}
      {showRejectdPopup && (
        <RejectApplicationModal
          isOpen={showRejectdPopup}
          onClose={() => setShowRejectPopup(false)}
          application={selectedRejectApplication}
          remarks={rejectRemarks}
          setRemarks={setRejectRemarks}
          onSubmit={handleRejectSubmit}
        />
      )}

      {isFlowModalOpen && (
        <ApplicationFlowModal
          isOpen={isFlowModalOpen}
          onClose={() => setIsFlowModalOpen(false)}
          apiResponse={flowResponse}
          applicationIdNo={actionAppId}
        />
      )}

      {isDocModalOpen && (
        <ApplicationDocumentsModal
          isOpen={isDocModalOpen}
          onClose={() => setIsDocModalOpen(false)}
          apiResponse={docResponse}
          applicationIdNo={actionAppId}
        />
      )}

      {looder && <Looder />}
    </div>
  );
};

export default ActOnNewLicenseApplication;
