import React from "react";
import image from "../assets/image.jpg";

const Account = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex sm:items-center sm:justify-center">
      <div
        className="
        w-full h-screen
        sm:w-80 sm:h-[520px]
        bg-white
        sm:rounded-xl
        sm:shadow-md
        border border-gray-200
      "
      >
        <div className="border-b border-gray-200">
          <h1 className="h-12 flex items-center px-4 font-semibold text-gray-800">
            Account Settings
          </h1>
        </div>

        <div className="flex items-center gap-4 px-4 py-5">
          <div className="w-16 h-16 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-purple-600">
            <img
              src={image}
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <h2 className="font-semibold text-gray-800 text-sm sm:text-xs">
              Gaurav Saini
            </h2>
            <p className="text-xs text-gray-500 break-all">
              gaurav@1233gmail.com
            </p>
          </div>
        </div>

        <div className="px-4 text-sm sm:text-xs text-gray-600 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Id, impedit
          ipsa molestiae culpa voluptatem error in doloremque perferendis nobis
          maiores dolor dignissimos.
        </div>
      </div>
    </div>
  );
};

export default Account;
