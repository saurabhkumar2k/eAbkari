import React, { useEffect, useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, ShieldAlert } from "lucide-react";

import { createApplicant } from "../../../Model/Applicant";
import { createHCRApplicant } from "../../../Model/HCRApplicant";
import { createHCRAdditional } from "../../../Model/HCRAdditional";
import { createTrain } from "../../../Model/HCRTrainDetails";

// import HcrApplicantDetails from "./HcrApplicantDetail";

import HcrApplicantStep from "./HcrApplicantStep";
import HcrRestaurantStep from "./HcrRestaurantStep";
import HcrAdditionalStep from "./HcrAdditionalStep";
import HcrPersonalDocumentsStep from "./HcrPersonalDocumentsStep";
import HcrSiteDocumentsStep from "./HcrSiteDocumentsStep";
import HcrDeclarationStep from "./HcrDeclarationStep";
// import RestaurantAdditionalDetails from "../../../components/RestaurantAdditionalDetails";
import Loader from "../../../components/Looder";

import {
  validateAdditionalSiteData,
  validateSiteData,
  validateTrainData,
  validateApplicantData,
  validateUploadedDocuments,
} from "./HcrApplicationValidation";

import {
  validateDirectors,
  validateRestaurantDetails,
  validateClubDetails,
  validateTrainRoutes,
  Cat_Label,
} from "../validation";

import ReceiptSuccessHCR from "../../../components/ReceiptSuccessHCR";

export default function HcrLicensee({
  ownerType,
  selectedLicensee,
  regId,
  onBackToDashboard,
  showToast,
}) {
  // =========================================================
  // Main Wizard
  // =========================================================

  const [currentStep, setCurrentStep] = useState(1);

  const [applicationIdNo, setApplicationId] = useState(
    localStorage.getItem("applicationIdNo"),
  );

  // =========================================================
  // Forms
  // =========================================================
  const [applicantForm, setApplicantForm] = useState(createApplicant());

  const [declarationFrom, setDeclarationFrom] = useState({ undertakingAccept: false });

  const [siteForm, setSiteForm] = useState(createHCRApplicant());

  const [additionalFrom, setAdditionalFrom] = useState(createHCRAdditional());
  const [trainFrom, setTrainFrom] = useState(createTrain());

  // =========================================================
  // Master Data
  // =========================================================

  const [states, setStates] = useState([]);

  const [applicantDistricts, setApplicantDistricts] = useState([]);

  const [applicantSubDivisions, setApplicantSubDivisions] = useState([]);

  const [restaurantDistricts, setRestaurantDistricts] = useState([]);

  const [restaurantSubDivisions, setRestaurantSubDivisions] = useState([]);

  const [restaurantPoliceStations, setRestaurantPoliceStations] = useState([]);

  const [constitutionTypes, setConstitutionTypes] = useState([]);

  const [licenseGroups, setLicenseGroups] = useState([]);

  // =========================================================
  // Questions
  // =========================================================

  const [questions, setQuestions] = useState([]);

  const [questionsAnswers, setQuestionsAnswers] = useState([]);

  // =========================================================
  // Documents
  // =========================================================

  const [documents, setDocuments] = useState([]);

  const [appUploadedFiles, setAppUploadedFiles] = useState({});
  const [siteUploadedFiles, setSiteUploadedFiles] = useState({});

  // =========================================================
  // Additional
  // =========================================================

  const [hoursOfSaleList, setHoursOfSaleList] = useState([]);
  const [starCategory, setStarCategory] = useState([]);
  const [starCategoryRating, setStarCategoryRating] = useState([]);
  const [constitutionType, setConstitutionType] = useState([]);

  // =========================================================
  // Errors
  // =========================================================

  const [applicantErrors, setApplicantErrors] = useState({});

  const [siteFormErrors, setSiteFormErrors] = useState({});

  const [additionalFormErrors, setAdditionalFormErrors] = useState({});

  const [trainFromErrors, setTrainFromErrors] = useState({});

  const HCRTrainFieldsCategories = ["52", "43"];
  const [personalDocumentsErrors, setPersonalDocumentsErrors] = useState({});
  const [siteDocumentsErrors, setSiteDocumentsErrors] = useState({});
  const [declarationErrors, setDeclarationErrors] = useState({});

  const [formErrors, setFormErrors] = useState({});

  // =========================================================
  // Success
  // =========================================================

  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [receiptData, setReceiptData] = useState(null);

  const [looder, setLooder] = useState(false);

  // =========================================================
  // Selected license
  // =========================================================

  const selectedLicenseCode =
    typeof selectedLicensee === "string"
      ? selectedLicensee
      : selectedLicensee?.code || selectedLicensee?.licenseeCatCode || "";

  const selectedLicenseId = selectedLicenseCode;

  // =========================================================
  // Toast
  // =========================================================

  // console.log("HcrLicensee additionalFrom:", additionalFrom);

  const [toast, setToast] = useState(null);

  const triggerToast = (message, type = "success") => {
    setToast({
      message,
      type,
    });
  };

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast]);

  // =========================================================
  // Save selection
  // =========================================================

  useEffect(() => {
    if (regId) {
      localStorage.setItem("regId", regId);
    }

    if (ownerType) {
      localStorage.setItem("ownerType", ownerType);
    }

    if (selectedLicenseCode) {
      localStorage.setItem("catCode", selectedLicenseCode);
    }
  }, [regId, ownerType, selectedLicenseCode]);

  // =========================================================
  // Steps
  // =========================================================

  const currentLicenseSteps = useMemo(() => {
    return (CatCode) => {
      const isTrainCategory = HCRTrainFieldsCategories.includes(CatCode);

      return [
        {
          num: 1,
          id: "applicant",
          label: "Applicant Details",
          sub: "Demographics",
        },
        {
          num: 2,
          id: `${Cat_Label[CatCode]}`,
          label: `${Cat_Label[CatCode]} Details`,
          sub: "Site Address",
        },
        // {
        //   num: 3,
        //   id: "additional",
        //   label: "Additional Details",
        //   sub: "Additional Information",
        // },
        ...(!isTrainCategory
          ? [
            {
              num: 3,
              id: "additional",
              label: "Additional Details",
              sub: "Additional Information",
            },
          ]
          : []),
        {
          num: 4,
          id: "personalDocuments",
          label: "Documents",
          sub: "Personal Documents",
        },
        {
          num: 5,
          id: "siteDocuments",
          label: "Documents",
          sub: "Site Documents",
        },
        {
          num: 6,
          id: "declaration",
          label: "Declaration",
          sub: "Submit",
        },
      ];
    };
  }, []);

  // =========================================================
  // Applicant
  // =========================================================

  const handleApplicantChange = (field, value) => {
    setApplicantForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setApplicantErrors((prev) => ({
      ...prev,
      [field]: null,
    }));
  };

  const handleDeclarationChange = (field, value) => {
    // console.log("handleDeclarationChange field:", field, "value:", value, declarationFrom);
    setDeclarationFrom((prev) => ({
      ...prev,
      [field]: value,
    }));

    setDeclarationErrors((prev) => ({
      ...prev,
      [field]: null,
    }));
  };

  const validateApplicant = () => {
    //debugger;
    const errors = validateApplicantData(applicantForm);

    // Update state and trigger toast notifications
    setApplicantErrors(errors);

    if (Object.keys(errors).length > 0) {
      triggerToast(
        "Please verify required fields in applicant profile.",
        "error",
      );
      return false;
    }

    return true;
  };

  // =========================================================
  // Restaurant
  // =========================================================
  const handleRestaurantChange = (field, value) => {
    setSiteForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSiteFormErrors((prev) => ({
      ...prev,
      [field]: null,
    }));

    if (field === "State") {
      fetchDistricts(value, "siteForm");
    }

    if (field === "DistrictCode") {
      fetchSubDivisions(value, "siteForm");
      fetchPoliceStations(value, "siteForm");
    }
  };

  const validateRestaurant = () => {
    //debugger;

    // Check required text & code dropdown fields using your generic check
    const errors = validateSiteData(siteForm);

    // Set the error state
    setSiteFormErrors(errors);

    // Trigger Toast alerts if fields fail validation
    if (Object.keys(errors).length > 0) {
      triggerToast("Please verify restaurant/site details.", "error");
      return false;
    }

    return true;
  };

  const validateTrain = (licenseCode) => {
    //debugger;

    // Check required text & code dropdown fields using your generic check
    const errors = validateTrainData(trainFrom, licenseCode);

    // Set the error state
    setTrainFromErrors(errors);

    debugger;

    // 1. Check top-level plain string errors (skips the nested routes object)
    const hasStringErrors = Object.keys(errors).some((key) => {
      if (key === "routes") return false; // Skip the nested routes object here
      return typeof errors[key] === "string" && errors[key].trim() !== "";
    });

    // 2. Check if the nested routes array contains any real row error objects
    const hasRouteErrors =
      Array.isArray(errors.routes?.errors) &&
      errors.routes.errors.some(
        (err) => err !== null && Object.keys(err || {}).length > 0,
      );

    // 3. Stop submission if there are string errors, row errors, or a global route error
    if (hasStringErrors || hasRouteErrors || errors.routes?.globalError) {
      triggerToast("Please verify Train details.", "error");
      return false;
    }




    return true;
  };

  // =========================================================
  // Additional
  // =========================================================

  const handleAdditionalChange = (field, value) => {
    // console.log("Test 3333333333333",additionalFrom)
    setAdditionalFrom((prev) => ({
      ...prev,
      [field]: value,
    }));

    setAdditionalFormErrors((prev) => ({
      ...prev,
      [field]: null,
    }));
  };

  const handleTrainChange = (field, value) => {
    // console.log("Test 3333333333333")
    setTrainFrom((prev) => ({
      ...prev,
      [field]: value,
    }));

    setTrainFromErrors((prev) => ({
      ...prev,
      [field]: null,
    }));
  };

  const validateAdditionalSiteDetails = () => {
    //debugger;

    // console.log(additionalFrom);
    const AdditionalRestaurantFrom = additionalFrom;
    // AdditionalRestaurantFrom.questions = questions;
    // AdditionalRestaurantFrom.questionsAnswers = questionsAnswers;
    const errors = validateAdditionalSiteData(
      AdditionalRestaurantFrom,
      selectedLicenseCode,
    );
    // console.log(errors);

    // console.log("Test 111111111111")
    // Set the error state
    setAdditionalFormErrors(errors);

    // Trigger Toast alerts if fields fail validation
    // if (
    //   Object.keys(errors).length > 0 &&
    //   Array.isArray(errors.directors?.errors) &&
    //   errors.directors.errors.some(err => err !== null)
    // )

    const hasStringErrors = Object.keys(errors).some((key) => {
      if (key === "directors") return false; // Skip the nested object here
      if (key === "clubDetails") return false; // Skip the nested object here
      return errors[key] !== ""; // Returns true if an error string is not empty
    });

    // 2. Check if the nested directors array contains any real error objects
    const hasDirectorErrors =
      Array.isArray(errors.directors?.errors) &&
      errors.directors.errors.some(
        (err) => err !== null && Object.keys(err || {}).length > 0,
      );

    const hasClubDetailsErrors =
      Array.isArray(errors.clubDetails?.errors) &&
      errors.clubDetails.errors.some(
        (err) => err !== null && Object.keys(err || {}).length > 0,
      );

    // 3. Stop submission if either condition is true
    if (hasStringErrors || hasDirectorErrors || hasClubDetailsErrors || errors.directors?.globalError) {
      triggerToast(
        "Please verify restaurant/site additional details.",
        "error",
      );
      return false;
    }

    return true;
  };

  const validateApplicationDocuments = (documents, uploadedFiles, type) => {
    const errors = validateUploadedDocuments(documents, uploadedFiles);
    // console.log("validateApplicationDocuments errors:", errors);

    if (type === "P" && ((errors && errors.isValid === false) || (errors && errors.errors && Object.keys(errors.errors).length > 0))) {
      setPersonalDocumentsErrors(errors);
      return false;
    }
    if (type === "S" && ((errors && errors.isValid === false) || (errors && errors.errors && Object.keys(errors.errors).length > 0))) {
      setSiteDocumentsErrors(errors);
      return false;
    }
    return true;
  };

  // =========================================================
  // API - State
  // =========================================================

  useEffect(() => {
    fetch("http://localhost:5214/api/LGDiretory/getState")
      .then((res) => res.json())
      .then((data) => {
        setStates(data || []);
      })
      .catch((error) => {
        console.error("State API Error:", error);
      });
  }, []);

  // =========================================================
  // API - Constitution
  // =========================================================

  useEffect(() => {
    fetch("http://localhost:5214/api/LGDiretory/ConstitutionType")
      .then((res) => res.json())
      .then((data) => {
        setConstitutionTypes(data || []);
      })
      .catch((error) => {
        console.error("Constitution API Error:", error);
      });
  }, []);

  // =========================================================
  // District
  // =========================================================

  const fetchDistricts = async (stateCode, type) => {
    //debugger;
    if (!stateCode) return;

    try {
      const response = await fetch(
        `http://localhost:5214/api/LGDiretory/GetDistrict?Statecode=${stateCode}`,
      );

      const data = await response.json();

      if (type === "applicantForm") {
        setApplicantDistricts(data || []);
      }

      if (type === "siteForm") {
        setRestaurantDistricts(data || []);
      }
    } catch (error) {
      console.error("District API Error:", error);
    }
  };

  // =========================================================
  // Subdivision
  // =========================================================

  const fetchSubDivisions = async (districtCode, type) => {
    if (!districtCode) return;

    try {
      const response = await fetch(
        `http://localhost:5214/api/LGDiretory/GetSubDivision?DistrictCode=${districtCode}`,
      );

      const data = await response.json();

      if (type === "applicantForm") {
        setApplicantSubDivisions(data || []);
      }

      if (type === "siteForm") {
        setRestaurantSubDivisions(data || []);
      }
    } catch (error) {
      console.error("Subdivision API Error:", error);
    }
  };

  // =========================================================
  // Police Station
  // =========================================================

  const fetchPoliceStations = async (districtCode) => {
    if (!districtCode) return;

    try {
      const response = await fetch(
        `http://localhost:5214/api/LGDiretory/PoliceStations/${districtCode}`,
      );

      if (!response.ok) {
        throw new Error("Unable to fetch police stations");
      }

      const data = await response.json();

      setRestaurantPoliceStations(data || []);
    } catch (error) {
      console.error("Police Station API Error:", error);
    }
  };

  // =========================================================
  // Applicant State / District
  // =========================================================

  useEffect(() => {
    if (applicantForm.StateUT) {
      fetchDistricts(applicantForm.StateUT, "applicantForm");
    }
  }, [applicantForm.StateUT]);

  useEffect(() => {
    if (applicantForm.district) {
      fetchSubDivisions(applicantForm.district, "applicantForm");
    }
  }, [applicantForm.district]);

  // =========================================================
  // Site State / District
  // =========================================================

  useEffect(() => {
    if (siteForm.State) {
      fetchDistricts(siteForm.State, "siteForm");
    }
  }, [siteForm.State]);

  useEffect(() => {
    if (siteForm.DistrictCode) {
      fetchPoliceStations(siteForm.DistrictCode);
      fetchSubDivisions(siteForm.DistrictCode, "siteForm");
    }
  }, [siteForm.DistrictCode]);

  // =========================================================
  // Load Applicant
  // =========================================================

  useEffect(() => {
    if (!regId) return;

    let cancelled = false;

    const checkApplicationData = async () => {
      setLooder(true);
      try {
        await new Promise((resolve) => setTimeout(resolve, 30000));
        if (cancelled) return;

        const hasPreviousData = await loadPreviousAppData(regId);
        if (cancelled) return;

        if (!hasPreviousData) {
          await loadApplicantData(regId);
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Error checking application data:", error);
        }
      } finally {
        if (!cancelled) {
          setLooder(false);
        }
      }
    };

    checkApplicationData();

    return () => {
      cancelled = true;
    };
  }, [regId]);


  const loadApplicantData = async (registrationId) => {
    //debugger;
    try {
      const response = await fetch(
        `http://localhost:5214/api/LicenseApplication/GetApplicantByRegId/${registrationId}`,
      );

      if (!response.ok) {
        throw new Error("Unable to load applicant");
      }

      const data = await response.json();

      if (data.tateUT) {
        await fetchDistricts(data.StateUT, "applicantForm");
      }

      setApplicantForm((prev) => ({
        ...prev,

        applicantName: `${data.firstName || ""} ${data.lastName || ""}`.trim(),

        fatherHusbandName: data.fatherHusbandName || "",

        dateOfBirth: data.dateOfBirth ? data.dateOfBirth.split("T")[0] : "",

        panNo: data.panNo || "",

        ConstitutionType: data.ConstitutionType || "",

        occupation: data.occupation || "",

        addressLine1: data.addressLine1 || "",

        addressLine2: data.addressLine2 || "",

        StateUT: data.stateUT.trim() || "",

        district: data.district.trim() || "",

        subDivision: data.subDivision.trim()
          ? String(data.subDivision).trim()
          : "",

        pin: data.pin || "",

        email: data.email || "",

        mobile: data.mobile || "",

        landline: data.landline || "",

        ownerType,
        catCode: selectedLicenseCode,
      }));
    } catch (error) {
      console.error("Applicant Load Error:", error);
    }
  };

  // =========================================================
  // Load Previous Application Data if exist
  // =========================================================

  const loadPreviousAppData = async (regId) => {
    // const payload = {
    //   catCode: selectedLicenseCode,
    //   regID: regId,
    // };
    try {
      debugger;

      /* Get ongoing Application ID */
      const getAppId = await fetch(
        `http://localhost:5214/api/CommonLicense/GetPendingApplicationIds?catCode=${selectedLicenseCode}&regID=${regId}`,
        {
          method: "GET",
        },
      );
      if (getAppId.status === 404) {
        return false;
      }

      if (!getAppId.ok) {
        return false;
      }

      const data = await getAppId.json();

      // console.log("getAppId response:", data);

      const applicationIdNo = data?.data?.applicationIdNo;

      if (!data?.success || !applicationIdNo) {
        return false;
      }

      setApplicationId(applicationIdNo);

      localStorage.setItem("applicationIdNo", applicationIdNo);

      /* Bind Applicant Data using Application Id */
      BindPendingAppData(applicationIdNo);
      debugger;

      /* Bind Site Data using Application Id */
      if (selectedLicenseCode === "52" || selectedLicenseCode === "43") {
        BindPendingTrainData(applicationIdNo);
      } else {
        BindPendingSiteData(applicationIdNo);
      }

      let questions = await fetchQuestions(selectedLicenseCode);

      /* Bind site addtitional data */

      // if (questions && questions.length > 0)  {
      BindAdditionSiteData(applicationIdNo, questions);
      // }

      /* Bind Applicant document data */
      BindDocumentData(applicationIdNo, "A", selectedLicenseCode);

      /* Bind site document data */
      BindDocumentData(applicationIdNo, "S", selectedLicenseCode);


      return true;
    } catch (error) {
      return false;
    }
  };

  /**
   * Binds pending application data to the applicant form
   * @param {string} applicationIdNo - The application ID number
   */
  const BindPendingAppData = async (applicationIdNo) => {
    //debugger;
    try {
      /*  Set Applicant Data using Application Id */
      const response = await fetch(
        `http://localhost:5214/api/CommonLicense/GetApplicantDetails/${applicationIdNo}`,
      );

      if (!response.ok) {
        throw new Error("Unable to load applicant");
      }

      const data = await response.json();

      if (data.StateUT) {
        await fetchDistricts(data.StateUT, "applicantForm");
      }

      setApplicantForm((prev) => ({
        ...prev,
        applicationIdNo: applicationIdNo,
        applicantName: `${data.applicantName || ""}`.trim(),

        fatherHusbandName: data.fatherHusbandName || "",

        dateOfBirth: data.dob ? data.dob.split("T")[0] : "",

        panNo: data.panNo || "",

        ConstitutionType: data.ConstitutionType || "",

        occupation: data.occupation || "",

        addressLine1: data.permanentAddress || "",

        addressLine2: data.presentAddress || "",

        StateUT: data.stateUT.trim() || "",

        district: data.district.trim() || "",

        subDivision: data.subDivision.trim()
          ? String(data.subDivision).trim()
          : "",

        pin: data.pin || "",

        email: data.email || "",

        mobile: data.mobile || "",

        landline: data.landline || "",

        ownerType,
        catCode: selectedLicenseCode,
      }));
    } catch (error) { }
  };


  /**
    * Binds pending site data to the site form 
   * @param {string} applicationIdNo - The application ID number
    * 
   */
  const BindPendingSiteData = async (applicationIdNo) => {
    try {

      const response = await fetch(
        `http://localhost:5214/api/CommonHCR/GetSiteDetails/${applicationIdNo}`,
      );

      if (!response.ok) {
        throw new Error("Unable to load site details");
      }

      const data = await response.json();

      if (data.state) {
        await fetchDistricts(data.state, "siteForm");
      }

      // Map the lowercase API keys to your uppercase state keys
      setSiteForm((prev) => ({
        ...prev,
        SiteName: data.siteName || "",
        SiteAddress: data.siteAddress || "",
        SiteAddress2: data.siteAddress2 || "",

        State: data.state ? String(data.state).trim() : "",

        DistrictCode: data.districtCode ? String(data.districtCode).trim() : "",

        SubDivisionCode: data.subDivisionCode ? String(data.subDivisionCode).trim() : "",

        PoliceStationCode: data.policeStationCode ? String(data.policeStationCode).trim() : "",

        SitePin: data.sitePin || "",

        SiteAssembly: data.siteAssembly || "",

        SiteWard: data.siteWard || "",

        SiteEmail: data.siteEmail || "",

        SiteMobile: data.siteMobile || "",

        SiteLandline: data.siteLandline || "",

        SiteFax: data.siteFax || "",

        SitePan: data.sitePan || "",
      }));
    } catch (error) {

    }

  }

  /**
  * Bind pending application Train data for the Train form
  * @param {string} applicationIdNo - The application ID number
  */
  const BindPendingTrainData = async (applicationIdNo) => {
    //debugger;
    try {
      /*  Set Applicant Data using Application Id */
      const response = await fetch(
        `http://localhost:5214/api/CommonHCR/GetL20DetailsApplicationIDWise?applicationIdNo=${applicationIdNo}`,
      );

      if (!response.ok) {
        throw new Error("Unable to load applicant");
      }

      const data = await response.json();

      setTrainFrom((prev) => ({
        ...prev,
        applicationIdNo: data.applicationIdNo || null,
        TrainName: data.trainName || "",
        TrainNumber: data.trainNumber || "",
        OriginateFrom: data.originateFrom || "",
        TempAddress: data.tempAddress || "",
        CompanyName: data.companyName || "",
        NumberOfSeatCovers: data.numberOfSeatCovers || "",
        NumberOfDispensingCounter: data.numberOfDispensingCounter || "",
        NumberOfManagers: data.numberOfManagers || "",
        NumberOfKitchenStaff: data.numberOfKitchenStaff || "",
        NumberOfUtlityEmployees: data.numberOfUtlityEmployees || "",
        NumberOfBarAttendent: data.numberOfBarAttendent || "",
        NumberOfcompartments: data.numberOfcompartments || "",
        // Map the camelCase payload keys to match your PascalCase blueprint state keys
        routes: Array.isArray(data.routes)
          ? data.routes.map((route) => ({
            RouteDescription: route.routeDescription || ""
          }))
          : [],
      }));

    } catch (error) { }
  };

  /**
  * Bind pending application additional Site data for the Site` form
  * @param {string} applicationIdNo - The application ID number
  * @param {Array} questions - The list of questions to map answers to
  */
  const BindAdditionSiteData = async (applicationIdNo, masterQuestions) => {
    try {
      const response = await fetch(
        `http://localhost:5214/api/CommonHCR/GetAdditionalHCRCompleteDetails?applicationIdNo=${applicationIdNo}`,
      );

      if (!response.ok) {
        throw new Error("Unable to load applicant");
      }

      const data = await response.json();

      // Helper to safely handle null or undefined values as empty strings
      const clearNull = (val) => (val === null || val === undefined ? "" : val);

      const apiDetails = data.additionalDetails || {};

      // const masterQuestions = questions;

      console.log("masterQuestions 11111111111111:", data);

      // Map answers from API response directly onto your masterQuestions array by matching questionId

      const mappedQuestions = (masterQuestions || []).map((masterQ) => {
        const apiMatch = (data.applicantAnswers || []).find(
          (ans) => ans.questionId === masterQ.questionId
        );

        return {
          applicationIdNo: apiMatch ? (applicationIdNo || "") : "",
          questionId: masterQ.questionId,
          questionDesc: masterQ.questionDesc,
          answerGiven: clearNull(apiMatch?.answerGiven),
        };
      })

      // Map the API array to your save object structure
      const saveObject = {
        clubDetails: (data.applicantLicenseAdditionalBarMaster || []).map((item) => ({
          NameOfAdditionalRestaurant: item.nameOfAdditionalBar || "",
          NumberOfCounter: String(item.numberOfCounter || 0), // Converts number 4 to string "4"
          AddtionalArea: item.addtionalArea || ""
        }))
      };

      // Construct the entire form state structure matching your target object
      const mappedFormState = {
        numberOfClubMember: clearNull(apiDetails.numberOfClubMember),
        numberOfSeatCovers: clearNull(apiDetails.numberOfSeatCovers),
        numberOfDispensingCounter: clearNull(apiDetails.numberOfDispensingCounter),
        additionalArea: apiDetails.additionalArea ? "1" : "0",
        numberOfManagers: clearNull(apiDetails.numberOfManagers),
        numberOfKitchenStaff: clearNull(apiDetails.numberOfKitchenStaff),
        numberOfUtlityEmployees: clearNull(apiDetails.numberOfUtlityEmployees),
        totalRoom: clearNull(apiDetails.totalRoom),
        staffStrength: clearNull(apiDetails.staffStrength),
        starCategory: clearNull(apiDetails.starCategory),
        serviceCounter: clearNull(apiDetails.serviceCounter),
        totalArea: clearNull(apiDetails.totalArea),
        educationalInsDist: clearNull(apiDetails.educationalInsDist),
        religiousPlaceDist: clearNull(apiDetails.religiousPlaceDist),
        isSuitableGagdget: clearNull(apiDetails.isSuitableGagdget),
        isLocalAuthorityApproved: clearNull(apiDetails.isLocalAuthorityApproved),
        isIndicatingLiquor: clearNull(apiDetails.isIndicatingLiquor),
        numberOfBarAttendent: clearNull(apiDetails.numberOfBarAttendent),
        starCategoryRating: clearNull(apiDetails.starCategoryRating),
        restaurantArea: clearNull(apiDetails.restaurantArea),
        hourOfSale: clearNull(apiDetails.hourOfSale),
        HasStoreProvisionYN: clearNull(apiDetails.hasStoreProvisionYN),
        StoreLocationInHotel: clearNull(apiDetails.storeLocationInHotel),
        TINNumber: clearNull(apiDetails.tinNumber),
        CompanyFirmPANNo: clearNull(apiDetails.companyFirmPANNo),
        ConstitutionType: clearNull(apiDetails.constitutionType),
        CINNo: clearNull(apiDetails.cinNo),

        // Map partners array into required PascalCase template
        partners: (data.partners || []).map((partner) => ({
          PName: clearNull(partner.pName),
          PPerShare: clearNull(partner.pPerShare),
          PPanNo: clearNull(partner.pPanNo),
          PExciseNominee: clearNull(partner.pExciseNominee),
          DINNo: clearNull(partner.dinNo),
          panFile: null,
          addressFile: null,
        })),

        // Fallback fallback configuration for directors
        directors: [
          {
            PName: "Test",
            PPanNo: "CDFGT6789K",
            PPerShare: "12",
            PExciseNominee: "0",
            panFile: {},
            addressFile: {}
          }
        ],

        // Map restaurant details array into required PascalCase template
        restaurantDetails: (data.additionalRestaurentDetails || []).map((rest) => ({
          NameOfAdditionalRestaurant: clearNull(rest.nameOfAdditionalRestaurant),
          NumberOfSeatCovers: String(clearNull(rest.numberOfSeatCovers)),
          NumberOfCounter: String(clearNull(rest.numberOfCounter)),
          AddtionalArea: clearNull(rest.addtionalArea),
          AreaSqMtr: clearNull(rest.areaSqMtr),
          ForeignLiquor: clearNull(rest.foreignLiquor),
          HoursofSale: clearNull(rest.hoursofSale),
          HoursofSaleAddtionalArea: clearNull(rest.hoursofSaleAddtionalArea),
        })),

        // Integrated mapped questions array
        questions: mappedQuestions,

        clubDetails: saveObject.clubDetails,

        // Generate systematic answers block directly derived from mapped master tracking
        // questionsAnswers: mappedQuestions.map((q, index) => ({
        //   applicationIdNo: applicationIdNo,
        //   questionId: q.questionId,
        //   answerGiven: q.answer,
        //   slNo: index + 1,
        // })),
      };

      // Update the React component's local state hook configuration
      setAdditionalFrom(mappedFormState);

      console.log("set mappedFormState:", mappedFormState);

      // console.log("set Questions:", questions);

      // setQuestions(
      //   questions.map((question) => {
      //     // Find matching answer from the API payload (data.applicantAnswers)
      //     const savedAnswer = (data.applicantAnswers || []).find(
      //       (answer) => answer.questionId === question.questionId
      //     );

      //     return savedAnswer
      //       ? {
      //         ...question,
      //         answer: savedAnswer.answerGiven, // inject the value from the API payload
      //       }
      //       : {
      //         ...question,
      //         answer: "", // default fallback if no answer was returned from the database
      //       };
      //   })
      // );

      // console.log("set Questions:", masterQuestions);



      // Inside your BindAdditionSiteData function, after fetching data:
      // const apiAnswers = data.applicantAnswers || [];

      // const mappedAnswersForState = apiAnswers.map((ans, index) => ({
      //   applicationIdNo: ans.applicationIdNo || applicationIdNo || "",
      //   questionId: ans.questionId,
      //   answerGiven: ans.answerGiven,
      //   slNo: index + 1 // Sequential numbering based on the items returned by the API
      // }));

      // // Set the state directly with the mapped array
      // setQuestionsAnswers(mappedAnswersForState);

    } catch (error) {
      console.error("Error executing BindAdditionSiteData mapping layer:", error);
    }
  };

  /**
  * Bind pending application document data for the site 
  * @param {string} applicationIdNo - The application ID number
  * @param {string} DocType - The type of document to bind
  * @param {string} CatCode - The code of the category
  */
  const BindDocumentData = async (applicationIdNo, DocType, CatCode) => {
    try {
      const response = await fetch(
        `http://localhost:5214/api/CommonLicense/GetDocDescriptionCatWise?applicationIdNo=${applicationIdNo}&CatCode=${CatCode}&DocType=${DocType}`,
      );

      if (!response.ok) {
        throw new Error("Unable to load applicant");
      }

      const result = await response.json();
      const apiList = result.data || [];

      // Convert the API array into the key-value document object structure
      const transformedDocs = apiList.reduce((acc, currentItem) => {
        if (currentItem.docID) {
          acc[currentItem.docID] = {
            file: {}, // Default empty file object
            previewUrl: currentItem.docUrl || "", // Maps your API URL to the preview URL field
            validityDate: currentItem.vallidUpto || "",
            isValid: currentItem.isValid || false,
            isMandatory: currentItem.isMandatory || false,

          };
        }
        return acc;
      }, {});

      // Update the state based on DocType
      if (DocType === "A") {
        setAppUploadedFiles(transformedDocs);
      } else if (DocType === "S") {
        setSiteUploadedFiles(transformedDocs);
      }

    } catch (error) {
      console.error("Error binding document data:", error);
    }
  };



  // =========================================================
  // Questions
  // =========================================================

  useEffect(() => {
    if (currentStep !== 3) return;
    if (!selectedLicenseCode) return;
    debugger;
    fetchQuestions(selectedLicenseCode);
    // console.log("after fetchQuestions ", questions);
    // /* /api/CommonHCR/GetAdditionalHCRCompleteDetails */
    // if (applicationIdNo) {
    //   BindAdditionSiteData(applicationIdNo, questions);
    // }
  }, [currentStep, selectedLicenseCode]);

  const fetchQuestions = async (catCode) => {
    try {
      const response = await fetch(
        `http://localhost:5214/api/CommonHCR/GetCategoryWiseQuestions?catCode=${catCode}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch questions");
      }

      const data = await response.json();

      console.log("Fetched Questions API Response:", data);

      // 1. Process and normalize your incoming list of master questions
      const normalizedQuestions = (data || []).map((question) => ({
        questionId: question.questionId ?? question.QuestionId,
        questionDesc: question.questionDesc ?? question.QuestionDesc,
      }));

      // 2. Map questions against known answers with structured fallback states
      const mappedQuestions = normalizedQuestions.map((question) => {
        // Added standard array protection safeguard using || []
        const savedAnswer = (additionalFrom.questions || []).find(
          (answer) => answer.questionId === question.questionId
        );

        return {
          applicationIdNo: savedAnswer ? (savedAnswer.applicationIdNo || applicationIdNo || "") : "",
          questionId: question.questionId,
          questionDesc: question.questionDesc,
          // Maps the actual answer ("Y"/"N") from your payload, or defaults to "" if not found
          answerGiven: savedAnswer ? (savedAnswer.answerGiven || "") : "",
        };
      });

      // Update independent states
      setQuestions(normalizedQuestions);

      setAdditionalFrom((prev) => ({
        ...prev,
        questions: mappedQuestions,
      }));
      // console.log("2",normalizedQuestions,questions);

      // CORRECT LOGGING: To see the true state output, construct the preview log manually
      // console.log("Fetched Questions:", mappedQuestions);
      // console.log("Future Additional Form State Preview:", { ...additionalFrom, questions: mappedQuestions });

      return mappedQuestions; // Return the mapped questions for any further processing if needed

    } catch (error) {
      console.error("Question API Error:", error);
      setQuestions([]);
    }
  };

  const handleQuestions = (questionId, answer) => {
    setQuestions((prev) =>
      prev.map((question) =>
        question.questionId === questionId
          ? {
            ...question,
            answer,
          }
          : question,
      ),
    );

    setQuestionsAnswers((prev) => {
      const index = questions.findIndex(
        (question) => question.questionId === questionId,
      );

      const existing = prev.find((item) => item.questionId === questionId);

      if (existing) {
        return prev.map((item) =>
          item.questionId === questionId
            ? {
              ...item,
              applicationIdNo: applicationIdNo || "",
              answerGiven: answer,
              slNo: index + 1,
            }
            : item,
        );
      }

      return [
        ...prev,
        {
          applicationIdNo: applicationIdNo || "",
          questionId,
          answerGiven: answer,
          slNo: index + 1,
        },
      ];
    });

    setAdditionalFrom((prev) => {
      // Safely fallback to an empty array if questions doesn't exist yet
      const currentQuestions = prev.questions || [];

      // Map through the existing questions array to find and update the target question
      const updatedQuestions = currentQuestions.map((q) => {
        if (q.questionId === questionId) {
          return {
            ...q,
            answerGiven: answer, // Update the answer field matching your structure
          };
        }
        return q; // Leave other questions unchanged
      });

      // Return the new state object with the updated questions array
      return {
        ...prev,
        questions: updatedQuestions,
      };
    });
  };

  const handleRestaurantDetailChange = (index, field, value) => {
    setAdditionalFrom((prev) => {
      const restaurantDetails = [...(prev.restaurantDetails || [])];

      restaurantDetails[index] = {
        ...restaurantDetails[index],
        [field]: value,
      };

      return {
        ...prev,
        restaurantDetails,
      };
    });
  };

  const addRestaurantDetail = () => {
    //debugger;
    const errors = {};
    let additionalUpdateErrors = { ...additionalFormErrors };

    // 1. Run the evaluation using your custom function
    const restaurantErr = validateRestaurantDetails(
      additionalFrom.restaurantDetails,
    );
    if (restaurantErr) errors.restaurantDetails = restaurantErr;

    // 2. Check if the data structure contains items before proceeding
    const hasRestaurants =
      additionalFrom.restaurantDetails &&
      additionalFrom.restaurantDetails.length > 0;

    if (hasRestaurants) {
      additionalUpdateErrors.restaurantDetails = errors.restaurantDetails;
      setAdditionalFormErrors(additionalUpdateErrors);
      // console.log(
      //   "HcrLicensee - addRestaurantDetail additionalFormErrors ",
      //   additionalFormErrors,
      //   additionalUpdateErrors,
      // );
    }

    // Condition 1: Function evaluation fails AND the array is populated
    const isInvalidWithData =
      restaurantErr?.isValid === false && hasRestaurants;

    // Condition 2: Check if errors array contains any active validation objects (ignores null markers)
    const hasRowErrors =
      Array.isArray(restaurantErr?.errors) &&
      restaurantErr.errors.some((err) => err !== null);

    // 3. Prevent structural addition if the active items contain errors
    if (isInvalidWithData || hasRowErrors) {
      return; // Halt structural changes
    } else {
      if (additionalUpdateErrors.restaurantDetails) {
        additionalUpdateErrors.restaurantDetails.errors = []; // Flush existing error tracking array safely
        setAdditionalFormErrors(additionalUpdateErrors);
      }
    }

    // 4. Safely push the fresh entry layout block forward into the state container
    setAdditionalFrom((prev) => ({
      ...prev,
      restaurantDetails: [
        ...(prev.restaurantDetails || []),
        {
          NameOfAdditionalRestaurant: "",
          NumberOfSeatCovers: "",
          NumberOfCounter: "",
          AddtionalArea: "",
          AreaSqMtr: "",
          ForeignLiquor: "",
          HoursofSale: "",
          HoursofSaleAddtionalArea: "",
        },
      ],
    }));
  };

  const deleteRestaurantDetail = (index) => {
    setAdditionalFrom((prev) => ({
      ...prev,
      restaurantDetails: (prev.restaurantDetails || []).filter(
        (_, i) => i !== index,
      ),
    }));
  };

  // const handleClubDetailChange = (index, field, value) => {
  //   setAdditionalFrom((prev) => {
  //     const clubDetails = [...(prev.clubDetails || [])];

  //     clubDetails[index] = {
  //       ...clubDetails[index],
  //       [field]: value,
  //     };

  //     return {
  //       ...prev,
  //       clubDetails,
  //     };
  //   });
  // };


  const handleClubDetailChange = (index, field, value) => {
    // 1. Update the form value
    setAdditionalFrom((prev) => {
      const clubDetails = [...(prev.clubDetails || [])];
      clubDetails[index] = {
        ...clubDetails[index],
        [field]: value,
      };
      return {
        ...prev,
        clubDetails,
      };
    });


    // 2. Clear the field error and global error dynamically
    setAdditionalFormErrors((prev) => {
      // Safely copy the existing clubDetails error object
      const currentClubErr = prev?.clubDetails || {};
      const currentErrorsArray = [...(currentClubErr.errors || [])];

      // Clear the specific row field error if it exists
      if (currentErrorsArray[index]) {
        // Map form fields to their corresponding error keys in validateClubDetails
        const fieldToErrorKeyMap = {
          NameOfAdditionalRestaurant: "NameOfAdditionalRestaurantErr",
          AddtionalArea: "AddtionalAreaErr",
          NumberOfCounter: "NumberOfCounterErr",
        };

        const errorKey = fieldToErrorKeyMap[field];

        if (errorKey && currentErrorsArray[index][errorKey]) {
          const updatedRowErrors = { ...currentErrorsArray[index] };
          delete updatedRowErrors[errorKey];

          // If no more errors exist on this row, set to null matching validateClubDetails behavior
          currentErrorsArray[index] = Object.keys(updatedRowErrors).length > 0 ? updatedRowErrors : null;
        }
      }

      // Check if any other row still has errors
      const hasRowErrors = currentErrorsArray.some((row) => row !== null && row !== undefined);

      // Clear globalError since the user is now interacting with the club details section
      const updatedGlobalError = "";

      return {
        ...prev,
        clubDetails: {
          ...currentClubErr,
          globalError: updatedGlobalError,
          errors: currentErrorsArray,
          isValid: !hasRowErrors && !updatedGlobalError, // true if no row errors remain
        },
      };
    });
  };


  const addClubDetail = () => {
    //debugger;
    const errors = {};
    let additionalUpdateErrors = { ...additionalFormErrors };

    // 1. Run the evaluation using your custom function
    const clubErr = validateClubDetails(additionalFrom.clubDetails);
    if (clubErr) errors.clubDetails = clubErr;

    // 2. Check if the data structure contains items before proceeding
    const hasClubs =
      additionalFrom.clubDetails && additionalFrom.clubDetails.length > 0;

    if (hasClubs) {
      additionalUpdateErrors.clubDetails = errors.clubDetails;
      setAdditionalFormErrors(additionalUpdateErrors);
      // console.log(
      //   "HcrLicensee - addClubDetail additionalFormErrors ",
      //   additionalFormErrors,
      //   additionalUpdateErrors,
      // );
    }

    // Condition 1: Function evaluation fails AND the array is populated
    const isInvalidWithData = clubErr?.isValid === false && hasClubs;

    // Condition 2: Check if errors array contains any active validation objects (ignores null markers)
    const hasRowErrors =
      Array.isArray(clubErr?.errors) &&
      hasClubs?.errors?.some((err) => err !== null);

    // 3. Prevent structural addition if the active items contain errors
    if (isInvalidWithData || hasRowErrors) {
      return; // Halt structural changes
    } else {
      if (additionalUpdateErrors.clubDetails) {
        additionalUpdateErrors.clubDetails.errors = []; // Flush existing error tracking array safely
        setAdditionalFormErrors(additionalUpdateErrors);
      }
    }

    // 4. Safely push the fresh entry layout block forward into the state container
    setAdditionalFrom((prev) => ({
      ...prev,
      clubDetails: [
        ...(prev.clubDetails || []),
        {
          NameOfAdditionalRestaurant: "",
          NumberOfCounter: "",
          AddtionalArea: "",
        },
      ],
    }));
  };

  const deleteClubDetail = (index) => {
    setAdditionalFrom((prev) => ({
      ...prev,
      clubDetails: (prev.clubDetails || []).filter((_, i) => i !== index),
    }));

  };

  // const handleTrainDetailChange = (index, field, value) => {
  //   setTrainFrom((prev) => {
  //     const routes = [...(prev.routes || [])];

  //     routes[index] = {
  //       ...routes[index],
  //       [field]: value,
  //     };

  //     return {
  //       ...prev,
  //       routes,
  //     };
  //   });

  // };

  const handleTrainDetailChange = (index, field, value) => {
    // 1. Update the form value
    setTrainFrom((prev) => {
      const routes = [...(prev.routes || [])];
      routes[index] = {
        ...routes[index],
        [field]: value,
      };
      return {
        ...prev,
        routes,
      };
    });

    // 2. Clear the field error and global error dynamically
    setTrainFromErrors((prev) => {
      // Safely copy the existing routes error object
      const currentRoutesErr = prev?.routes || {};
      const currentErrorsArray = [...(currentRoutesErr.errors || [])];

      // Clear the specific row field error if it exists
      if (currentErrorsArray[index]) {
        // Map form fields to their corresponding error keys in validateTrainRoutes
        const fieldToErrorKeyMap = {
          RouteDescription: "RouteDescriptionErr",
        };

        const errorKey = fieldToErrorKeyMap[field];

        if (errorKey && currentErrorsArray[index][errorKey]) {
          const updatedRowErrors = { ...currentErrorsArray[index] };
          delete updatedRowErrors[errorKey];

          // If no more errors exist on this row, set to null matching validateTrainRoutes behavior
          currentErrorsArray[index] = Object.keys(updatedRowErrors).length > 0 ? updatedRowErrors : null;
        }
      }

      // Check if any other row still has errors
      const hasRowErrors = currentErrorsArray.some((row) => row !== null && row !== undefined);

      // Clear globalError since the user is now interacting with the routes section
      const updatedGlobalError = "";

      return {
        ...prev,
        routes: {
          ...currentRoutesErr,
          globalError: updatedGlobalError,
          errors: currentErrorsArray,
          isValid: !hasRowErrors && !updatedGlobalError, // true if no row errors remain
        },
      };
    });
  };


  const addTrainDetail = () => {
    //debugger;
    const errors = {};
    let additionalUpdateErrors = { ...trainFromErrors };

    // 1. Run the evaluation using your custom function
    const trainErr = validateTrainRoutes(trainFrom.routes);
    if (trainErr) errors.routes = trainErr;

    // 2. Check if the data structure contains items before proceeding
    const hastrainroute = trainFrom.routes && trainFrom.routes.length > 0;

    if (hastrainroute) {
      additionalUpdateErrors.routes = errors.routes;
      setTrainFromErrors(additionalUpdateErrors);
      // console.log(
      //   "HcrLicensee - addTrainDetail trainFromErrors ",
      //   trainFromErrors,
      //   additionalUpdateErrors,
      // );
    }

    // Condition 1: Function evaluation fails AND the array is populated
    const isInvalidWithData = trainErr?.isValid === false && hastrainroute;

    // Condition 2: Check if errors array contains any active validation objects (ignores null markers)
    const hasRowErrors =
      Array.isArray(trainErr?.errors) &&
      hastrainroute?.errors?.some((err) => err !== null);

    // 3. Prevent structural addition if the active items contain errors
    if (isInvalidWithData || hasRowErrors) {
      return; // Halt structural changes
    } else {
      if (additionalUpdateErrors.routes) {
        additionalUpdateErrors.routes.errors = []; // Flush existing error tracking array safely
        setTrainFromErrors(additionalUpdateErrors);
      }
    }

    // 4. Safely push the fresh entry layout block forward into the state container
    setTrainFrom((prev) => ({
      ...prev,
      routes: [
        ...(prev.routes || []),
        {
          RouteDescription: "",
          SlNo: "",
        },
      ],
    }));
  };

  const deleteTrainDetail = (index) => {
    setTrainFrom((prev) => ({
      ...prev,
      routes: (prev.routes || []).filter((_, i) => i !== index),
    }));
  };

  // =========================================================
  // Documents
  // =========================================================

  useEffect(() => {
    if (currentStep !== 4 && currentStep !== 5) {
      return;
    }

    const applicationIdNo = localStorage.getItem("applicationIdNo");

    if (!applicationIdNo || !selectedLicenseCode) {
      return;
    }

    const docStatus = currentStep === 4 ? "A" : "S";

    fetch(
      // `http://localhost:5214/api/LicenseDocument/documents?applicationIdNo=${applicationIdNo}&catCode=${selectedLicenseCode}&docStatus=${docStatus}`,
      `http://localhost:5214/api/CommonLicense/GetDocDescriptionCatWise?applicationIdNo=${applicationIdNo}&CatCode=${selectedLicenseCode}&DocType=${docStatus}`,
    )
      .then((response) => response.json())
      .then((data) => {
        setDocuments(data.data || []);
      })
      .catch((error) => {
        console.error("Document API Error:", error);
        setDocuments([]);
        return [
          ...prev,
          {
            applicationIdNo: applicationIdNo || "",
            questionId,
            answerGiven: answer,
            slNo: index + 1,
          },
        ];
      });
  }, [currentStep, selectedLicensee]);

  // =========================================================
  // Directors
  // =========================================================

  // const handleDirectorChange = (index, field, value) => {
  //   setAdditionalFrom((prev) => {
  //     const directors = [...(prev.directors || [])];

  //     directors[index] = {
  //       ...directors[index],
  //       [field]: value,
  //     };

  //     return {
  //       ...prev,
  //       directors,
  //     };
  //   });
  //   setAdditionalFormErrors((prev) => ({
  //     ...prev,
  //     directors: {  }
  //   }))
  // };

  const handleDirectorChange = (index, field, value) => {
    // 1. Update the form value
    setAdditionalFrom((prev) => {
      const directors = [...(prev.directors || [])];
      directors[index] = {
        ...directors[index],
        [field]: value,
      };

      return { ...prev, directors };

    });

    // 2. Clear the field error and the global error dynamically
    setAdditionalFormErrors((prev) => {
      const currentDirectorsErr = prev?.directors || {};
      const currentErrorsArray = [...(currentDirectorsErr.errors || [])];

      // Clear the specific row field error if it exists
      if (currentErrorsArray[index]) {
        const fieldToErrorKeyMap = {
          PName: "PNameErr",
          PPanNo: "PPanNoErr",
          PPerShare: "PPerShareErr",
          PExciseNominee: "PExciseNomineeErr",
          panFile: "panFileErr",
          addressFile: "addressFileErr",
        };

        const errorKey = fieldToErrorKeyMap[field];

        if (errorKey && currentErrorsArray[index][errorKey]) {
          const updatedRowErrors = { ...currentErrorsArray[index] };
          delete updatedRowErrors[errorKey];

          // If no more errors exist on this row, set to null matching validateDirectors behavior
          currentErrorsArray[index] = Object.keys(updatedRowErrors).length > 0 ? updatedRowErrors : null;
        }
      }

      // Check if any other row still has errors
      const hasRowErrors = currentErrorsArray.some(row => row !== null && row !== undefined);

      // Clear globalError since the user is now interacting with the directors section
      const updatedGlobalError = "";

      return {
        ...prev,
        directors: {
          ...currentDirectorsErr,
          globalError: updatedGlobalError,
          errors: currentErrorsArray,
          isValid: !hasRowErrors && !updatedGlobalError, // Becomes true if no individual row errors remain
        },
      };
    });
  };


  const addDirector = () => {
    debugger;
    const errors = {};
    // const additionalUpdateErrors = additionalFormErrors // Clear the errors array if no errors are found
    let additionalUpdateErrors = { ...additionalFormErrors };
    // console.log("HcrLicensee - addDirector additionalFrom  ", additionalFrom.directors)

    // const directorsErr = validateDirectors(additionalFrom.directors);
    // if (directorsErr) errors.directors = directorsErr;

    // setAdditionalFormErrors(errors);

    // // Safely checks if the validation failed and if we have row errors populated
    // if ((additionalFormErrors.directors?.isValid === false && (additionalFrom.directors && additionalFrom.directors.length > 0)) || (directorsErr?.errors && directorsErr.errors.length > 0)) {
    //   return; // Stop form submission
    // }
    const directorsErr = validateDirectors(additionalFrom.directors);
    if (directorsErr) errors.directors = directorsErr;

    // Check if the array exists and has at least one object
    const hasDirectors =
      Array.isArray(additionalFrom.directors) &&
      additionalFrom.directors.length > 0;

    if (hasDirectors) {
      additionalUpdateErrors.directors = errors.directors; // Clear the errors array if no errors are found
      setAdditionalFormErrors(additionalUpdateErrors);
      // console.log(
      //   "HcrLicensee - addDirector additionalFormErrors  ",
      //   additionalFormErrors,
      //   additionalUpdateErrors,
      // );
    }

    // Condition 1: Local error object says invalid AND director list is not empty
    const isInvalidWithData = directorsErr?.isValid === false && hasDirectors;

    // Condition 2: Checks if the errors array exists AND contains at least one actual error object (filters out null)
    const hasRowErrors =
      Array.isArray(directorsErr?.errors) &&
      directorsErr.errors.some((err) => err !== null);

    // Safely halts form submission using the fresh local evaluation
    if (isInvalidWithData || hasRowErrors) {
      return; // Stop form submission
    } else {
      if (additionalUpdateErrors.directors) {
        additionalUpdateErrors.directors.errors = []; // Clear the errors array if no errors are found
        setAdditionalFormErrors(additionalUpdateErrors);
      }
    }

    setAdditionalFrom((prev) => ({
      ...prev,
      directors: [
        ...(prev.directors || []),
        {
          PName: "",
          PPanNo: "",
        },
      ],
    }));

  };

  const deleteDirector = (index) => {
    setAdditionalFrom((prev) => ({
      ...prev,
      directors: (prev.directors || []).filter((_, i) => i !== index),
    }));
  };

  // =========================================================
  // Documents
  // =========================================================

  useEffect(() => {
    if (currentStep !== 4 && currentStep !== 5) {
      return;
    }

    const applicationIdNo = localStorage.getItem("applicationIdNo");

    if (!applicationIdNo || !selectedLicenseCode) {
      return;
    }

    const docStatus = currentStep === 4 ? "A" : "S";

    fetch(
      // `http://localhost:5214/api/LicenseDocument/documents?applicationIdNo=${applicationIdNo}&catCode=${selectedLicenseCode}&docStatus=${docStatus}`,
      `http://localhost:5214/api/CommonLicense/GetDocDescriptionCatWise?applicationIdNo=${applicationIdNo}&catCode=${selectedLicenseCode}&DocType=${docStatus}`,
    )
      .then((response) => response.json())
      .then((data) => {
        setDocuments(data.data || []);
      })
      .catch((error) => {
        console.error("Document API Error:", error);
        setDocuments([]);
      });
  }, [currentStep, selectedLicensee]);

  const handleValidityDateChange = (docId, validityDate) => {
    // Clear errors for this specific docId inside the nested errors object

    setDocuments((prevDocuments) =>
      prevDocuments.map((doc) =>
        doc.docID === docId
          ? {
            ...doc,
            vallidUpto: validityDate,
          }
          : doc
      )
    );

    if (currentStep === 4) {
      setAppUploadedFiles((prev) => ({
        ...prev,
        [docId]: {
          ...prev[docId],
          validityDate,
        },
      }));
      setPersonalDocumentsErrors((prev) => ({
        ...prev,
        errors: {
          ...prev?.errors,
          [docId]: null,
        },
      }));
    }

    if (currentStep === 5) {
      setSiteUploadedFiles((prev) => ({
        ...prev,
        [docId]: {
          ...prev[docId],
          validityDate,
        },
      }));
      setSiteDocumentsErrors((prev) => ({
        ...prev,
        errors: {
          ...prev?.errors,
          [docId]: null,
        },
      }));
    }
  };

  const handleFileChange = (key, file) => {

    // console.log("applicantForm  ------ 12121212", applicantForm);

    // console.log("handleDocumentFileChange", key, file);
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setDocuments((prevDocuments) =>
      prevDocuments.map((doc) =>
        doc.docID === key
          ? {
            ...doc,
            docUrl: objectUrl,
            // isValid: true, // Optional: mark as valid once uploaded
            file: file,    // Optional: keep the File object if you need to upload it via FormData later
          }
          : doc
      )
    );

    // Clear errors for this specific key inside the nested errors object
    if (currentStep === 4) {
      setAppUploadedFiles((prev) => ({
        ...prev,
        [key]: {
          file,
          previewUrl: URL.createObjectURL(file),
        },
      }));

      setPersonalDocumentsErrors((prev) => ({
        ...prev,
        errors: {
          ...prev?.errors,
          [key]: null,
        },
      }));


    }

    if (currentStep === 5) {

      setSiteDocumentsErrors((prev) => ({
        ...prev,
        errors: {
          ...prev?.errors,
          [key]: null,
        },
      }));

      setSiteUploadedFiles((prev) => ({
        ...prev,
        [key]: {
          file,
          previewUrl: URL.createObjectURL(file),
        },
      }));


    }
  };

  const handleDeleteFile = (key) => {
    if (currentStep === 4) {
      setAppUploadedFiles((prev) => {
        const updated = {
          ...prev,
        };

        delete updated[key];

        return updated;
      });
    }
    if (currentStep === 5) {
      setSiteUploadedFiles((prev) => {
        const updated = {
          ...prev,
        };

        delete updated[key];

        return updated;
      });
    }
  };

  // =========================================================
  // STEP 4 - Save Applicant
  // =========================================================

  const saveApplicant = async () => {
    if (!validateApplicant()) {
      return false;
    }

    // if (applicationId) {
    //   return true;
    // }

    const payload = {
      regId: Number(regId),
      applicantName: applicantForm.applicantName,

      dob: applicantForm.dateOfBirth,

      applicationIdNo: applicantForm.applicationIdNo || null,

      fatherHusbandName: applicantForm.fatherHusbandName,

      occupation: applicantForm.occupation,

      panNo: applicantForm.panNo,

      presentAddress: applicantForm.addressLine1,

      permanentAddress: applicantForm.addressLine2,

      StateUT: applicantForm.StateUT,

      district: applicantForm.district,

      subDivision: applicantForm.subDivision,

      pin: applicantForm.pin,

      email: applicantForm.email,

      mobile: applicantForm.mobile,

      landLine: applicantForm.landline || "",

      ownerType: ownerType.code,

      catCode: selectedLicenseCode,

      activityId: "F",
    };

    // console.log(payload)

    try {
      const response = await fetch(
        "http://localhost:5214/api/CommonLicense/ApplyLicense",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const data = await response.json();

      const applicationIdNo = data?.data?.applicationIdNo;

      setApplicationId(applicationIdNo);
      applicantForm.applicationIdNo = applicationIdNo;

      localStorage.setItem("applicationIdNo", applicationIdNo);

      // localStorage.setItem("catCode", data.catCode || selectedLicenseCode);

      return true;
    } catch (error) {
      console.error("Applicant Save Error:", error);

      triggerToast("Unable to save applicant data.", "error");

      return false;
    }
  };

  // =========================================================
  // STEP 5 - Save Restaurant
  // =========================================================

  const saveRestaurant = async () => {
    if (!validateRestaurant()) {
      return false;
    }

    const payload = {
      ...siteForm,

      Regnumber: regId,

      ApplicationIdNo: localStorage.getItem("applicationIdNo"),

      FinYear: "2026-2027",

      CatCode: selectedLicenseCode,
    };

    try {
      const response = await fetch(
        "http://localhost:5214/api/CommonHCR/SaveSiteDetails",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        throw new Error(await response.text());
      }
      // console.log("SaveSiteDetails", response);

      return true;
    } catch (error) {
      console.error("Restaurant Save Error:", error);

      triggerToast("Unable to save restaurant details.", "error");

      return false;
    }
  };

  // =========================================================
  // STEP 5 - Save Train Details For L20 License
  // =========================================================

  const saveTrain = async () => {
    debugger;
    if (!validateTrain(selectedLicenseCode)) {
      return false;
    }

    const payload = {
      ...trainFrom,

      // Regnumber: regId,

      applicationIdNo: localStorage.getItem("applicationIdNo"),

      // FinYear: "2026-2027",

      // CatCode: selectedLicenseCode,
    };

    try {
      const response = await fetch(
        "http://localhost:5214/api/CommonHCR/SaveAndUpdateL20TrainDetails",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        throw new Error(await response.text());
      }
      // console.log("SaveTrainDetails", response);

      return true;
    } catch (error) {
      console.error("Train Save Error:", error);

      triggerToast("Unable to save Train details.", "error");

      return false;
    }
  };

  // =========================================================
  // STEP 6 - Save Additional
  // =========================================================

  const saveAdditional = async () => {
    const applicationIdNo = localStorage.getItem("applicationIdNo");

    if (!validateAdditionalSiteDetails()) {
      return false;
    }

    try {

      console.log("saveAdditional additionalFrom", additionalFrom);

      const formData = new FormData();

      // Additional Details
      Object.entries(additionalFrom).forEach(([key, value]) => {
        if (key === "directors") return;

        const propertyName = key.charAt(0).toUpperCase() + key.slice(1);

        const booleanFields = [
          "additionalArea",
          "isSuitableGagdget",
          "isLocalAuthorityApproved",
          "isIndicatingLiquor",
        ];

        const normalizedValue = booleanFields.includes(key)
          ? value === true ||
            value === "true" ||
            value === "True" ||
            value === "1" ||
            value === 1
            ? "true"
            : value === false ||
              value === "false" ||
              value === "False" ||
              value === "0" ||
              value === 0
              ? "false"
              : String(value ?? "")
          : (value ?? "");

        formData.append(`AdditionalDetails.${propertyName}`, normalizedValue);
      });

      formData.set("AdditionalDetails.ApplicationIdNo", applicationIdNo || "");

      // Partners
      (additionalFrom.directors || []).forEach((partner, index) => {
        formData.append(`Partners[${index}].Id`, "0");

        formData.append(
          `Partners[${index}].ApplicationIdNo`,
          applicationIdNo || "",
        );

        formData.append(`Partners[${index}].PName`, partner.PName || "");

        formData.append(
          `Partners[${index}].PPerShare`,
          partner.PPerShare || "",
        );

        formData.append(`Partners[${index}].PPanNo`, partner.PPanNo || "");

        formData.append(
          `Partners[${index}].PExciseNominee`,
          partner.PExciseNominee || "",
        );

        formData.append(`Partners[${index}].DINNo`, partner.DINNo || "");

        if (partner.panFile instanceof File) {
          formData.append(`Partners[${index}].PanFile`, partner.panFile);

          formData.append(
            `Partners[${index}].PanFileUploaded`,
            partner.panFile.name,
          );
        }

        if (partner.addressFile instanceof File) {
          formData.append(
            `Partners[${index}].AddressFile`,
            partner.addressFile,
          );

          formData.append(
            `Partners[${index}].AddressFileUploaded`,
            partner.addressFile.name,
          );
        }

        formData.append(`Partners[${index}].SlNo`, String(index + 1));
      });

      // Answers
      additionalFrom.questions?.forEach((item, index) => {
        formData.append(
          `ApplicantAnswers[${index}].ApplicationIdNo`,
          item.applicationIdNo || applicationIdNo || "",
        );

        formData.append(
          `ApplicantAnswers[${index}].questionId`,
          item.questionId,
        );

        formData.append(
          `ApplicantAnswers[${index}].answerGiven`,
          item.answerGiven || "",
        );

        formData.append(`ApplicantAnswers[${index}].SlNo`, String(index + 1));
      });

      // Restaurant
      additionalFrom?.restaurantDetails?.forEach((item, index) => {
        formData.append(
          `AdditionalRestaurentDetails[${index}].ApplicationIdNo`,
          item.ApplicationIdNo ?? applicationIdNo ?? "",
        );

        formData.append(
          `AdditionalRestaurentDetails[${index}].NameOfAdditionalRestaurant`,
          item.NameOfAdditionalRestaurant ?? "",
        );

        formData.append(
          `AdditionalRestaurentDetails[${index}].NumberOfSeatCovers`,
          item.NumberOfSeatCovers ?? "",
        );

        formData.append(
          `AdditionalRestaurentDetails[${index}].NumberOfCounter`,
          item.NumberOfCounter ?? "",
        );

        formData.append(
          `AdditionalRestaurentDetails[${index}].AddtionalArea`,
          item.AddtionalArea ?? "",
        );

        formData.append(
          `AdditionalRestaurentDetails[${index}].HoursofSale`,
          item.HoursofSale ?? "",
        );

        formData.append(
          `AdditionalRestaurentDetails[${index}].HoursofSaleAddtionalArea`,
          item.HoursofSaleAddtionalArea ?? "",
        );

        formData.append(
          `AdditionalRestaurentDetails[${index}].ForeignLiquor`,
          item.ForeignLiquor ?? "",
        );

        formData.append(
          `AdditionalRestaurentDetails[${index}].AreaSqMtr`,
          item.AreaSqMtr ?? "",
        );

        formData.append(
          `AdditionalRestaurentDetails[${index}].slNo`,
          item.slNo ?? index + 1,
        );
      });

      // Bar
      additionalFrom?.clubDetails?.forEach((item, index) => {
        formData.append(
          `ApplicantLicenseAdditionalBarMaster[${index}].ApplicationIdNo`,
          item.ApplicationIdNo ?? applicationIdNo ?? "",
        );

        formData.append(
          `ApplicantLicenseAdditionalBarMaster[${index}].nameOfAdditionalBar`,
          item.NameOfAdditionalRestaurant ?? "",
        );

        formData.append(
          `ApplicantLicenseAdditionalBarMaster[${index}].addtionalArea`,
          item.AddtionalArea ?? "",
        );

        formData.append(
          `ApplicantLicenseAdditionalBarMaster[${index}].NumberOfCounter`,
          item.NumberOfCounter ?? "",
        );

        formData.append(
          `ApplicantLicenseAdditionalBarMaster[${index}].slNo`,
          item.slNo ?? index + 1,
        );
      });

      // console.log(formData);

      const response = await fetch(
        "http://localhost:5214/api/CommonHCR/SaveAdditionalHCRCompleteDetails",
        {
          method: "POST",
          body: formData,
        },
      );

      if (!response.ok) {
        throw new Error(await response.text());
      }

      return true;
    } catch (error) {
      console.error("Additional Save Error:", error);

      triggerToast("Unable to save additional details.", "error");

      return false;
    }
  };

  // =========================================================
  // STEP 7/8 - Upload Documents
  // =========================================================

  const uploadDocuments = async (uploadedFiles) => {
    try {
      //debugger;
      // console.log("uploadDocuments", uploadDocuments);

      const filesToUpload = documents.filter(
        (doc) => uploadedFiles[doc.docID]?.file,
      );

      if (filesToUpload.length === 0) {
        return true;
      }

      const formData = new FormData();

      formData.append(
        "ApplicationIdNo",
        localStorage.getItem("applicationIdNo") || "",
      );

      formData.append("MobileNo", applicantForm.mobile || "");

      let index = 0;

      filesToUpload.forEach((doc) => {
        const uploaded = uploadedFiles[doc.docID];

        if (!uploaded?.file) return;

        formData.append(`Documents[${index}].DocId`, doc.docID);
        formData.append(`Documents[${index}].DocSl`, String(doc.docSl || 1));
        formData.append(`Documents[${index}].IsValid`, doc.isValid ? "Y" : "N");

        formData.append(
          `Documents[${index}].DateOfValidity`,
          uploaded.validityDate || "",
        );

        formData.append(`Documents[${index}].DocumentFile`, uploaded.file);

        index++;
      });

      const response = await fetch(
        "http://localhost:5214/api/CommonLicense/SaveAndUpdateApplicantDocuments",
        {
          method: "POST",
          body: formData,
        },
      );

      // console.log("response", response);

      if (!response.ok) {
        return false;
        // throw new Error(await response.text());
      }

      return true;
    } catch (error) {
      console.error("Document Upload Error:", error);

      triggerToast(
        "Unable to upload documents. Continuing to next step.",
        "error",
      );

      return false;
    }
  };

  // =========================================================
  // FINAL SUBMISSION
  // =========================================================

  const submitApplication = async () => {
    try {
      if (applicantForm.applicationIdNo !== applicationIdNo) {
        return false;
      }

      const finalSubmission = {
        ApplicationIdNo:
          applicationIdNo || localStorage.getItem("applicationIdNo"),

        ApplicationStatus: "02",
      };

      const response = await fetch(
        "http://localhost:5214/api/CommonLicense/SubmitApplication",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(finalSubmission),
        },
      );

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const appNo = applicationIdNo || localStorage.getItem("applicationIdNo");

      setReceiptData({
        applicationNo: appNo,
        applicantName: applicantForm.applicantName,
        SiteName: siteForm.SiteName,
        SiteEmail: siteForm.SiteEmail,
        SiteMobile: siteForm.SiteMobile,
        dateFiled: new Date().toLocaleDateString("en-IN"),
        status: "Filing Registered",
      });


      if (showToast) {
        showToast("HCR Excise application submitted successfully!");
      }

      return true;
    } catch (error) {
      console.error("Final Submission Error:", error);

      triggerToast("Unable to submit application.", "error");

      return false;
    }
  };

  // =========================================================
  // NAVIGATION
  // =========================================================

  const goToSiteDocuments = async () => {
    console.log("goToSiteDocuments documents", appUploadedFiles);
    if (!validateApplicationDocuments(documents, appUploadedFiles, "P")) {
      return false;
    }
    // console.log("goToSiteDocuments appUploadedFiles", appUploadedFiles);
    const result = await uploadDocuments(appUploadedFiles);
    return result;
  };

  const goToDeclaration = async () => {
    if (!validateApplicationDocuments(documents, siteUploadedFiles, "S")) {
      return false;
    }
    const result = await uploadDocuments(siteUploadedFiles);
    return result;
  };

  const handleNext = async () => {
    if (looder) return;
    try {
      setLooder(true);

      //debugger;
      if (currentStep === 1) {
        const success = await saveApplicant();

        if (success) {
          setCurrentStep(2);
          // setCurrentStep(6);
        }

        return;
      }

      // if (currentStep === 2) && (selectedLicenseCode === "52" || selectedLicenseCode === "43"){
      //   const success = await saveRestaurant();

      //   if (success) {
      //     setCurrentStep(4);
      //   }

      //   return;
      // }

      // if (currentStep === 2) {
      //   const success = await saveRestaurant();

      //   if (success) {
      //     setCurrentStep(3);
      //   }

      //   return;
      // }

      if (
        currentStep === 2 &&
        (selectedLicenseCode === "52" || selectedLicenseCode === "43")
      ) {
        const success = await saveTrain();

        if (success) {
          setCurrentStep(4);
        }

        return;
      }

      if (currentStep === 2) {
        const success = await saveRestaurant();

        if (success) {
          setCurrentStep(3);
        }

        return;
      }

      if (currentStep === 3) {
        const success = await saveAdditional();

        if (success) {
          setCurrentStep(4);
        }

        return;
      }

      if (currentStep === 4) {
        debugger;
        const success = await goToSiteDocuments();
        // console.log("goToSiteDocuments success", success);

        if (success) {
          setCurrentStep(5);
        }
        return;
      }

      if (currentStep === 5) {
        const success = await goToDeclaration();

        if (success) {
          setCurrentStep(6);
        }
        return;
      }

      if (currentStep === 6) {
        // console.log("Submitting application...", declarationFrom);
        if (!declarationFrom.undertakingAccept) {
          setDeclarationErrors({
            undertakingAccept: "You must accept the undertaking to proceed.",
          });
          return;
        }
        const success = await submitApplication();
        if (success) {
          setSubmitSuccess(true);
        }
        return;
      }
    } catch (error) {
      alert("An unexpected error occurred. Please try again.");
    }
    finally {
      setLooder(false);
    }
  };

  // =========================================================
  // PRINT
  // =========================================================

  const triggerMockPrint = () => {
    window.print();
  };

  // const testAdditionalFrom = additionalFrom;

  // console.log("HcrLicensee:", testAdditionalFrom);

  // console.log("HCR TEST DATA:", testAdditionalFrom);
  // console.log("COMPONENT:", RestaurantAdditionalDetails);
  // console.log("HcrApplicantStep - currentStep  ", currentStep)

  // =========================================================
  // RENDER
  // =========================================================

  if (submitSuccess) {
    return (
      <ReceiptSuccessHCR
        applicant={applicantForm}
        siteForm={siteForm}
        selectedLicenseCatDesc={selectedLicensee.licenseeCatDesc}
        triggerMockPrint={triggerMockPrint}
        onBackToSelect={onBackToDashboard}
      />
    );
  }

  return (
    <div className="brand-registration-page select-none text-slate-800">
      {/* =====================================================
          HEADER / STEPPER
      ====================================================== */}

      <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 sm:p-5 mb-6 overflow-x-auto step-div-p">
        <div className="flex items-center justify-between min-w-[768px] relative px-2 sm:px-4">
          <div className="absolute top-[22px] left-8 right-8 h-[3px] bg-slate-100">
            <div
              className="h-full bg-blue-600 transition-all"
              style={{
                width: `${((currentStep - 1) / (currentLicenseSteps.length - 1)) * 100
                  }%`,
              }}
            />
          </div>

          {currentLicenseSteps(selectedLicenseCode).map((step) => {
            const isActive = currentStep === step.num;

            const isCompleted = currentStep > step.num;

            return (
              <div
                key={step.id}
                className="flex flex-col items-center flex-1 relative z-10"
              >
                <div
                  className={`
                      w-11 h-11 rounded-full
                      flex items-center justify-center
                      font-black text-sm border-2
                      ${isCompleted
                      ? "bg-emerald-600 border-emerald-600 text-white"
                      : isActive
                        ? "bg-blue-600 border-blue-600 text-white scale-110"
                        : "bg-white border-slate-200 text-slate-400"
                    }
                    `}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : step.num}
                </div>

                <span
                  className={`
                      text-[11px] font-extrabold mt-2
                      ${isActive
                      ? "text-blue-600"
                      : isCompleted
                        ? "text-emerald-700"
                        : "text-slate-500"
                    }
                    `}
                >
                  {step.label}
                </span>

                <span className="text-[10px] text-slate-400 font-semibold">
                  {step.sub}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* =====================================================
          CURRENT STEP
      ====================================================== */}

      <div className="hcr-content-area">
        {/* STEP 4 */}
        {currentStep === 1 && (
          <HcrApplicantStep
            applicantForm={applicantForm}
            states={states}
            districts={applicantDistricts}
            subDivisions={applicantSubDivisions}
            onChange={handleApplicantChange}
            errors={applicantErrors}
            ownerType={ownerType}
            selectedLicensee={selectedLicensee}
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            maxStep={6}
            onContinue={handleNext}
            onBack={onBackToDashboard}
          />
        )}

        {/* STEP 5 */}
        {currentStep === 2 && (
          <HcrRestaurantStep
            siteForm={siteForm}
            states={states}
            districts={restaurantDistricts}
            subDivisions={restaurantSubDivisions}
            policeStations={restaurantPoliceStations}
            errors={siteFormErrors}
            trainErrors={trainFromErrors}
            onChange={handleRestaurantChange}
            onTrainChange={handleTrainChange}
            onBack={() => setCurrentStep(1)}
            CatCode={selectedLicenseCode}
            onContinue={handleNext}
            trainFrom={trainFrom}
            onTrainDetailChange={handleTrainDetailChange}
            onAddTrainDetail={addTrainDetail}
            ondeleteTrainDetail={deleteTrainDetail}
            ConstitutionType={constitutionType}
          />
        )}

        {/* STEP 6 */}
        {currentStep === 3 && (
          <HcrAdditionalStep
            additionalFrom={additionalFrom}
            hoursOfSaleList={hoursOfSaleList}
            constitutionType={applicantForm?.ConstitutionType}
            // questions={questions}
            onChange={handleAdditionalChange}
            onQuestionsChange={handleQuestions}
            onDirectorChange={handleDirectorChange}
            onAddDirector={addDirector}
            onDeleteDirector={deleteDirector}
            errors={additionalFormErrors}
            onBack={() => setCurrentStep(2)}
            onContinue={handleNext}
            CatCode={selectedLicenseCode}
            starCategory={starCategory}
            starCategoryRating={starCategoryRating}
            ConstitutionType={constitutionType}
            onRestaurantDetailChange={handleRestaurantDetailChange}
            onAddRestaurantDetail={addRestaurantDetail}
            ondeleteRestaurantDetail={deleteRestaurantDetail}
            onClubDetailChange={handleClubDetailChange}
            onAddClubDetail={addClubDetail}
            ondeleteClubDetail={deleteClubDetail}
          />
        )}


        {currentStep === 4 && (
          <HcrPersonalDocumentsStep
            documents={documents}
            uploadedFiles={appUploadedFiles}
            handleDocumentFileChange={handleFileChange}
            handleValidityDateChange={handleValidityDateChange}
            handleDeleteFile={handleDeleteFile}
            errors={personalDocumentsErrors}
            onBack={() => {
              if (HCRTrainFieldsCategories.includes(selectedLicenseCode)) {
                setCurrentStep(2);
              } else {
                setCurrentStep(3);
              }
            }}
            onContinue={handleNext}
          />
        )}

        {/* STEP 8 */}
        {currentStep === 5 && (
          <HcrSiteDocumentsStep
            documents={documents}
            uploadedFiles={siteUploadedFiles}
            handleDocumentFileChange={handleFileChange}
            handleValidityDateChange={handleValidityDateChange}
            handleDeleteFile={handleDeleteFile}
            errors={siteDocumentsErrors}
            onBack={() => setCurrentStep(4)}
            onContinue={handleNext}
          />
        )}

        {/* STEP 9 */}
        {currentStep === 6 && (
          <HcrDeclarationStep
            declarationFrom={declarationFrom}
            declarationErrors={declarationErrors}
            onChange={handleDeclarationChange}
            onBack={() => setCurrentStep(5)}
            onSubmit={handleNext}
          />
        )}
      </div>
      {looder && <Loader />}
    </div>
  );
}
