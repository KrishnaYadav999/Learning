import React from "react";
import { FiInfo } from "react-icons/fi";
import { statusBadge } from "./statusBadge";

const DelegatedTable = ({ data, onProductInfo, onDelegationInfo }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-gray-700">
          <tr>
            <th className="px-6 py-3 text-left">#</th>
            <th className="px-6 py-3 text-left">Product Code</th>
            <th className="px-6 py-3 text-left">Product Name</th>
            <th className="px-6 py-3 text-left">Packaging Code</th>
            <th className="px-6 py-3 text-left">Description</th>
            <th className="px-6 py-3 text-left">Status</th>
            <th className="px-6 py-3 text-left">Assign Date</th>
            <th className="px-6 py-3 text-left">Delegated To</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, i) => (
            <tr key={item._id} className="border-t hover:bg-gray-50">
              <td className="px-6 py-4">{i + 1}</td>

              <td className="px-6 py-4 font-semibold text-gray-900 flex items-center gap-2">
                {item.productId?.productCode}
                <FiInfo
                  className="cursor-pointer text-gray-500"
                  onClick={() => onProductInfo(item)}
                />
              </td>

              <td className="px-6 py-4">{item.productId?.productName}</td>
              <td className="px-6 py-4">{item.componentCode}</td>

              <td className="px-6 py-4">
                {item.productId?.components?.find(
                  (c) => c.code === item.componentCode
                )?.description || "—"}
              </td>

              <td className="px-6 py-4 flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadge[item.status]}`}
                >
                  {item.status}
                </span>
                <FiInfo
                  className="cursor-pointer text-gray-500"
                  onClick={() => onDelegationInfo(item)}
                />
              </td>

              <td className="px-6 py-4">
                {new Date(item.createdAt).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </td>

              <td className="px-6 py-4">
                <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs">
                  {item.assignedTo?.email}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DelegatedTable;
