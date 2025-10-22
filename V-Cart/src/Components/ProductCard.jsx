
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function ProductCard({ product }) {
  const [quantity, setQuantity] = useState(0);

  const increaseQty = () => setQuantity(quantity + 1);
  const decreaseQty = () => {
    if (quantity > 0) setQuantity(quantity - 1);
  };

  return (
    <Card style={{ width: '18rem' }} className="m-2">
      <Card.Img variant="top" src={product.thumbnail} alt={product.title} />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>Price: ₹{product.price}</Card.Text>

        {quantity === 0 ? (
          <Button variant="primary" onClick={increaseQty}>
            Add
          </Button>
        ) : (
          <div className="d-flex justify-content-between align-items-center">
            <Button variant="secondary" size="sm" onClick={decreaseQty}>
              -
            </Button>
            <span>{quantity}</span>
            <Button variant="primary" size="sm" onClick={increaseQty}>
              +
            </Button>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
