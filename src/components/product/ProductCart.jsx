import React from "react";
import { FaTrash, FaMinus, FaPlus } from "react-icons/fa6";

function ProductCart({ product, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="gap-5 p-4 rounded-2xl bg-white shadow-md flex items-center">
      
      {/* Product Image */}
      <img
        src={product.imgs?.[0] || product.img?.[0]}
        alt={product.name}
        className="h-24 w-24 rounded-xl object-cover"
      />

      {/* Product Info */}
      <div className="flex-1">
        <h3 className="text-lg font-bold text-gray-800">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500">
          {product.category}
        </p>

        <p className="mt-1 font-bold text-blue-600">
          ${product.price}
        </p>
      </div>

      {/* Quantity */}
      <div className="gap-3 flex items-center">
        <button
          onClick={onDecrease}
          className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300"
        >
          <FaMinus size={12} />
        </button>

        <span className="font-bold">
          {product.quantity}
        </span>

        <button
          onClick={onIncrease}
          className="p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          <FaPlus size={12} />
        </button>
      </div>

      {/* Remove */}
      <button
        onClick={onRemove}
        className="p-3 rounded-lg text-red-500 hover:bg-red-50"
      >
        <FaTrash />
      </button>
    </div>
  );
}

export default ProductCart;