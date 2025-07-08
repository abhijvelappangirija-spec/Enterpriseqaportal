
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { id: "stores", label: "Stores", path: "/pos/dashboard/stores" },
    { id: "transactions", label: "POS Transactions", path: "/pos/dashboard/transactions" },
    { id: "results", label: "Task Processing", path: "/pos/dashboard/results" }
  ];

  return (
    <div className="bg-blue-50 border-b">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 text-white px-3 py-1 text-sm font-bold rounded">
            SAP
          </div>
          <h1 className="text-lg font-semibold text-gray-700">POS Workbench</h1>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Full Screen On</Button>
          <Button variant="outline" size="sm">Settings</Button>
          <Button variant="outline" size="sm">Cancel</Button>
          <Button variant="outline" size="sm">More</Button>
          <Button variant="outline" size="sm">Exit</Button>
        </div>
      </div>
      <div className="flex border-t">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => navigate(tab.path)}
            className={`px-6 py-3 text-sm font-medium border-r ${
              location.pathname === tab.path
                ? "bg-white border-b-2 border-b-blue-500 text-blue-600"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
