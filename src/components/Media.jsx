import React from "react";

function Media({ mediaLogo }) {
  return (
    <div className="flex items-center gap-2 w-full rounded-[5px] border border-[#eaeef0] p-[10px_13px_15px]">
      <img src={mediaLogo} alt="" />
      <div className="">
        <div className="text-sm font-semibold">8,042</div>
        <div className="text-xs text-gray-500">Fans</div>
      </div>
    </div>
  );
}

export default Media;
