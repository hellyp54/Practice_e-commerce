import React from "react";
import "../../styles/ProductCard.css";

function ProductCard({ product }) {

    return (

        <div className="shop-product-card">

            <div className="shop-product-image">

                <img
                    src={`http://localhost:5000${product.image}`}
                    alt={product.name}
                />

                {product.isNew && (
                    <span className="product-badge">
                        NEW
                    </span>
                )}

            </div>

            <div className="shop-product-info">

                <h3>{product.name}</h3>

                <p>${product.price.toLocaleString("en-IN")}</p>

            </div>

        </div>

    );

}

export default ProductCard;