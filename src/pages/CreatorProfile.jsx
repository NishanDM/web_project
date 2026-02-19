import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle} from "react-icons/fa";


import JobForm from "../components/JobForm";
import AllJobs from "../components/AllJobs";
import Register from "../components/Register";
import MyJobs from "../components/MyJobs";
import EditProfile from "../components/EditProfile";
import GRN from "../stock_GRN/GRN";
import MakeBill from "../components/MakeBill"
import StockModal from "../stock_GRN/StockModal";
import BillsModal from "../stock_GRN/BillsModal";
import ManualStock from "../stock_GRN/ManualStock";
import LowItemNotifications from "../components/LowItemNotifications";
import BillEdit from "../stock_GRN/BillEdit";
import DamagedParts from "../components/DamagedParts";
import AdvancedPayments from "../components/AdvancedPayments";
import CashHandeling from "../components/cash_handeling/CashHandeling";
import AutoRefresh from "../components/AutoRefresh";
import CustomerEdit from "../components/customer/CustomerEdit";
import MakeWarrantyBill from "../components/MakeWarrantyBill";
import MakeBillForWalkingCustomer from "../components/MakeBillForWalkingCustomer";
import ViewGRN from "../stock_GRN/ViewGRN";
import OnlyTradeItem from "../components/Trade_Items/OnlyTradeItem";

const CreatorProfile = () => {

useEffect(() => {
  const TAB_ID_KEY = "job_creator_tab_id";

  // Function to generate a UUID v4
  function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = crypto.getRandomValues(new Uint8Array(1))[0] % 16;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  let tabId = sessionStorage.getItem(TAB_ID_KEY);
  if (!tabId) {
    tabId = generateUUID();
    sessionStorage.setItem(TAB_ID_KEY, tabId);
  }

  console.log("This tab's ID:", tabId);
}, []);

  
  const navigate = useNavigate();
  const [showSidebar, setShowSidebar] = useState(false);
  const [activeTab, setActiveTab] = useState("welcome");
  const [showRefreshPopup, setShowRefreshPopup] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));
  const handleCloseGRN = () => setActiveTab("welcome");
  const handleCloseViewGRN = () => setActiveTab("welcome");
  const handleCloseMakeBill = () => setActiveTab("welcome");
  const handleCloseMakeBillForWalkingCustomer = () => setActiveTab("welcome");
  const handleCloseMakeWarrantyBill = () => setActiveTab("welcome");
  const handleCloseStock = () => setActiveTab ("welcome");
  const handleCloseBillsModal = () => setActiveTab ("welcome");
  const handleCloseManualStock = () => setActiveTab ("welcome");
  const handleCloseBillEdit = () => setActiveTab ("welcome");
  const handleCloseCustomerEdit = () => setActiveTab ("welcome");
  const handleCloseDamagedParts = () => setActiveTab ("welcome");
  const handleCloseAdvance = () => setActiveTab ("welcome");
  const handleCloseCashHandeling = () => setActiveTab ("welcome");
  const [showPinPrompt, setShowPinPrompt] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinVerified, setPinVerified] = useState(false);
  const [showBillPinPrompt, setShowBillPinPrompt] = useState(false);
  const [billPinInput, setBillPinInput] = useState("");
  const [billPinVerified, setBillPinVerified] = useState(false);
 


const handleNavClick = (id) => {
  if (id === "refresh") {
    setShowRefreshPopup(true);
  } else if (id === "manual_stock") {
    setPinInput("");
    setShowPinPrompt(true);
  } else {
    setActiveTab(id);
  }
};

const handlePinSubmit = () => {
  if (pinInput === "199733") {
    setPinVerified(true);
    setActiveTab("manual_stock");
    setShowPinPrompt(false);
  } else {
    alert("Incorrect PIN! Access denied.");
    setPinInput("");
  }
};


  useEffect(() => {
    const blockBack = () => {
      // Re-push the same state to prevent leaving
      window.history.pushState(null, "", window.location.href);
      alert("Back navigation is disabled on this page!");
    };

    // Always push a dummy state when page loads (even after refresh)
    window.history.pushState(null, "", window.location.href);

    // Listen for back/forward navigation
    window.addEventListener("popstate", blockBack);
        // Warn on tab close or refresh
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = ""; // Required for Chrome
      // Modern browsers ignore custom messages, but will show a confirmation dialog
    };
     window.addEventListener("beforeunload", handleBeforeUnload);

    // Optional: prevent leaving on refresh or closing tab
    window.addEventListener("beforeunload", (e) => {
      e.preventDefault();
      e.returnValue = "";
    });

    return () => {
      window.removeEventListener("popstate", blockBack);
      window.removeEventListener("beforeunload", () => {});
    };
  }, []);
  // ---- Logout ----
  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if(confirmLogout){
        localStorage.removeItem("user");
    navigate("/");
    }
  };

  const handleMouseEnter = () => setShowSidebar(true);
  const handleMouseLeave = () => setShowSidebar(false);

  const navItems = [
    { id: "refresh", label: "REFRESH" },
    { id: "createJob", label: "NEW-JOB" },
    { id: "myJobs", label: "MY-JOBS" },
    { id: "allJobs", label: "ALL-JOBS" },
    { id: "registerTechnician", label: "REGISTER" },
    { id: "grn", label: "GRN" },
    { id: "view_grn", label: "VIEW GRN" },
    { id: "bill", label: "BILL" },
    { id: "warranty_bill", label: "WRNTY-BILL" },
    { id: "walking_customer_bill", label: "WALK-CUST" },
    { id: "only_trade_item", label: "TRADE-ITEMS" },
    { id: "stock", label: "STOCK" },
    { id: "invoices", label: "INVOICE" },
    { id: "damaged_parts", label: "DAMAGE" },
    { id: "advanced_payments", label: "ADV-PAY" },
    { id: "cash_handeling", label: "TRANSACTIONS" },
    { id: "bill_edit", label: "BILL-EDIT" },
    { id: "manual_stock", label: "STOCK-EDIT" },
    { id: "edit_customer", label: "EDIT-CUTOMER" },
    
  ];

  return (
    <div className="min-h-screen bg-gray-300 flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-md px-6 py-4 flex justify-between items-center z-50">
        <div className="text-xl font-bold text-blue-600">
          Job Creator Dashboard
        </div>

        <div className="flex items-center space-x-4">
          <span className="hidden sm:inline text-gray-700 font-medium">
            {user?.email}
          </span>


          {/* Profile Icon */}
          <div
            onClick={() => setActiveTab("editProfile")}
            className="cursor-pointer"
          >
            <FaUserCircle size={28} className="text-gray-700" />
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-3 py-1 rounded-md font-semibold transition hover:bg-red-600 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main Area */}
      <div className="flex flex-1 relative pt-20">
        {/* Hover Trigger Area */}
        <div
          className="fixed top-20 left-0 h-full w-4 z-50"
          onMouseEnter={handleMouseEnter}
        />

        {/* Sidebar */}
        <div
          className={`fixed top-0 left-0 h-full w-52 bg-gray-900/20 backdrop-blur-lg shadow-lg transform transition-all duration-300 ease-in-out z-40
            ${showSidebar ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}`}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex flex-col gap-2 text-sm mt-20 px-4
                h-[calc(100vh-5rem)] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-transparent">
                {navItems.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => {
                      if (id === "refresh") {
                        setShowRefreshPopup(true);
                      } else if (id === "manual_stock") {
                        const pin = prompt("Enter Security PIN:");
                        if (pin === "0702985029") {
                          setPinVerified(true);
                          setActiveTab("manual_stock");
                        } else if (pin !== null) {
                          alert("Incorrect PIN! Access denied.");
                        }
                      } else if (id === "bill_edit") {
                        const pin = prompt("Enter Security PIN:");
                        if (pin === "2883") {
                          setBillPinVerified(true);
                          setActiveTab("bill_edit");
                        } else if (pin !== null) {
                          alert("Incorrect PIN! Access denied.");
                        }
                      } else {
                        setActiveTab(id);
                      }
                    }}
                    className={`px-4 py-2 rounded-md font-medium transition ${
                      activeTab === id
                        ? "bg-orange-500 text-white"
                        : "bg-cyan-700 text-white hover:bg-yellow-400 hover:text-gray-950 hover:cursor-pointer"
                    }`}
                  >
                    {label}
                  </button>
                ))}

          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 p-10 transition-all duration-300 overflow-y-auto">
          {activeTab === "welcome" && (
            <>
              <h1 className="text-3xl font-bold text-black mb-2 text-center">
                Welcome, {user?.username}!
              </h1>
              <p className="text-gray-800 text-lg text-center">
                Move your cursor to left to manage jobs, technicians, and your profile.
              </p>
              <LowItemNotifications />
            </>
          )}
          {activeTab === "createJob" && <JobForm />}
          {activeTab === "myJobs" && <MyJobs />}
          {activeTab === "allJobs" && <AllJobs />}
          {activeTab === "registerTechnician" && <Register />}
          {activeTab === "editProfile" && <EditProfile />}
          {activeTab === "grn" && <GRN onClose={handleCloseGRN}/>}
          {activeTab === "view_grn" && <ViewGRN onClose={handleCloseViewGRN}/>}
          {activeTab === "bill" && <MakeBill  onClose={handleCloseMakeBill}/>}
          {activeTab === "warranty_bill" && <MakeWarrantyBill  onClose={handleCloseMakeWarrantyBill}/>}
          {activeTab === "walking_customer_bill" && <MakeBillForWalkingCustomer  onClose={handleCloseMakeBillForWalkingCustomer}/>}
          {activeTab === "only_trade_item" && (  <OnlyTradeItem    open={true}    onClose={() => setActiveTab("welcome")}  />)}
          {activeTab === "stock" && <StockModal  onClose={handleCloseStock}/>}
          {activeTab === "invoices" && <BillsModal  onClose={handleCloseBillsModal}/>}
          {activeTab === "manual_stock" && pinVerified && (<ManualStock  onClose={() => {handleCloseManualStock(); setPinVerified(false); }}/>)}
          {activeTab === "bill_edit" && billPinVerified && <BillEdit onClose={() => handleCloseBillEdit()} />}
          {activeTab === "damaged_parts" && <DamagedParts  onClose={handleCloseDamagedParts}/>}
          {activeTab === "advanced_payments" && <AdvancedPayments  onClose={handleCloseAdvance}/>}
          {activeTab === "cash_handeling" && <CashHandeling  onClose={handleCloseCashHandeling}/>}
          {activeTab === "edit_customer" && <CustomerEdit onClose={handleCloseCustomerEdit}/>}
        </main>
      </div>
            {showRefreshPopup && (
  <AutoRefresh onClose={() => setShowRefreshPopup(false)} />
)}

{showPinPrompt && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-lg shadow-lg w-80">
      <h2 className="text-xl font-bold mb-4">Enter Security PIN</h2>
      <input
        type="password"
        value={pinInput}
        onChange={(e) => setPinInput(e.target.value)}
        className="w-full border px-3 py-2 rounded mb-4"
        placeholder="Enter PIN"
      />
      <div className="flex justify-end gap-2">
        <button
          onClick={() => setShowPinPrompt(false)}
          className="px-4 py-2 rounded bg-gray-300"
        >
          Cancel
        </button>
        <button
          onClick={handlePinSubmit}
          className="px-4 py-2 rounded bg-blue-500 text-white"
        >
          Submit
        </button>
      </div>
    </div>
  </div>
)}
{showBillPinPrompt && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-lg shadow-lg w-80">
      <h2 className="text-xl font-bold mb-4">Enter Security PIN for Bill Edit</h2>
      <input
        type="password"
        value={billPinInput}
        onChange={(e) => setBillPinInput(e.target.value)}
        className="w-full border px-3 py-2 rounded mb-4"
        placeholder="Enter PIN"
      />
      <div className="flex justify-end gap-2">
        <button
          onClick={() => setShowBillPinPrompt(false)}
          className="px-4 py-2 rounded bg-gray-300"
        >
          Cancel
        </button>
        <button
          onClick={() => {
            if (billPinInput === "2883") {
              setBillPinVerified(true);
              setActiveTab("bill_edit");
              setShowBillPinPrompt(false);
            } else {
              alert("Incorrect PIN! Access denied.");
              setBillPinInput("");
            }
          }}
          className="px-4 py-2 rounded bg-blue-500 text-white"
        >
          Submit
        </button>
      </div>
    </div>
  </div>
)}


    </div>
  );
};

export default CreatorProfile;
