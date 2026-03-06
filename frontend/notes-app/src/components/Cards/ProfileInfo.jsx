import React from "react";
import { getInitials } from "../../utils/helper";

const ProfileInfo = ({ onLogout }) => {
  return (
    <div className="flex items-center gap-3">

      {/* Avatar Circle */}
      <div className="w-12 h-12 flex items-center justify-center rounded-full text-slate-500 font-medium bg-slate-200">
        {getInitials("John William")}
      </div>

      {/* Name + Logout */}
      <div>
        <p className="text-sm font-medium">John William</p>
        <button className="text-sm text-red-500 underline" onClick={onLogout}>
          Logout
        </button>
      </div>

    </div>
  );
};

export default ProfileInfo;
