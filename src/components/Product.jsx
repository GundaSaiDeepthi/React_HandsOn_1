import React from "react";

function Product(props){
   let {productId,name,price,brand,description,image}=props.product;

    return(
        <div className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-2xl transition duration-300 transform hover:-translate-y-2">
          
          <img 
            src={image} 
            alt="" 
            className="w-full h-48 object-cover rounded-xl mb-4"
          />

          <p className="text-xl font-bold text-gray-800 mb-1">
            {name}
          </p>

          <p className="text-lg font-semibold text-green-600 mb-1">
            {price}
          </p>

          <p className="text-sm text-blue-500 font-medium mb-2">
            {brand}
          </p>

          <p className="text-gray-600 text-sm leading-relaxed">
            {description}
          </p>

        </div>
    )
}

export default Product;