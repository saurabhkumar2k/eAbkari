import { useEffect } from "react";

import {
  Warehouse,
  Building2,
  Home,
  User,
  ChevronDown,
  MapPinned,
  Hash,
  Map,
  Shield,
  Mail,
  Phone,
  PhoneCall,
  FileText,
  Calendar,
  Clock3,
  Store,
} from "lucide-react";

const L10AdditionalDetails = ({
  additionalFrom,
  onChange,
  hoursOfSaleList,
  errors,
  ConstitutionType,
  states = [],
  districts = [],
  subDivisions = [],
  policeStations = [],
}) => {
  useEffect(() => {
    if (additionalFrom.starCategory === "N") {
      onChange("starCategoryRating", "");
    }
  }, [additionalFrom.starCategory]);

  return (
    <>
      {/* Number Of Club Member */}

      <div>
        <h1 className="section-title">Address of Owner of the Premise</h1>
      </div>

      <br></br>
      {/*  Lease/ Rent/ Other Agreement */}
      <div className="reg-field">
        <label className="reg-label">
          Details of (Lease/ Rent/ Other Agreement) regarding the Proposed
          Premises (With Documentary Proof) <span className="required">*</span>
        </label>

        <div className="reg-input-group">
          <div className="reg-input-icon"></div>

          {/* <input
            type="text"
            className="reg-input"
            value={additionalFrom.OwnerPremiseAddress1}
            onChange={(e) => onChange("OwnerPremiseAddress1", e.target.value)}
            placeholder="Enter Address Line 1"
          /> */}
          <select
            className="reg-input"
            //value={RetailPropDetails.NameOfthe || "0"}
            onChange={(e) => onChange(index, "NameOfthe", e.target.value)}
          >
            <option value="">Select</option>
            <option value="1">Other Agreemen</option>
            <option value="2">Lease</option>
            <option value="3">Rent</option>
          </select>
        </div>
        {errors.OwnerPremiseAddress1 && (
          <p className="error-text">{errors.OwnerPremiseAddress1}</p>
        )}
      </div>

      {/* Length */}
      <div className="reg-field">
        <label className="reg-label">
          Length (Ft) <span className="required">*</span>
        </label>

        <input
          type="text"
          className="reg-input"
          maxLength={6}
          placeholder="Enter Premise Length"
          value={additionalFrom.ProposedPremiseLength ?? ""}
          onChange={(e) => {
            const value = e.target.value;

            // Allow numbers and one decimal point
            if (/^\d{0,3}(\.\d{0,2})?$/.test(value) || value === "") {
              onChange("ProposedPremiseLength", value);
            }
          }}
        />
      </div>

      {/* Breadth */}
      <div className="reg-field">
        <length className="reg-label">
          Breadth(Ft) <span className="required">*</span>
        </length>

        <input
          type="text"
          className="reg-input"
          maxLength={6}
          placeholder="Enter Premise Breadth"
          value={additionalFrom.ProposedPremiseBreath ?? ""}
          onChange={(e) => {
            const value = e.target.value;

            // Allow numbers and one decimal point
            if (/^\d{0,3}(\.\d{0,2})?$/.test(value) || value === "") {
              onChange("ProposedPremiseBreath", value);
            }
          }}
        />
      </div>

      {/* Height */}
      <div className="reg-field">
        <length className="reg-label">
          Height(Ft) <span className="required">*</span>
        </length>

        <input
          type="text"
          className="reg-input"
          maxLength={2}
          placeholder="Enter Premise Height"
          value={additionalFrom.ProposedPremiseHeight}
          onChange={(e) => onChange("ProposedPremiseHeight", e.target.value)}
        />
      </div>

      {/* Total Area */}
      <div className="reg-field">
        <label className="reg-label">
          Total Area (in Sq Ft) <span className="required">*</span>
        </label>

        <input
          type="text"
          className="reg-input"
          maxLength={10}
          placeholder="Enter Premise Total Area"
          value={additionalFrom.ProposedPremiseTotalArea ?? ""}
          readOnly
        />
      </div>

      {/*  L-10 at airport  */}
      <div className="reg-field">
        <label className="reg-label">
          Do you want to apply L-10 at airport ?{" "}
          <span className="required">*</span>
        </label>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="additionalArea"
              value="1"
              checked={additionalFrom.additionalArea === "1"}
              onChange={(e) => onChange("additionalArea", e.target.value)}
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="additionalArea"
              value="0"
              checked={additionalFrom.additionalArea === "0"}
              onChange={(e) => onChange("additionalArea", e.target.value)}
            />
            No
          </label>
        </div>
      </div>
      {/*  Hours of Sale at airport. */}
      {additionalFrom.additionalArea === "1" && (
        <div className="restaurant-field">
          <label>
            {" "}
            Hours of Sale at L-10 airport. <span>*</span>{" "}
          </label>
          <select
            value={additionalFrom.hourOfSale || "0"}
            onChange={(e) => onChange(index, "hourOfSale", e.target.value)}
            className="input-box"
          >
            <option value="">--Select--</option>
            <option value="1">12 Hours Of Sale at airport</option>
            <option value="2">24 Hours Of Sale at airport</option>
            {hoursOfSaleList.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          {/* <div className="error-text-container">
            {errors?.HoursofSaleAddtionalAreaErr && (
              <span className="error-text-all">
                {errors?.HoursofSaleAddtionalAreaErr}
              </span>
            )}
          </div> */}
        </div>
      )}
      {/*  Hours of Sale at airport. */}
      {additionalFrom.additionalArea === "0" && (
        <div className="restaurant-field">
          <label>
            {" "}
            Hours of Sale at airport. <span>*</span>{" "}
          </label>
          <select
            value={additionalFrom.hourOfSale || "0"}
            onChange={(e) => onChange(index, "hourOfSale", e.target.value)}
            className="input-box"
          >
            <option value="">--Select--</option>
            <option value="1">10 AM to 10 PM</option>
            {/* <option value="2">24 Hours Of Sale at airport</option> */}
            {hoursOfSaleList.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          {/* <div className="error-text-container">
            {errors?.HoursofSaleAddtionalAreaErr && (
              <span className="error-text-all">
                {errors?.HoursofSaleAddtionalAreaErr}
              </span>
            )}
          </div> */}
        </div>
      )}
      {/* Constitution Type */}
      <div className="form-group">
        <label className="hcr-form-label">
          Constitution Type
          {/* <span className="required">*</span> */}
        </label>

        <select
          value={additionalFrom.ConstitutionType || ""}
          onChange={(e) => onChange("ConstitutionType", e.target.value)}
          className="input-box"
        >
          <option value="">--Select--</option>
          <option value="1">Company</option>
          <option value="2">Partnership Firm</option>
          <option value="3">LLP</option>
          <option value="4">Proprietorship Firm</option>
          <option value="5">Cooperative Society</option>

          {ConstitutionType.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
        <div className="error-text-container">
          {errors?.ConstitutionType && (
            <span className="error-text-all">{errors?.ConstitutionType}</span>
          )}
        </div>
      </div>

      {/* VAT/TIN No  */}
      {additionalFrom.ConstitutionType === "1" && (
        <div className="form-group">
          <label className="hcr-form-label">
            VAT/TIN No
            {/* <span className="required">*</span> */}
          </label>

          <input
            type="text"
            inputMode="number"
            placeholder="CIN No"
            value={additionalFrom.CINNo || ""}
            onChange={(e) => {
              const value = e.target.value;

              if (/^\d*\.?\d*$/.test(value)) {
                onChange("CINNo", value);
              }
            }}
            maxLength={10}
            className="input-box"
          />
          <div className="error-text-container">
            {errors?.CINNo && (
              <span className="error-text-all">{errors?.CINNo}</span>
            )}
          </div>
        </div>
      )}

      {/* Company Firm PAN No */}
      <div className="reg-field">
        <label className="reg-label">
          Company Firm PAN No
          {/* <span className="required">*</span> */}
        </label>

        <div className="reg-input-group">
          <input
            type="text"
            maxLength={10}
            placeholder="ABCDE1234F"
            className={`reg-input uppercase font-mono font-bold text-slate-800 `}
            value={additionalFrom.CompanyFirmPANNo || ""}
            onChange={(e) =>
              onChange("CompanyFirmPANNo", e.target.value.toUpperCase())
            }
          />
        </div>
        {errors.CompanyFirmPANNo && (
          <p className="error-text">{errors.CompanyFirmPANNo}</p>
        )}
      </div>
      {/*  Excise Nominee  */}
      <div className="reg-field">
        <label className="reg-label">
          Is Excise Nominee any other than the Director of the Company?{" "}
          {/* <span className="required">*</span> */}
        </label>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="HasStoreProvisionYN"
              value="1"
              checked={additionalFrom.HasStoreProvisionYN === "1"}
              onChange={(e) => onChange("HasStoreProvisionYN", e.target.value)}
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="HasStoreProvisionYN"
              value="0"
              checked={additionalFrom.HasStoreProvisionYN === "0"}
              onChange={(e) => onChange("HasStoreProvisionYN", e.target.value)}
            />
            No
          </label>
        </div>
      </div>
      {/* Excise Nominee Details */}
      {additionalFrom.HasStoreProvisionYN === "1" && (
        <>
          <h2>Excise Nominee Details</h2>
          <br />
          {/* Name of Excise Nominee */}
          <div className="reg-field">
            <label className="reg-label">
              Name of Excise Nominee
              {/* <span className="required">*</span> */}
            </label>

            <input
              type="text"
              className="reg-input"
              // maxLength={6}
              placeholder="Name of Excise Nominee"
              value={additionalFrom.ProposedPremiseLength ?? ""}
              onChange={(e) => {
                const value = e.target.value;
                onChange("ProposedPremiseLength", value);
              }}
            />
          </div>
          {/* Address of Excise Nominee */}
          <div className="reg-field">
            <label className="reg-label">
              Address of Excise Nominee
              {/* <span className="required">*</span> */}
            </label>

            <input
              type="text"
              className="reg-input"
              // maxLength={6}
              placeholder="Address of Excise Nominee "
              value={additionalFrom.ProposedPremiseLength ?? ""}
              onChange={(e) => {
                const value = e.target.value;
                onChange("ProposedPremiseLength", value);
              }}
            />
          </div>
          {/* Email of Excise Nominee */}
          <div className="reg-field">
            <label className="reg-label">
              Email of Excise Nominee
              {/* <span className="required">*</span> */}
            </label>

            <input
              type="text"
              className="reg-input"
              // maxLength={6}
              placeholder="Email of Excise Nominee"
              value={additionalFrom.ProposedPremiseLength ?? ""}
              onChange={(e) => {
                const value = e.target.value;

                onChange("ProposedPremiseLength", value);
              }}
            />
          </div>
          {/* Nominee Mobile No */}
          <div className="reg-field">
            <label className="reg-label">
              Nominee Mobile No
              {/* <span className="required">*</span> */}
            </label>

            <input
              type="text"
              className="reg-input"
              maxLength={10}
              placeholder="Nominee Mobile No"
              value={additionalFrom.ProposedPremiseLength ?? ""}
              onChange={(e) => {
                const value = e.target.value;

                // Allow numbers and one decimal point
                if (/^\d{0,3}(\.\d{0,2})?$/.test(value) || value === "") {
                  onChange("ProposedPremiseLength", value);
                }
              }}
            />
          </div>
          {/* Exceise Nominee PAN No */}
          <div className="reg-field">
            <label className="reg-label">
              Exceise Nominee PAN No
              {/* <span className="required">*</span> */}
            </label>

            <input
              type="text"
              className="reg-input"
              maxLength={10}
              placeholder="Exceise Nominee PAN No"
              value={additionalFrom.ProposedPremiseLength ?? ""}
              onChange={(e) => {
                const value = e.target.value;

                onChange("ProposedPremiseLength", value);
              }}
            />
          </div>
        </>
      )}
      {/*  Bank Name  */}
      <div className="reg-field">
        <label className="reg-label">
          Bank Name
          {/* <span className="required">*</span> */}
        </label>

        <input
          type="text"
          className="reg-input"
          // maxLength={6}
          placeholder="Bank Name"
          value={additionalFrom.ProposedPremiseLength ?? ""}
          onChange={(e) => {
            const value = e.target.value;
            onChange("ProposedPremiseLength", value);
          }}
        />
      </div>
      {/*  Account Number   */}
      <div className="reg-field">
        <label className="reg-label">
          Account Number
          {/* <span className="required">*</span> */}
        </label>

        <input
          type="text"
          className="reg-input"
          // maxLength={6}
          placeholder="Account Number"
          value={additionalFrom.ProposedPremiseLength ?? ""}
          onChange={(e) => {
            const value = e.target.value;
            onChange("ProposedPremiseLength", value);
          }}
        />
      </div>
      {/*  IFSC Code  */}
      <div className="reg-field">
        <label className="reg-label">
          IFSC Code
          {/* <span className="required">*</span> */}
        </label>

        <input
          type="text"
          className="reg-input"
          // maxLength={6}
          placeholder="IFSC Code"
          value={additionalFrom.ProposedPremiseLength ?? ""}
          onChange={(e) => {
            const value = e.target.value;
            onChange("ProposedPremiseLength", value);
          }}
        />
      </div>
      {/*  Whether Licence Premise is  */}
      <div className="reg-field">
        <label className="reg-label">
          Whether Licence Premise is
          {/* <span className="required">*</span> */}
        </label>

        <input
          type="text"
          className="reg-input"
          // maxLength={6}
          placeholder="Whether Licence Premise is"
          value={additionalFrom.ProposedPremiseLength ?? ""}
          onChange={(e) => {
            const value = e.target.value;
            onChange("ProposedPremiseLength", value);
          }}
        />
      </div>
      {/*  current year   */}

      <br></br>
    </>
  );
};

export default L10AdditionalDetails;
