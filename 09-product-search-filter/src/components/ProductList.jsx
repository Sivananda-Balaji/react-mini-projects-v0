import classes from "./ProductList.module.css";

const ProductList = ({ products, showPrice }) => {
  if (products.length === 0) {
    return <p>No Products Found.</p>;
  }
  return (
    <ul className={classes.list}>
      {products.map((product) => (
        <li key={product.id} className={classes.products}>
          <div>
            <p className={classes.name}>{product.name}</p>
            <p>{product.category}</p>
          </div>
          {showPrice ? (
            <p className={classes.price}>$ {product.price}</p>
          ) : null}
        </li>
      ))}
    </ul>
  );
};

export default ProductList;
